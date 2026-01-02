import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, Video, Wand2, Upload, Image } from 'lucide-react';
import { useStore } from '../store/useStore';
import { generateVideo } from '../services/aiService';
import './VideoGenerator.css';

const motionPresets = [
  { label: 'Gentle smile', motion: 'gentle smile and subtle head movement' },
  { label: 'Blowing kiss', motion: 'blowing a kiss with a flirty wink' },
  { label: 'Hair flip', motion: 'running fingers through hair, hair flip' },
  { label: 'Waving hello', motion: 'waving hello with a warm smile' },
  { label: 'Looking around', motion: 'looking around curiously, natural head movement' },
  { label: 'Dancing', motion: 'dancing to music, rhythmic movement' },
];

function VideoGenerator({ onClose }) {
  const { girlfriend, apiKeys, photos, addVideo, setIsGenerating, generationProgress, setGenerationProgress } = useStore();
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [motion, setMotion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [generatedVideo, setGeneratedVideo] = useState(null);

  const handleGenerate = async () => {
    if (!selectedPhoto) {
      setError('Please select a photo to animate');
      return;
    }

    setIsLoading(true);
    setIsGenerating(true);
    setError('');
    setGeneratedVideo(null);
    setGenerationProgress(0);

    try {
      const videoUrl = await generateVideo(
        { imageUrl: selectedPhoto.url, motion },
        girlfriend,
        apiKeys.replicate,
        setGenerationProgress
      );

      setGeneratedVideo(videoUrl);
      addVideo({
        url: videoUrl,
        prompt: motion || 'Animated photo',
        sourcePhoto: selectedPhoto.url,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      setIsGenerating(false);
      setGenerationProgress(0);
    }
  };

  return (
    <motion.div
      className="video-generator-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="video-generator-modal"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-title">
            <Video size={24} className="title-icon" />
            <h2>Generate Video</h2>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-content">
          <div className="photo-select-section">
            <label>Select a photo to animate</label>
            {photos.length === 0 ? (
              <div className="no-photos">
                <Image size={32} />
                <p>No photos yet. Generate some photos first!</p>
              </div>
            ) : (
              <div className="photo-select-grid">
                {photos.slice(0, 8).map((photo) => (
                  <div
                    key={photo.id}
                    className={`select-photo ${selectedPhoto?.id === photo.id ? 'selected' : ''}`}
                    onClick={() => setSelectedPhoto(photo)}
                  >
                    <img src={photo.url} alt="" />
                    {selectedPhoto?.id === photo.id && (
                      <div className="selected-check">✓</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="motion-section">
            <label>Describe the motion (optional)</label>
            <input
              type="text"
              value={motion}
              onChange={(e) => setMotion(e.target.value)}
              placeholder="e.g., smiling and waving, blowing a kiss..."
            />
          </div>

          <div className="motion-presets">
            <label>Quick presets</label>
            <div className="preset-chips">
              {motionPresets.map((preset) => (
                <button
                  key={preset.label}
                  className={`preset-chip ${motion === preset.motion ? 'selected' : ''}`}
                  onClick={() => setMotion(preset.motion)}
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
                Generating video... {Math.round(generationProgress)}%
              </p>
              <p className="progress-note">Video generation takes a few minutes. Please wait...</p>
            </div>
          )}

          {generatedVideo && (
            <div className="result-section">
              <video src={generatedVideo} autoPlay loop muted playsInline />
              <p className="result-text">Video saved to gallery!</p>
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
            disabled={!selectedPhoto || isLoading}
          >
            <Sparkles size={18} />
            {isLoading ? 'Generating...' : 'Generate Video'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default VideoGenerator;
