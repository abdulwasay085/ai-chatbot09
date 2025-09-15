import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { 
  Home, 
  MessageCircle, 
  Settings, 
  Sun, 
  Moon, 
  Palette,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ activeSection, setActiveSection }) => {
  const { theme, accentColor, sidebarCollapsed, toggleTheme, changeAccentColor, toggleSidebar } = useTheme();
  const { user, logout } = useAuth();
  const [showColorPicker, setShowColorPicker] = useState(false);

  const predefinedColors = [
    '#6366f1', // Indigo
    '#8b5cf6', // Violet
    '#ec4899', // Pink
    '#ef4444', // Red
    '#f97316', // Orange
    '#eab308', // Yellow
    '#22c55e', // Green
    '#06b6d4', // Cyan
    '#3b82f6', // Blue
    '#6366f1', // Indigo
  ];

  const menuItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <MessageCircle size={24} />
          </div>
          {!sidebarCollapsed && (
            <span className="logo-text">AI Chatbot</span>
          )}
        </div>
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          {sidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setActiveSection(item.id)}
            title={sidebarCollapsed ? item.label : ''}
          >
            <item.icon size={20} />
            {!sidebarCollapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {!sidebarCollapsed && activeSection !== 'chat' && (
        <div className="sidebar-content">
          <div className="customization-section">
            <h3>Change the colors to customize your bot</h3>
            
            <div className="theme-section">
              <h4>Theme</h4>
              <div className="theme-options">
                <button
                  className={`theme-option ${theme === 'light' ? 'active' : ''}`}
                  onClick={() => theme !== 'light' && toggleTheme()}
                >
                  <Sun size={20} />
                  <span>Light</span>
                </button>
                <button
                  className={`theme-option ${theme === 'dark' ? 'active' : ''}`}
                  onClick={() => theme !== 'dark' && toggleTheme()}
                >
                  <Moon size={20} />
                  <span>Dark</span>
                </button>
              </div>
            </div>

            <div className="color-section">
              <h4>Color</h4>
              <p className="color-subtitle">Accent color</p>
              <div className="color-grid">
                {predefinedColors.map((color, index) => (
                  <button
                    key={index}
                    className={`color-option ${accentColor === color ? 'active' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => changeAccentColor(color)}
                    title={`Color ${index + 1}`}
                  />
                ))}
                <button
                  className="color-picker-button"
                  onClick={() => setShowColorPicker(!showColorPicker)}
                  title="Custom color"
                >
                  <Palette size={16} />
                </button>
              </div>
              
              {showColorPicker && (
                <div className="custom-color-picker">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => changeAccentColor(e.target.value)}
                    className="color-input"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="sidebar-footer">
        {!sidebarCollapsed && (
          <div className="user-info">
            <div className="user-avatar">
              <User size={16} />
            </div>
            <div className="user-details">
              <span className="user-name">{user?.name || 'User'}</span>
              <span className="user-email">{user?.email}</span>
            </div>
          </div>
        )}
        <button 
          className="logout-button" 
          onClick={logout}
          title={sidebarCollapsed ? 'Logout' : ''}
        >
          <LogOut size={20} />
          {!sidebarCollapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
