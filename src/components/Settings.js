import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Key, Trash2, AlertTriangle, Check, Eye, EyeOff, ExternalLink } from 'lucide-react';
import { useStore } from '../store/useStore';
import './Settings.css';

function Settings() {
  const { apiKeys, setApiKey, resetAll, girlfriend } = useStore();
  const [showKeys, setShowKeys] = useState({});
  const [saved, setSaved] = useState({});
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleKeyChange = (provider, value) => {
    setApiKey(provider, value);
    setSaved(prev => ({ ...prev, [provider]: false }));
  };

  const handleSave = (provider) => {
    setSaved(prev => ({ ...prev, [provider]: true }));
    setTimeout(() => {
      setSaved(prev => ({ ...prev, [provider]: false }));
    }, 2000);
  };

  const toggleShowKey = (provider) => {
    setShowKeys(prev => ({ ...prev, [provider]: !prev[provider] }));
  };

  const handleReset = () => {
    resetAll();
    setShowResetConfirm(false);
    window.location.reload();
  };

  const apiProviders = [
    {
      id: 'openai',
      name: 'OpenAI',
      description: 'Powers AI conversations with your girlfriend',
      placeholder: 'sk-...',
      docsUrl: 'https://platform.openai.com/api-keys',
    },
    {
      id: 'replicate',
      name: 'Replicate',
      description: 'Generates photos and videos using AI models',
      placeholder: 'r8_...',
      docsUrl: 'https://replicate.com/account/api-tokens',
    },
    {
      id: 'stability',
      name: 'Stability AI',
      description: 'Alternative image generation (optional)',
      placeholder: 'sk-...',
      docsUrl: 'https://platform.stability.ai/account/keys',
    },
  ];

  return (
    <div className="settings-page">
      <div className="settings-header">
        <SettingsIcon size={28} />
        <h1>Settings</h1>
      </div>

      <div className="settings-content">
        <section className="settings-section">
          <div className="section-header">
            <Key size={20} />
            <h2>API Keys</h2>
          </div>
          <p className="section-description">
            Connect AI services to enable photo generation and enhanced conversations.
            Your API keys are stored locally in your browser.
          </p>

          <div className="api-keys-list">
            {apiProviders.map((provider) => (
              <div key={provider.id} className="api-key-item">
                <div className="api-key-header">
                  <div className="api-key-info">
                    <h3>{provider.name}</h3>
                    <p>{provider.description}</p>
                  </div>
                  <a
                    href={provider.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="docs-link"
                  >
                    Get API Key
                    <ExternalLink size={14} />
                  </a>
                </div>
                <div className="api-key-input-wrapper">
                  <input
                    type={showKeys[provider.id] ? 'text' : 'password'}
                    value={apiKeys[provider.id] || ''}
                    onChange={(e) => handleKeyChange(provider.id, e.target.value)}
                    placeholder={provider.placeholder}
                  />
                  <button
                    className="toggle-visibility"
                    onClick={() => toggleShowKey(provider.id)}
                    title={showKeys[provider.id] ? 'Hide' : 'Show'}
                  >
                    {showKeys[provider.id] ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                  <button
                    className="save-key-btn"
                    onClick={() => handleSave(provider.id)}
                    disabled={!apiKeys[provider.id]}
                  >
                    {saved[provider.id] ? (
                      <>
                        <Check size={16} />
                        Saved
                      </>
                    ) : (
                      'Save'
                    )}
                  </button>
                </div>
                {apiKeys[provider.id] && (
                  <span className="key-status connected">
                    <Check size={14} />
                    Connected
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="settings-section danger-zone">
          <div className="section-header">
            <AlertTriangle size={20} />
            <h2>Danger Zone</h2>
          </div>
          <p className="section-description">
            These actions are irreversible. Please be certain before proceeding.
          </p>

          <div className="danger-actions">
            <div className="danger-item">
              <div className="danger-info">
                <h3>Reset Everything</h3>
                <p>Delete your girlfriend profile, all messages, photos, videos, and API keys.</p>
              </div>
              <button
                className="btn-danger"
                onClick={() => setShowResetConfirm(true)}
              >
                <Trash2 size={18} />
                Reset All Data
              </button>
            </div>
          </div>
        </section>
      </div>

      {showResetConfirm && (
        <motion.div
          className="reset-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowResetConfirm(false)}
        >
          <motion.div
            className="reset-modal"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="reset-modal-icon">
              <AlertTriangle size={48} />
            </div>
            <h2>Are you sure?</h2>
            <p>
              This will permanently delete {girlfriend?.name}'s profile, all your messages,
              {' '}{useStore.getState().photos.length} photos, and all settings.
              This action cannot be undone.
            </p>
            <div className="reset-modal-actions">
              <button className="btn-secondary" onClick={() => setShowResetConfirm(false)}>
                Cancel
              </button>
              <button className="btn-danger" onClick={handleReset}>
                <Trash2 size={18} />
                Delete Everything
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default Settings;
