import React, { useState, useContext, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles, AlertCircle } from 'lucide-react';
import MarkdownRenderer from './MarkdownRenderer';

const ChatInterface = () => {
  const [messages, setMessages] = useState([
    { sender: 'assistant', text: 'Hello! I am your AI Project Generator powered by local Ollama (`llama3.2:3b`). How can I help you design, structure, or generate your next MERN project today?' }
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;

    const userMessage = input.trim();
    setInput('');

    // Append User message
    const updatedMessages = [...messages, { sender: 'user', text: userMessage }];
    setMessages(updatedMessages);
    setIsStreaming(true);

    // Placeholder for streaming AI response
    setMessages((prev) => [...prev, { sender: 'assistant', text: '' }]);

    try {
      const response = await fetch('/api/ai/chat/stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!response.ok) throw new Error('Streaming failed from server');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split('\n\n');
        buffer = parts.pop(); // Keep incomplete trailing chunk in buffer

        for (const part of parts) {
          const lines = part.split('\n');
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const parsed = JSON.parse(line.replace('data: ', ''));
                if (parsed.chunk) {
                  streamedResponse += parsed.chunk;
                  setMessages((prev) => {
                    const newArr = [...prev];
                    newArr[newArr.length - 1] = { sender: 'assistant', text: streamedResponse };
                    return newArr;
                  });
                }
              } catch (err) {}
            }
          }
        }
      }

      setIsStreaming(false);

    } catch (err) {
      console.error(err);
      setIsStreaming(false);
      setMessages((prev) => {
        const newArr = [...prev];
        newArr[newArr.length - 1] = { sender: 'assistant', text: 'Error connecting to Ollama service. Make sure `ollama serve` is running and `llama3.2:3b` is installed.' };
        return newArr;
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%' }}>
      {/* Message List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              gap: '1rem',
              maxWidth: '85%',
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: msg.sender === 'user' ? 'var(--accent-gradient)' : '#1e293b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {msg.sender === 'user' ? <User size={18} color="white" /> : <Bot size={18} color="#06b6d4" />}
            </div>

            <div
              className="glass-panel"
              style={{
                padding: '1rem 1.25rem',
                borderRadius: msg.sender === 'user' ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                background: msg.sender === 'user' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(17, 24, 39, 0.8)',
                borderColor: msg.sender === 'user' ? 'rgba(99, 102, 241, 0.4)' : 'rgba(255, 255, 255, 0.1)',
              }}
            >
              <MarkdownRenderer content={msg.text || (isStreaming && index === messages.length - 1 ? 'Thinking...' : '')} />
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form onSubmit={handleSend} style={{ padding: '1.25rem', background: 'rgba(15, 23, 42, 0.9)', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.75rem' }}>
        <input
          type="text"
          className="input-field"
          placeholder="Ask Ollama llama3.2:3b to generate architecture, APIs, or database models..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isStreaming}
        />
        <button type="submit" className="btn-primary" disabled={isStreaming || !input.trim()}>
          <Send size={18} /> Stream
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;
