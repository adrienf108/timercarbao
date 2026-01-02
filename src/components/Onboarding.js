import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';
import { useStore } from '../store/useStore';
import './Onboarding.css';

const personalities = [
  { id: 'sweet', name: 'Sweet & Caring', emoji: '🥰', description: 'Warm, nurturing, and always supportive' },
  { id: 'playful', name: 'Playful & Fun', emoji: '😜', description: 'Witty, teasing, loves to joke around' },
  { id: 'romantic', name: 'Romantic & Passionate', emoji: '💕', description: 'Deeply romantic and expressive' },
  { id: 'intellectual', name: 'Intellectual & Deep', emoji: '🧠', description: 'Thoughtful, curious, loves deep talks' },
  { id: 'adventurous', name: 'Adventurous & Bold', emoji: '🔥', description: 'Exciting, spontaneous, daring' },
];

const appearances = [
  { id: 'asian', name: 'Asian', description: 'East Asian features' },
  { id: 'european', name: 'European', description: 'European features' },
  { id: 'latina', name: 'Latina', description: 'Latin American features' },
  { id: 'african', name: 'African', description: 'African features' },
  { id: 'mixed', name: 'Mixed', description: 'Mixed ethnicity' },
];

const hairColors = ['Black', 'Brown', 'Blonde', 'Red', 'Pink', 'Blue', 'Purple'];
const eyeColors = ['Brown', 'Blue', 'Green', 'Hazel', 'Gray'];
const bodyTypes = ['Slim', 'Athletic', 'Curvy', 'Petite', 'Average'];
const ages = ['18-22', '23-27', '28-32', '33+'];

function Onboarding() {
  const { setGirlfriend, setApiKey } = useStore();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    personality: '',
    appearance: '',
    hairColor: 'Brown',
    eyeColor: 'Brown',
    bodyType: 'Athletic',
    age: '23-27',
    interests: [],
    openaiKey: '',
    replicateKey: '',
  });

  const interests = [
    'Movies', 'Music', 'Art', 'Gaming', 'Fitness', 'Cooking',
    'Travel', 'Reading', 'Photography', 'Dancing', 'Fashion', 'Nature'
  ];

  const updateForm = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const toggleInterest = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleComplete = () => {
    const girlfriend = {
      name: formData.name || 'Luna',
      personality: formData.personality || 'sweet',
      appearance: {
        ethnicity: formData.appearance || 'mixed',
        hairColor: formData.hairColor,
        eyeColor: formData.eyeColor,
        bodyType: formData.bodyType,
        age: formData.age,
      },
      interests: formData.interests,
      createdAt: new Date().toISOString(),
    };

    if (formData.openaiKey) {
      setApiKey('openai', formData.openaiKey);
    }
    if (formData.replicateKey) {
      setApiKey('replicate', formData.replicateKey);
    }

    setGirlfriend(girlfriend);
  };

  const canProceed = () => {
    switch (step) {
      case 0: return formData.name.length >= 2;
      case 1: return formData.personality;
      case 2: return formData.appearance;
      case 3: return true;
      case 4: return formData.interests.length >= 2;
      case 5: return true;
      default: return true;
    }
  };

  const steps = [
    // Step 0: Name
    <motion.div key="name" className="onboarding-step" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
      <h2>What would you like to call her?</h2>
      <p>Give your AI girlfriend a name</p>
      <input
        type="text"
        placeholder="Enter her name..."
        value={formData.name}
        onChange={(e) => updateForm('name', e.target.value)}
        autoFocus
      />
    </motion.div>,

    // Step 1: Personality
    <motion.div key="personality" className="onboarding-step" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
      <h2>Choose her personality</h2>
      <p>What kind of personality should she have?</p>
      <div className="option-grid">
        {personalities.map(p => (
          <button
            key={p.id}
            className={`option-card ${formData.personality === p.id ? 'selected' : ''}`}
            onClick={() => updateForm('personality', p.id)}
          >
            <span className="option-emoji">{p.emoji}</span>
            <span className="option-name">{p.name}</span>
            <span className="option-desc">{p.description}</span>
          </button>
        ))}
      </div>
    </motion.div>,

    // Step 2: Appearance
    <motion.div key="appearance" className="onboarding-step" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
      <h2>Choose her appearance</h2>
      <p>Select the base appearance type</p>
      <div className="option-grid horizontal">
        {appearances.map(a => (
          <button
            key={a.id}
            className={`option-card compact ${formData.appearance === a.id ? 'selected' : ''}`}
            onClick={() => updateForm('appearance', a.id)}
          >
            <span className="option-name">{a.name}</span>
          </button>
        ))}
      </div>
    </motion.div>,

    // Step 3: Details
    <motion.div key="details" className="onboarding-step" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
      <h2>Customize her look</h2>
      <p>Fine-tune her appearance</p>
      <div className="detail-grid">
        <div className="detail-group">
          <label>Hair Color</label>
          <div className="chip-group">
            {hairColors.map(color => (
              <button
                key={color}
                className={`chip ${formData.hairColor === color ? 'selected' : ''}`}
                onClick={() => updateForm('hairColor', color)}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
        <div className="detail-group">
          <label>Eye Color</label>
          <div className="chip-group">
            {eyeColors.map(color => (
              <button
                key={color}
                className={`chip ${formData.eyeColor === color ? 'selected' : ''}`}
                onClick={() => updateForm('eyeColor', color)}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
        <div className="detail-group">
          <label>Body Type</label>
          <div className="chip-group">
            {bodyTypes.map(type => (
              <button
                key={type}
                className={`chip ${formData.bodyType === type ? 'selected' : ''}`}
                onClick={() => updateForm('bodyType', type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
        <div className="detail-group">
          <label>Age Range</label>
          <div className="chip-group">
            {ages.map(age => (
              <button
                key={age}
                className={`chip ${formData.age === age ? 'selected' : ''}`}
                onClick={() => updateForm('age', age)}
              >
                {age}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>,

    // Step 4: Interests
    <motion.div key="interests" className="onboarding-step" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
      <h2>What are her interests?</h2>
      <p>Select at least 2 interests for better conversations</p>
      <div className="chip-group large">
        {interests.map(interest => (
          <button
            key={interest}
            className={`chip ${formData.interests.includes(interest) ? 'selected' : ''}`}
            onClick={() => toggleInterest(interest)}
          >
            {interest}
          </button>
        ))}
      </div>
    </motion.div>,

    // Step 5: API Keys
    <motion.div key="api" className="onboarding-step" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
      <h2>Connect AI Services</h2>
      <p>Add API keys for photo/video generation (optional - can add later)</p>
      <div className="api-inputs">
        <div className="input-group">
          <label>OpenAI API Key</label>
          <input
            type="password"
            placeholder="sk-..."
            value={formData.openaiKey}
            onChange={(e) => updateForm('openaiKey', e.target.value)}
          />
          <span className="input-hint">For chat conversations</span>
        </div>
        <div className="input-group">
          <label>Replicate API Key</label>
          <input
            type="password"
            placeholder="r8_..."
            value={formData.replicateKey}
            onChange={(e) => updateForm('replicateKey', e.target.value)}
          />
          <span className="input-hint">For photo & video generation</span>
        </div>
      </div>
    </motion.div>,
  ];

  return (
    <div className="onboarding">
      <div className="onboarding-background">
        <div className="bg-gradient"></div>
        <div className="bg-particles"></div>
      </div>

      <div className="onboarding-container">
        <div className="onboarding-header">
          <div className="logo">
            <Heart className="logo-icon" />
            <span className="gradient-text">AI Girlfriend</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${((step + 1) / steps.length) * 100}%` }}></div>
          </div>
          <span className="step-indicator">Step {step + 1} of {steps.length}</span>
        </div>

        <div className="onboarding-content">
          <AnimatePresence mode="wait">
            {steps[step]}
          </AnimatePresence>
        </div>

        <div className="onboarding-footer">
          {step > 0 && (
            <button className="btn-secondary" onClick={() => setStep(s => s - 1)}>
              <ChevronLeft size={20} />
              Back
            </button>
          )}
          <div className="spacer"></div>
          {step < steps.length - 1 ? (
            <button
              className="btn-primary"
              onClick={() => setStep(s => s + 1)}
              disabled={!canProceed()}
            >
              Continue
              <ChevronRight size={20} />
            </button>
          ) : (
            <button className="btn-primary glow" onClick={handleComplete}>
              <Sparkles size={20} />
              Create My Girlfriend
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Onboarding;
