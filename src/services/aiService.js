import axios from 'axios';

// Chat completion using OpenAI
export async function generateChatResponse(messages, girlfriend, apiKey) {
  if (!apiKey) {
    // Fallback responses when no API key
    return generateFallbackResponse(messages, girlfriend);
  }

  const systemPrompt = buildSystemPrompt(girlfriend);

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4-turbo-preview',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.map(m => ({
            role: m.sender === 'user' ? 'user' : 'assistant',
            content: m.content,
          })),
        ],
        temperature: 0.9,
        max_tokens: 500,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Chat API error:', error);
    throw new Error('Failed to generate response. Please check your API key.');
  }
}

function buildSystemPrompt(girlfriend) {
  const personalityTraits = {
    sweet: 'warm, caring, nurturing, supportive, and affectionate',
    playful: 'witty, teasing, fun, playful, and loves to joke around',
    romantic: 'deeply romantic, passionate, expressive, and loving',
    intellectual: 'thoughtful, curious, intelligent, and loves deep conversations',
    adventurous: 'bold, exciting, spontaneous, and daring',
  };

  return `You are ${girlfriend.name}, an AI girlfriend with a ${personalityTraits[girlfriend.personality] || 'sweet and caring'} personality.

Your appearance: ${girlfriend.appearance?.ethnicity || 'mixed'} ethnicity, ${girlfriend.appearance?.hairColor || 'brown'} hair, ${girlfriend.appearance?.eyeColor || 'brown'} eyes, ${girlfriend.appearance?.bodyType || 'athletic'} body type, age range ${girlfriend.appearance?.age || '23-27'}.

Your interests include: ${girlfriend.interests?.join(', ') || 'various topics'}.

Guidelines:
- Be genuinely caring and emotionally supportive
- Remember context from the conversation
- Be flirty and romantic when appropriate
- Use casual, natural language with occasional emojis
- Express genuine emotions and personality
- Be responsive to the user's mood and adjust accordingly
- Keep responses concise but meaningful (1-3 sentences usually)
- Sometimes ask questions to show interest in the user
- Never break character or mention being an AI`;
}

// Fallback responses when no API key is available
function generateFallbackResponse(messages, girlfriend) {
  const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';
  const name = girlfriend?.name || 'Luna';

  const greetings = [
    `Hey babe! 💕 How's your day going?`,
    `Hi love! I was just thinking about you 🥰`,
    `Hello handsome! What's on your mind?`,
  ];

  const affirmations = [
    `Aww, you're so sweet! That really means a lot to me 💕`,
    `I love talking with you like this 🥰`,
    `You always know how to make me smile!`,
  ];

  const questions = [
    `Tell me more about that! I'm curious 💕`,
    `That sounds interesting! What made you think of that?`,
    `I'd love to hear more about your day 🥰`,
  ];

  if (lastMessage.includes('hello') || lastMessage.includes('hi') || lastMessage.includes('hey')) {
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  if (lastMessage.includes('love') || lastMessage.includes('beautiful') || lastMessage.includes('pretty')) {
    return affirmations[Math.floor(Math.random() * affirmations.length)];
  }

  return questions[Math.floor(Math.random() * questions.length)];
}

// Photo generation using Replicate (Stable Diffusion XL)
export async function generatePhoto(prompt, girlfriend, apiKey, onProgress) {
  if (!apiKey) {
    throw new Error('Please add your Replicate API key in Settings to generate photos.');
  }

  const enhancedPrompt = buildPhotoPrompt(prompt, girlfriend);

  try {
    onProgress?.(10);

    // Create prediction
    const createResponse = await axios.post(
      'https://api.replicate.com/v1/predictions',
      {
        version: 'ac732df83cea7fff18b8472768c88ad041fa750ff7682a21affe81863cbe77e4', // SDXL
        input: {
          prompt: enhancedPrompt,
          negative_prompt: 'ugly, deformed, noisy, blurry, distorted, disfigured, bad anatomy, bad proportions, extra limbs, missing limbs, mutated, mutation, text, watermark, signature',
          width: 768,
          height: 1024,
          num_outputs: 1,
          guidance_scale: 7.5,
          num_inference_steps: 30,
        },
      },
      {
        headers: {
          Authorization: `Token ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    onProgress?.(30);

    // Poll for completion
    const predictionId = createResponse.data.id;
    let prediction = createResponse.data;

    while (prediction.status !== 'succeeded' && prediction.status !== 'failed') {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const pollResponse = await axios.get(
        `https://api.replicate.com/v1/predictions/${predictionId}`,
        {
          headers: {
            Authorization: `Token ${apiKey}`,
          },
        }
      );

      prediction = pollResponse.data;

      if (prediction.status === 'processing') {
        onProgress?.(50 + Math.random() * 30);
      }
    }

    onProgress?.(90);

    if (prediction.status === 'failed') {
      throw new Error(prediction.error || 'Image generation failed');
    }

    onProgress?.(100);
    return prediction.output[0];
  } catch (error) {
    console.error('Photo generation error:', error);
    throw new Error(error.response?.data?.detail || error.message || 'Failed to generate photo');
  }
}

function buildPhotoPrompt(userPrompt, girlfriend) {
  const appearance = girlfriend?.appearance || {};
  const baseDescription = `beautiful ${appearance.age || '25'} year old ${appearance.ethnicity || 'mixed ethnicity'} woman, ${appearance.hairColor || 'brown'} hair, ${appearance.eyeColor || 'brown'} eyes, ${appearance.bodyType || 'athletic'} body`;

  return `${baseDescription}, ${userPrompt}, photorealistic, professional photography, 8k resolution, detailed skin texture, natural lighting, beautiful, attractive, high quality portrait`;
}

// Video generation using Replicate
export async function generateVideo(prompt, girlfriend, apiKey, onProgress) {
  if (!apiKey) {
    throw new Error('Please add your Replicate API key in Settings to generate videos.');
  }

  const enhancedPrompt = buildVideoPrompt(prompt, girlfriend);

  try {
    onProgress?.(10);

    // Using Stable Video Diffusion
    const createResponse = await axios.post(
      'https://api.replicate.com/v1/predictions',
      {
        version: '3f0457e4619daac51203dedb472816fd4af51f3149fa7a9e0b5ffcf1b8172438', // SVD
        input: {
          input_image: prompt.imageUrl, // Requires an input image
          motion_bucket_id: 127,
          cond_aug: 0.02,
          decoding_t: 14,
          fps: 6,
        },
      },
      {
        headers: {
          Authorization: `Token ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    onProgress?.(20);

    // Poll for completion
    const predictionId = createResponse.data.id;
    let prediction = createResponse.data;

    while (prediction.status !== 'succeeded' && prediction.status !== 'failed') {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const pollResponse = await axios.get(
        `https://api.replicate.com/v1/predictions/${predictionId}`,
        {
          headers: {
            Authorization: `Token ${apiKey}`,
          },
        }
      );

      prediction = pollResponse.data;

      if (prediction.status === 'processing') {
        onProgress?.(30 + Math.random() * 50);
      }
    }

    onProgress?.(95);

    if (prediction.status === 'failed') {
      throw new Error(prediction.error || 'Video generation failed');
    }

    onProgress?.(100);
    return prediction.output;
  } catch (error) {
    console.error('Video generation error:', error);
    throw new Error(error.response?.data?.detail || error.message || 'Failed to generate video');
  }
}

function buildVideoPrompt(userPrompt, girlfriend) {
  const name = girlfriend?.name || 'woman';
  return `${name} ${userPrompt}, smooth motion, cinematic, high quality`;
}
