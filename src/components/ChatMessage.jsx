import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { FiUser, FiCpu } from 'react-icons/fi';

const ChatMessage = ({ message }) => {
  const isBot = message.sender === 'bot';
  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className={`message-wrapper ${isBot ? 'bot-message' : 'user-message'} mb-3`}>
      <div className={`d-flex ${isBot ? '' : 'justify-content-end'}`}>
        <div className={`message-container ${isBot ? '' : 'text-end'}`} style={{ maxWidth: '80%' }}>
          <div className={`d-flex align-items-start ${isBot ? '' : 'flex-row-reverse'} gap-2`}>
            <div className={`avatar rounded-circle d-flex align-items-center justify-content-center ${isBot ? 'bg-primary' : 'bg-secondary'}`} 
                 style={{ width: '36px', height: '36px', minWidth: '36px' }}>
              {isBot ? <FiCpu size={20} className="text-white" /> : <FiUser size={20} className="text-white" />}
            </div>
            
            <div className={`message-content p-3 rounded-3 ${isBot ? 'bg-light' : 'bg-primary text-white'}`}>
              {isBot ? (
                <ReactMarkdown
                  components={{
                    code({node, inline, className, children, ...props}) {
                      const match = /language-(\w+)/.exec(className || '');
                      return !inline && match ? (
                        <SyntaxHighlighter
                          style={vscDarkPlus}
                          language={match[1]}
                          PreTag="div"
                          {...props}
                        >
                          {String(children).replace(/\n$/, '')}
                        </SyntaxHighlighter>
                      ) : (
                        <code className={className} {...props}>
                          {children}
                        </code>
                      );
                    }
                  }}
                >
                  {message.text}
                </ReactMarkdown>
              ) : (
                <p className="mb-0">{message.text}</p>
              )}
              <small className={`d-block mt-2 ${isBot ? 'text-muted' : 'text-white-50'}`}>
                {formattedTime}
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;