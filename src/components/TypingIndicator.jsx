import React from 'react';
import { FiCpu } from 'react-icons/fi';

const TypingIndicator = () => {
  return (
    <div className="typing-indicator mb-3">
      <div className="d-flex align-items-start gap-2">
        <div className="avatar rounded-circle bg-primary d-flex align-items-center justify-content-center"
             style={{ width: '36px', height: '36px' }}>
          <FiCpu size={20} className="text-white" />
        </div>
        
        <div className="message-content p-3 rounded-3 bg-light">
          <div className="typing-animation d-flex gap-1">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;