import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Trash2, Download, X, Plus, Sparkles, Play, Pause } from 'lucide-react';
import { useStore } from '../store/useStore';
import VideoGenerator from './VideoGenerator';
import './VideoGallery.css';

function VideoGallery() {
  const { videos, deleteVideo, girlfriend } = useStore();
  const [showGenerator, setShowGenerator] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [playingId, setPlayingId] = useState(null);

  const handleDownload = async (url, filename) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename || 'ai-girlfriend-video.mp4';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const togglePlay = (videoId) => {
    if (playingId === videoId) {
      setPlayingId(null);
    } else {
      setPlayingId(videoId);
    }
  };

  return (
    <div className="video-gallery-page">
      <div className="gallery-header">
        <div className="header-info">
          <h1>Video Gallery</h1>
          <p>{videos.length} videos of {girlfriend?.name}</p>
        </div>
        <button className="btn-primary" onClick={() => setShowGenerator(true)}>
          <Sparkles size={18} />
          Generate Video
        </button>
      </div>

      {videos.length === 0 ? (
        <div className="empty-gallery">
          <div className="empty-icon">
            <Video size={48} />
          </div>
          <h3>No videos yet</h3>
          <p>Generate your first video of {girlfriend?.name}</p>
          <button className="btn-primary" onClick={() => setShowGenerator(true)}>
            <Plus size={18} />
            Create First Video
          </button>
        </div>
      ) : (
        <div className="video-grid">
          <AnimatePresence>
            {videos.map((video) => (
              <motion.div
                key={video.id}
                className="video-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                layout
              >
                <div className="video-wrapper">
                  <video
                    src={video.url}
                    loop
                    muted
                    playsInline
                    ref={(el) => {
                      if (el) {
                        if (playingId === video.id) {
                          el.play();
                        } else {
                          el.pause();
                          el.currentTime = 0;
                        }
                      }
                    }}
                  />
                  <div
                    className="video-overlay"
                    onClick={() => togglePlay(video.id)}
                  >
                    {playingId === video.id ? (
                      <Pause size={32} />
                    ) : (
                      <Play size={32} />
                    )}
                  </div>
                </div>
                <div className="video-info">
                  <p className="video-prompt">{video.prompt}</p>
                  <span className="video-date">{formatDate(video.createdAt)}</span>
                </div>
                <div className="video-actions">
                  <button
                    className="action-btn"
                    onClick={() => handleDownload(video.url, `${girlfriend?.name}-${video.id}.mp4`)}
                    title="Download"
                  >
                    <Download size={16} />
                  </button>
                  <button
                    className="action-btn delete"
                    onClick={() => deleteVideo(video.id)}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {showGenerator && (
          <VideoGenerator onClose={() => setShowGenerator(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
          >
            <button className="lightbox-close" onClick={() => setSelectedVideo(null)}>
              <X size={24} />
            </button>
            <motion.video
              src={selectedVideo.url}
              controls
              autoPlay
              loop
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default VideoGallery;
