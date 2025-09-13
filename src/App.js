import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import LanguageSelector from './components/LanguageSelector';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState('language'); // language, auth, dashboard
  const [authMode, setAuthMode] = useState('login'); // login, signup
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setCurrentStep('dashboard');
    }
  }, []);

  const handleLanguageSelect = () => {
    setCurrentStep('auth');
  };

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentStep('dashboard');
  };

  const handleSignup = () => {
    setAuthMode('login');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setCurrentStep('language');
    setAuthMode('login');
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'language':
        return <LanguageSelector onLanguageSelect={handleLanguageSelect} />;
      
      case 'auth':
        return authMode === 'login' ? (
          <Login 
            onLogin={handleLogin}
            onSwitchToSignup={() => setAuthMode('signup')}
          />
        ) : (
          <Signup 
            onSignup={handleSignup}
            onSwitchToLogin={() => setAuthMode('login')}
          />
        );
      
      case 'dashboard':
        return <Dashboard user={currentUser} onLogout={handleLogout} />;
      
      default:
        return <LanguageSelector onLanguageSelect={handleLanguageSelect} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="App">
        {renderCurrentStep()}
      </div>
    </LanguageProvider>
  );
}

export default App;
