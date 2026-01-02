import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Image, Video, Sparkles, Heart, MoreVertical } from 'lucide-react';
import { useStore } from '../store/useStore';
import { generateChatResponse, generatePhoto } from '../services/aiService';
import PhotoGenerator from './PhotoGenerator';
import './Chat.css';

function Chat() {
  const { girlfriend, messages, addMessage, apiKeys, isGenerating, setIsGenerating } = useStore();
  const [input, setInput] = useState('');
  const [showPhotoGen, setShowPhotoGen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isGenerating) return;

    const userMessage = {
      content: input.trim(),
      sender: 'user',
    };

    addMessage(userMessage);
    setInput('');
    setIsTyping(true);

    try {
      const response = await generateChatResponse(
        [...messages, userMessage],
        girlfriend,
        apiKeys.openai
      );

      // Simulate typing delay for realism
      await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

      addMessage({
        content: response,
        sender: 'girlfriend',
      });
    } catch (error) {
      addMessage({
        content: "Sorry babe, I'm having trouble connecting right now. Try again? 💕",
        sender: 'girlfriend',
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="avatar-small">
            {girlfriend?.avatar ? (
              <img src={girlfriend.avatar} alt={girlfriend.name} />
            ) : (
              <div className="avatar-placeholder-small">
                {girlfriend?.name?.charAt(0)}
              </div>
            )}
            <span className="online-dot"></span>
          </div>
          <div className="header-text">
            <h2>{girlfriend?.name}</h2>
            <span className="typing-status">
              {isTyping ? 'typing...' : 'Active now'}
            </span>
          </div>
        </div>
        <div className="chat-header-actions">
          <button className="icon-btn" onClick={() => setShowPhotoGen(true)} title="Generate Photo">
            <Image size={20} />
          </button>
          <button className="icon-btn" title="More options">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      <div className="messages-container">
        {messages.length === 0 && (
          <div className="empty-chat">
            <div className="empty-icon">
              <Heart size={48} />
            </div>
            <h3>Start a conversation with {girlfriend?.name}</h3>
            <p>Say hi and get to know your AI girlfriend</p>
            <div className="suggestion-chips">
              <button onClick={() => setInput("Hey beautiful, how are you?")}>
                Hey beautiful, how are you?
              </button>
              <button onClick={() => setInput("I missed you! 💕")}>
                I missed you! 💕
              </button>
              <button onClick={() => setInput("Tell me about yourself")}>
                Tell me about yourself
              </button>
            </div>
          </div>
        )}

        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`message ${message.sender}`}
            >
              {message.sender === 'girlfriend' && (
                <div className="message-avatar">
                  {girlfriend?.avatar ? (
                    <img src={girlfriend.avatar} alt="" />
                  ) : (
                    <div className="avatar-placeholder-tiny">
                      {girlfriend?.name?.charAt(0)}
                    </div>
                  )}
                </div>
              )}
              <div className="message-bubble">
                {message.imageUrl && (
                  <img src={message.imageUrl} alt="" className="message-image" />
                )}
                {message.content && <p>{message.content}</p>}
                <span className="message-time">{formatTime(message.timestamp)}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="message girlfriend"
          >
            <div className="message-avatar">
              <div className="avatar-placeholder-tiny">
                {girlfriend?.name?.charAt(0)}
              </div>
            </div>
            <div className="message-bubble typing">
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <div className="chat-input-wrapper">
          <button className="input-action" onClick={() => setShowPhotoGen(true)}>
            <Image size={20} />
          </button>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`Message ${girlfriend?.name}...`}
            rows={1}
          />
          <button
            className={`send-btn ${input.trim() ? 'active' : ''}`}
            onClick={handleSend}
            disabled={!input.trim() || isGenerating}
          >
            <Send size={20} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showPhotoGen && (
          <PhotoGenerator onClose={() => setShowPhotoGen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default Chat;
