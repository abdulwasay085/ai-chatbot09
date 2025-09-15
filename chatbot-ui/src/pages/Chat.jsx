import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import apiClient from '../utils/api';
import { Send, Bot, User, Trash2 } from 'lucide-react';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);
  const { user } = useAuth();
  const { sidebarCollapsed } = useTheme();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load chat history on component mount
  useEffect(() => {
    loadChatHistory();
  }, []);

  const loadChatHistory = async () => {
    try {
      const response = await apiClient.getChatHistory();
      if (response.success) {
        const formattedMessages = response.data.messages.map(msg => ({
          id: Date.now() + Math.random(),
          text: msg.content,
          sender: msg.role === 'user' ? 'user' : 'bot',
          timestamp: new Date(msg.timestamp)
        }));
        setMessages(formattedMessages);
      }
    } catch (error) {
      console.error('Failed to load chat history:', error);
      // If no history, show welcome message
      if (messages.length === 0) {
        setMessages([{
          id: 1,
          text: "Hello! I'm your AI assistant. How can I help you today?",
          sender: 'bot',
          timestamp: new Date()
        }]);
      }
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || isTyping) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText('');
    setIsTyping(true);
    setError('');

    try {
      const response = await apiClient.sendMessage(currentInput);
      if (response.success) {
        const botResponse = {
          id: Date.now() + 1,
          text: response.data.response,
          sender: 'bot',
          timestamp: new Date(response.data.timestamp)
        };
        setMessages(prev => [...prev, botResponse]);
        
        // Dispatch event for real-time stats update
        window.dispatchEvent(new CustomEvent('new-message-sent'));
      } else {
        setError(response.message || 'Failed to send message');
        // Remove the user message if API call failed
        setMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
      }
    } catch (error) {
      console.error('Send message error:', error);
      setError(error.message || 'Failed to send message');
      // Remove the user message if API call failed
      setMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
    } finally {
      setIsTyping(false);
    }
  };

  const clearChatHistory = async () => {
    try {
      const response = await apiClient.clearChatHistory();
      if (response.success) {
        setMessages([{
          id: 1,
          text: "Hello! I'm your AI assistant. How can I help you today?",
          sender: 'bot',
          timestamp: new Date()
        }]);
        setError('');
      }
    } catch (error) {
      console.error('Failed to clear chat history:', error);
      setError('Failed to clear chat history');
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`chat-container ${sidebarCollapsed ? 'full-width' : ''}`}>
      <div className="chat-header">
        <div className="chat-header-left">
          <div className="bot-avatar">
            <Bot size={24} />
          </div>
          <div className="chat-info">
            <h2>AI Assistant</h2>
            <span className="status">Online</span>
          </div>
        </div>
        <div className="chat-header-right">
          <button className="header-button" onClick={clearChatHistory} title="Clear chat">
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      <div className="chat-messages">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
          >
            <div className="message-avatar">
              {message.sender === 'user' ? (
                <User size={20} />
              ) : (
                <Bot size={20} />
              )}
            </div>
            <div className="message-content">
              <div className="message-text">{message.text}</div>
              <div className="message-time">{formatTime(message.timestamp)}</div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="message bot-message">
            <div className="message-avatar">
              <Bot size={20} />
            </div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="chat-input">
        <div className="input-container">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your message here..."
            className="message-input"
          />
          <button type="submit" className="send-button" disabled={!inputText.trim()}>
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default Chat;
