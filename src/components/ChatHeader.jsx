import React from "react";
import { Navbar, Container } from "react-bootstrap";

const ChatHeader = () => {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand>Gemini Chatbot</Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default ChatHeader;