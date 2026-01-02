import React from 'react';
import { NavLink } from 'react-router-dom';
import { MessageCircle, Image, Video, User, Settings } from 'lucide-react';
import { useStore } from '../store/useStore';
import './Layout.css';

function Layout({ children }) {
  const { girlfriend } = useStore();

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="girlfriend-avatar">
            {girlfriend?.avatar ? (
              <img src={girlfriend.avatar} alt={girlfriend.name} />
            ) : (
              <div className="avatar-placeholder">
                {girlfriend?.name?.charAt(0) || '?'}
              </div>
            )}
            <span className="online-indicator"></span>
          </div>
          <div className="girlfriend-info">
            <h2>{girlfriend?.name || 'Your AI Girlfriend'}</h2>
            <span className="status">Online</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <MessageCircle size={20} />
            <span>Chat</span>
          </NavLink>
          <NavLink to="/gallery" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Image size={20} />
            <span>Photos</span>
          </NavLink>
          <NavLink to="/videos" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Video size={20} />
            <span>Videos</span>
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <User size={20} />
            <span>Profile</span>
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <p className="powered-by">Powered by AI</p>
        </div>
      </aside>

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
