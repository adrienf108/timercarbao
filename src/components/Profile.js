import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Edit2, Save, X, Sparkles, Camera } from 'lucide-react';
import { useStore } from '../store/useStore';
import './Profile.css';

const personalities = [
  { id: 'sweet', name: 'Sweet & Caring', emoji: '🥰' },
  { id: 'playful', name: 'Playful & Fun', emoji: '😜' },
  { id: 'romantic', name: 'Romantic & Passionate', emoji: '💕' },
  { id: 'intellectual', name: 'Intellectual & Deep', emoji: '🧠' },
  { id: 'adventurous', name: 'Adventurous & Bold', emoji: '🔥' },
];

const allInterests = [
  'Movies', 'Music', 'Art', 'Gaming', 'Fitness', 'Cooking',
  'Travel', 'Reading', 'Photography', 'Dancing', 'Fashion', 'Nature'
];

function Profile() {
  const { girlfriend, updateGirlfriend, photos, messages } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: girlfriend?.name || '',
    personality: girlfriend?.personality || 'sweet',
    interests: girlfriend?.interests || [],
  });

  const latestPhoto = photos[0];

  const handleSave = () => {
    updateGirlfriend({
      name: editData.name,
      personality: editData.personality,
      interests: editData.interests,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: girlfriend?.name || '',
      personality: girlfriend?.personality || 'sweet',
      interests: girlfriend?.interests || [],
    });
    setIsEditing(false);
  };

  const toggleInterest = (interest) => {
    setEditData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const getPersonality = (id) => personalities.find(p => p.id === id);
  const currentPersonality = getPersonality(girlfriend?.personality);

  const stats = {
    photos: photos.length,
    messages: messages.length,
    daysToghter: Math.floor((Date.now() - new Date(girlfriend?.createdAt).getTime()) / (1000 * 60 * 60 * 24)) + 1,
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-cover">
          {latestPhoto && <img src={latestPhoto.url} alt="" className="cover-image" />}
          <div className="cover-overlay"></div>
        </div>

        <div className="profile-avatar-section">
          <div className="profile-avatar">
            {latestPhoto ? (
              <img src={latestPhoto.url} alt={girlfriend?.name} />
            ) : (
              <div className="avatar-placeholder-large">
                {girlfriend?.name?.charAt(0)}
              </div>
            )}
            <div className="avatar-badge">
              <Heart size={16} fill="currentColor" />
            </div>
          </div>

          <div className="profile-title">
            {isEditing ? (
              <input
                type="text"
                value={editData.name}
                onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                className="name-input"
                autoFocus
              />
            ) : (
              <h1>{girlfriend?.name}</h1>
            )}
            <div className="personality-badge">
              <span className="emoji">{currentPersonality?.emoji}</span>
              <span>{currentPersonality?.name}</span>
            </div>
          </div>

          <div className="profile-actions">
            {isEditing ? (
              <>
                <button className="btn-secondary" onClick={handleCancel}>
                  <X size={18} />
                  Cancel
                </button>
                <button className="btn-primary" onClick={handleSave}>
                  <Save size={18} />
                  Save
                </button>
              </>
            ) : (
              <button className="btn-secondary" onClick={() => setIsEditing(true)}>
                <Edit2 size={18} />
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="profile-content">
        <div className="stats-card">
          <div className="stat">
            <span className="stat-value">{stats.daysToghter}</span>
            <span className="stat-label">Days Together</span>
          </div>
          <div className="stat">
            <span className="stat-value">{stats.messages}</span>
            <span className="stat-label">Messages</span>
          </div>
          <div className="stat">
            <span className="stat-value">{stats.photos}</span>
            <span className="stat-label">Photos</span>
          </div>
        </div>

        <div className="profile-section">
          <h2>Appearance</h2>
          <div className="appearance-details">
            <div className="detail-item">
              <span className="detail-label">Ethnicity</span>
              <span className="detail-value">{girlfriend?.appearance?.ethnicity || 'Not set'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Hair Color</span>
              <span className="detail-value">{girlfriend?.appearance?.hairColor || 'Not set'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Eye Color</span>
              <span className="detail-value">{girlfriend?.appearance?.eyeColor || 'Not set'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Body Type</span>
              <span className="detail-value">{girlfriend?.appearance?.bodyType || 'Not set'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Age Range</span>
              <span className="detail-value">{girlfriend?.appearance?.age || 'Not set'}</span>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2>Personality</h2>
          {isEditing ? (
            <div className="personality-grid">
              {personalities.map(p => (
                <button
                  key={p.id}
                  className={`personality-option ${editData.personality === p.id ? 'selected' : ''}`}
                  onClick={() => setEditData(prev => ({ ...prev, personality: p.id }))}
                >
                  <span className="emoji">{p.emoji}</span>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="personality-display">
              <span className="emoji large">{currentPersonality?.emoji}</span>
              <div>
                <h3>{currentPersonality?.name}</h3>
                <p>
                  {girlfriend?.personality === 'sweet' && 'Warm, caring, nurturing, supportive, and affectionate'}
                  {girlfriend?.personality === 'playful' && 'Witty, teasing, fun, playful, and loves to joke around'}
                  {girlfriend?.personality === 'romantic' && 'Deeply romantic, passionate, expressive, and loving'}
                  {girlfriend?.personality === 'intellectual' && 'Thoughtful, curious, intelligent, and loves deep conversations'}
                  {girlfriend?.personality === 'adventurous' && 'Bold, exciting, spontaneous, and daring'}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="profile-section">
          <h2>Interests</h2>
          {isEditing ? (
            <div className="interests-grid">
              {allInterests.map(interest => (
                <button
                  key={interest}
                  className={`interest-chip ${editData.interests.includes(interest) ? 'selected' : ''}`}
                  onClick={() => toggleInterest(interest)}
                >
                  {interest}
                </button>
              ))}
            </div>
          ) : (
            <div className="interests-display">
              {girlfriend?.interests?.map(interest => (
                <span key={interest} className="interest-tag">{interest}</span>
              ))}
              {(!girlfriend?.interests || girlfriend.interests.length === 0) && (
                <p className="no-interests">No interests set yet</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
