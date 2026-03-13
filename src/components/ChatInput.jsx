import React, { useState } from 'react';
import { FiSend, FiAlertCircle } from 'react-icons/fi';

const ChatInput = ({ onSendMessage, isTyping, error }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isTyping) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="chat-input p-3 bg-white border-top">
      {error && (
        <div className="alert alert-danger d-flex align-items-center mb-3 py-2" role="alert">
          <FiAlertCircle className="me-2" />
          <small>{error}</small>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="d-flex gap-2">
        <div className="flex-grow-1">
          <input
            type="text"
            className="form-control"
            placeholder={isTyping ? "AI is thinking..." : "Type your message..."}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isTyping}
          />
        </div>
        <button 
          type="submit" 
          className="btn btn-primary d-flex align-items-center gap-2"
          disabled={!message.trim() || isTyping}
        >
          <FiSend size={18} />
          <span>Send</span>
        </button>
      </form>
      
      <div className="text-muted small mt-2">
        Press Enter to send, Shift+Enter for new line
      </div>
    </div>
  );
};

export default ChatInput;