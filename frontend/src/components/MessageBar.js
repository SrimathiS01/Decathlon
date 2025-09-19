import React, { useEffect } from 'react';
import '../styles/MessageBar.css';

const MessageBar = ({ message, type = 'success', onClose, duration = 4000 }) => {
  useEffect(() => {
    if (duration === 0) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!message) return null;

  const getIcon = () => {
    switch (type) {
      case 'success': return '✓';
      case 'error': return '✕';
      case 'warning': return '⚠';
      case 'info': return 'ℹ';
      default: return '✓';
    }
  };

  return (
    <div className={`message-bar message-bar-${type}`}>
      <div className="message-bar-content">
        <span className="message-icon">{getIcon()}</span>
        <div className="message-text">{message}</div>
        <button className="close-btn" onClick={onClose}>&times;</button>
      </div>
      <div className={`progress-bar progress-bar-${type}`} />
    </div>
  );
};

export default MessageBar;
