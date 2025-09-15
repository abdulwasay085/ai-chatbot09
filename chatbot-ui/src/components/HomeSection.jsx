import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Bot, MessageCircle, Zap, Shield, Clock } from 'lucide-react';
import apiClient from '../utils/api';

const HomeSection = ({ setActiveSection }) => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalConversations: 0,
    messagesSent: 0,
    hoursSaved: 0
  });
  const [loading, setLoading] = useState(true);

  const features = [
    {
      icon: MessageCircle,
      title: 'Smart Conversations',
      description: 'Engage in natural, intelligent conversations with our advanced AI assistant.'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Get instant responses powered by state-of-the-art language models.'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your conversations are encrypted and stored securely with full privacy protection.'
    },
    {
      icon: Clock,
      title: '24/7 Available',
      description: 'Access your AI assistant anytime, anywhere, whenever you need help.'
    }
  ];

  // Load user statistics
  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await apiClient.getChatStats();
        if (response.success) {
          setStats({
            totalConversations: response.data.totalConversations || 0,
            messagesSent: response.data.messagesSent || 0,
            hoursSaved: Math.round((response.data.messagesSent || 0) * 0.05) // Estimate 3 minutes saved per message
          });
        }
      } catch (error) {
        console.error('Failed to load stats:', error);
        // Keep default values on error
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadStats();
      
      // Set up real-time updates every 30 seconds
      const interval = setInterval(loadStats, 30000);
      
      return () => clearInterval(interval);
    } else {
      setLoading(false);
    }
  }, [user]);

  // Listen for new messages to update stats in real-time
  useEffect(() => {
    const handleNewMessage = () => {
      setStats(prev => ({
        ...prev,
        messagesSent: prev.messagesSent + 1,
        hoursSaved: Math.round((prev.messagesSent + 1) * 0.05)
      }));
    };

    // Listen for custom events from Chat component
    window.addEventListener('new-message-sent', handleNewMessage);
    
    return () => {
      window.removeEventListener('new-message-sent', handleNewMessage);
    };
  }, []);

  return (
    <div className="home-section">
      <div className="welcome-header">
        <div className="welcome-avatar">
          <Bot size={48} />
        </div>
        <h1>Welcome back, {user?.name || 'User'}!</h1>
        <p className="welcome-subtitle">
          Your intelligent AI assistant is ready to help you with anything you need.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon">
              <feature.icon size={24} />
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button className="action-button primary" onClick={() => setActiveSection('chat')}>
            <MessageCircle size={20} />
            Start New Chat
          </button>
          <button className="action-button secondary" onClick={() => setActiveSection('chat')}>
            <Clock size={20} />
            View Chat History
          </button>
        </div>
      </div>

      <div className="stats-section">
        <h2>Your Activity</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">
              {loading ? '...' : stats.totalConversations}
            </div>
            <div className="stat-label">Total Conversations</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {loading ? '...' : stats.messagesSent}
            </div>
            <div className="stat-label">Messages Sent</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {loading ? '...' : stats.hoursSaved}
            </div>
            <div className="stat-label">Hours Saved</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSection;
