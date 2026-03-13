import React, { useRef, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ChatHeader from './components/ChatHeader';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import TypingIndicator from './components/TypingIndicator';
import useChat from './hooks/useChat';
import './styles/custom.css';

function App() {
  const { messages, isTyping, error, sendMessage, clearChat } = useChat();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  return (
    <Container fluid className="vh-100 d-flex align-items-center justify-content-center p-3">
      <Row className="w-100 h-100" style={{ maxWidth: '1200px' }}>
        <Col md={12} className="h-100">
          <div className="chat-container bg-white rounded-3 shadow h-100 d-flex flex-column">
            <ChatHeader onClearChat={clearChat} />
            
            <div className="messages-container flex-grow-1 p-3 overflow-auto">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            <ChatInput 
              onSendMessage={sendMessage} 
              isTyping={isTyping}
              error={error}
            />
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default App;