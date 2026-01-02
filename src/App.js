import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import Layout from './components/Layout';
import Onboarding from './components/Onboarding';
import Chat from './components/Chat';
import Gallery from './components/Gallery';
import VideoGallery from './components/VideoGallery';
import Profile from './components/Profile';
import Settings from './components/Settings';

function App() {
  const { girlfriend } = useStore();

  if (!girlfriend) {
    return <Onboarding />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Chat />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/videos" element={<VideoGallery />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
