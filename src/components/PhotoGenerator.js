import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, Image, Wand2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { generatePhoto } from '../services/aiService';
import './PhotoGenerator.css';

const presetPrompts = [
  { label: 'Casual selfie', prompt: 'taking a casual selfie, smiling warmly, natural makeup' },
  { label: 'Beach day', prompt: 'at the beach, summer vibes, golden hour lighting, bikini' },
  { label: 'Coffee date', prompt: 'at a cozy cafe, holding a coffee cup, warm lighting, casual outfit' },
  { label: 'Night out', prompt: 'dressed up for a night out, elegant dress, city lights background' },
  { label: 'Morning cute', prompt: 'just woke up, messy hair, natural beauty, cozy bedroom, pajamas' },
  { label: 'Workout', prompt: 'at the gym, athletic wear, fit and healthy, energetic pose' },
  { label: 'Glamour', prompt: 'glamorous photoshoot, professional lighting, stunning makeup, elegant' },
  { label: 'Romantic', prompt: 'romantic setting, candlelight, dreamy atmosphere, soft gaze' },
];

function PhotoGenerator({ onClose }) {
  const { girlfriend, apiKeys, addPhoto, setIsGenerating, generationProgress, setGenerationProgress } = useStore();
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [generatedImage, setGeneratedImage] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setIsGenerating(true);
    setError('');
    setGeneratedImage(null);
    setGenerationProgress(0);

    try {
      const imageUrl = await generatePhoto(
        prompt,
        girlfriend,
        apiKeys.replicate,
        setGenerationProgress
      );

      setGeneratedImage(imageUrl);
      addPhoto({
        url: imageUrl,
        prompt: prompt,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      setIsGenerating(false);
      setGenerationProgress(0);
    }
  };

  const handlePreset = (preset) => {
    setPrompt(preset.prompt);
  };

  return (
    <motion.div
      className="photo-generator-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="photo-generator-modal"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-title">
            <Sparkles size={24} className="title-icon" />
            <h2>Generate Photo</h2>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-content">
          <div className="prompt-section">
            <label>Describe the photo you want</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Describe what you want ${girlfriend?.name} to look like...`}
              rows={3}
            />
          </div>

          <div className="presets-section">
            <label>Quick presets</label>
            <div className="preset-chips">
              {presetPrompts.map((preset) => (
                <button
                  key={preset.label}
                  className={`preset-chip ${prompt === preset.prompt ? 'selected' : ''}`}
                  onClick={() => handlePreset(preset)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {isLoading && (
            <div className="progress-section">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${generationProgress}%` }}
                ></div>
              </div>
              <p className="progress-text">
                <Wand2 size={16} className="spin" />
                Generating your photo... {Math.round(generationProgress)}%
              </p>
            </div>
          )}

          {generatedImage && (
            <div className="result-section">
              <img src={generatedImage} alt="Generated" className="generated-image" />
              <p className="result-text">Photo saved to gallery!</p>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            className="btn-primary"
            onClick={handleGenerate}
            disabled={!prompt.trim() || isLoading}
          >
            <Sparkles size={18} />
            {isLoading ? 'Generating...' : 'Generate Photo'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default PhotoGenerator;
