import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Trash2, Download, X, Plus, Sparkles, ZoomIn } from 'lucide-react';
import { useStore } from '../store/useStore';
import PhotoGenerator from './PhotoGenerator';
import './Gallery.css';

function Gallery() {
  const { photos, deletePhoto, girlfriend } = useStore();
  const [showGenerator, setShowGenerator] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const handleDownload = async (url, filename) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename || 'ai-girlfriend-photo.png';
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

  return (
    <div className="gallery-page">
      <div className="gallery-header">
        <div className="header-info">
          <h1>Photo Gallery</h1>
          <p>{photos.length} photos of {girlfriend?.name}</p>
        </div>
        <button className="btn-primary" onClick={() => setShowGenerator(true)}>
          <Sparkles size={18} />
          Generate Photo
        </button>
      </div>

      {photos.length === 0 ? (
        <div className="empty-gallery">
          <div className="empty-icon">
            <Image size={48} />
          </div>
          <h3>No photos yet</h3>
          <p>Generate your first photo of {girlfriend?.name}</p>
          <button className="btn-primary" onClick={() => setShowGenerator(true)}>
            <Plus size={18} />
            Create First Photo
          </button>
        </div>
      ) : (
        <div className="photo-grid">
          <AnimatePresence>
            {photos.map((photo) => (
              <motion.div
                key={photo.id}
                className="photo-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                layout
              >
                <div className="photo-wrapper" onClick={() => setSelectedPhoto(photo)}>
                  <img src={photo.url} alt={photo.prompt} />
                  <div className="photo-overlay">
                    <ZoomIn size={24} />
                  </div>
                </div>
                <div className="photo-info">
                  <p className="photo-prompt">{photo.prompt}</p>
                  <span className="photo-date">{formatDate(photo.createdAt)}</span>
                </div>
                <div className="photo-actions">
                  <button
                    className="action-btn"
                    onClick={() => handleDownload(photo.url, `${girlfriend?.name}-${photo.id}.png`)}
                    title="Download"
                  >
                    <Download size={16} />
                  </button>
                  <button
                    className="action-btn delete"
                    onClick={() => deletePhoto(photo.id)}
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
          <PhotoGenerator onClose={() => setShowGenerator(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button className="lightbox-close" onClick={() => setSelectedPhoto(null)}>
              <X size={24} />
            </button>
            <motion.img
              src={selectedPhoto.url}
              alt={selectedPhoto.prompt}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            />
            <div className="lightbox-info">
              <p>{selectedPhoto.prompt}</p>
              <div className="lightbox-actions">
                <button onClick={() => handleDownload(selectedPhoto.url)}>
                  <Download size={18} />
                  Download
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gallery;
