
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.tsx';
import Home from './components/Home.tsx';
import HowItWorks from './components/HowItWorks.tsx';
import Pricing from './components/Pricing.tsx';
import Dashboard from './components/Dashboard.tsx'; 
import SettingsView from './components/SettingsView.tsx';
import AuthModal from './components/AuthModal.tsx';
import { User, SubscriptionPlan } from './types.ts';
import { serverSave, serverLoad } from './services/gemini.ts';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('pexi_theme') === 'light' ? false : true);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  
  const [user, setUser] = useState<User>(() => {
    const savedUser = localStorage.getItem('pexi_user');
    return savedUser ? JSON.parse(savedUser) : {
      id: 'guest',
      name: 'ضيف Pexi',
      email: 'guest@pexi.ai',
      points: 1000,
      subscription: SubscriptionPlan.NONE,
      isLoggedIn: false,
    };
  });

  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    const loadTasks = async () => {
      const savedTasks = await serverLoad('tasks');
      if (savedTasks) setTasks(savedTasks);
    };
    loadTasks();
  }, []);

  useEffect(() => {
    localStorage.setItem('pexi_user', JSON.stringify(user));
    localStorage.setItem('pexi_theme', isDarkMode ? 'dark' : 'light');
    serverSave('tasks', tasks);
  }, [user, tasks, isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleLogin = (userData: { name: string, email: string }) => {
    setUser(prev => ({ ...prev, ...userData, isLoggedIn: true }));
    setIsAuthOpen(false);
    setCurrentPage('chat');
  };

  const handleLogout = () => {
    setUser({
      id: 'guest',
      name: 'ضيف Pexi',
      email: 'guest@pexi.ai',
      points: 500,
      subscription: SubscriptionPlan.NONE,
      isLoggedIn: false,
    });
    setCurrentPage('home');
  };

  const deductPoints = (amount: number) => {
    setUser(prev => ({ ...prev, points: Math.max(0, prev.points - amount) }));
  };

  const handleSubscribe = (planId: string) => {
    const pointsToAdd = planId === 'STARTER' ? 3000 : planId === 'PRO' ? 8000 : 15000;
    setUser(prev => ({
      ...prev,
      subscription: planId as SubscriptionPlan,
      points: prev.points + pointsToAdd
    }));
    setCurrentPage('chat');
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home': return <Home onStart={() => user.isLoggedIn ? setCurrentPage('chat') : setIsAuthOpen(true)} onPricing={() => setCurrentPage('pricing')} isDarkMode={isDarkMode} />;
      case 'how-it-works': return <HowItWorks isDarkMode={isDarkMode} />;
      case 'pricing': return <Pricing isDarkMode={isDarkMode} onSubscribe={handleSubscribe} />;
      case 'chat': return <Dashboard isDarkMode={isDarkMode} userPoints={user.points} deductPoints={deductPoints} />;
      case 'settings': return <SettingsView isDarkMode={isDarkMode} user={user} onLogout={handleLogout} />;
      default: return <Home onStart={() => setIsAuthOpen(true)} onPricing={() => setCurrentPage('pricing')} isDarkMode={isDarkMode} />;
    }
  };

  const isFixedLayout = currentPage === 'chat';

  return (
    <div className={`min-h-screen w-full transition-colors duration-300 flex flex-col ${isDarkMode ? 'bg-[#050505] text-[#e5e5e5]' : 'bg-[#f9fafb] text-[#111827]'}`}>
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        user={user} 
        onLogout={handleLogout} 
        onOpenAuth={() => setIsAuthOpen(true)} 
      />
      
      <main className={`flex-1 ${isFixedLayout ? 'h-[calc(100vh-80px)] overflow-hidden' : 'h-auto overflow-y-auto'}`}>
        {renderContent()}
      </main>

      {isAuthOpen && <AuthModal isDarkMode={isDarkMode} onClose={() => setIsAuthOpen(false)} onLogin={handleLogin} />}
      
      <button 
        onClick={toggleTheme}
        className="fixed bottom-6 left-6 p-4 rounded-full bg-blue-600/90 backdrop-blur-md text-white shadow-2xl z-[70] hover:scale-110 transition-transform active:scale-95"
      >
        {isDarkMode ? '🌙' : '☀️'}
      </button>
    </div>
  );
};

export default App;
