import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Auth.css';

const Login = ({ onLogin, onSwitchToSignup }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    staffId: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if both fields are filled
    if (!formData.staffId || !formData.password) {
      alert(t('fillAllFields'));
      return;
    }

    // Check if user exists in localStorage
    const existingUsers = JSON.parse(localStorage.getItem('staffUsers') || '[]');
    const user = existingUsers.find(u => u.staffId === formData.staffId && u.password === formData.password);
    
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      alert(t('loginSuccess'));
      onLogin(user);
    } else {
      alert('Invalid credentials or user not found. Please signup first.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">{t('staffLogin')}</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>{t('staffId')}</label>
            <input
              type="text"
              name="staffId"
              value={formData.staffId}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('password')}</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="auth-btn login-btn">
            {t('login')}
          </button>
        </form>

        <p className="auth-switch">
          {t('dontHaveAccount')}{' '}
          <button onClick={onSwitchToSignup} className="switch-btn">
            {t('signup')}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
