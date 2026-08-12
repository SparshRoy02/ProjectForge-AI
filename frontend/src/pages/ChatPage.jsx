import React from 'react';
import ChatInterface from '../components/ChatInterface';

const ChatPage = () => {
  return (
    <div style={{ height: 'calc(100vh - 70px)', width: '100%', display: 'flex', flexDirection: 'column' }}>
      <ChatInterface />
    </div>
  );
};

export default ChatPage;
