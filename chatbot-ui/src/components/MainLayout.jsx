import { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import Sidebar from './Sidebar';
import HomeSection from './HomeSection';
import SettingsSection from './SettingsSection';
import Chat from '../pages/Chat';

const MainLayout = () => {
  const [activeSection, setActiveSection] = useState('home');
  const { sidebarCollapsed, setSidebarCollapsed } = useTheme();

  // Auto-collapse sidebar when switching to chat
  useEffect(() => {
    if (activeSection === 'chat') {
      setSidebarCollapsed(true);
    } else {
      setSidebarCollapsed(false);
    }
  }, [activeSection, setSidebarCollapsed]);

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <HomeSection setActiveSection={setActiveSection} />;
      case 'chat':
        return <Chat />;
      case 'settings':
        return <SettingsSection />;
      default:
        return <HomeSection setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="main-layout">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <div className={`main-content ${sidebarCollapsed ? 'full-width' : ''}`}>
        {renderContent()}
      </div>
    </div>
  );
};

export default MainLayout;
