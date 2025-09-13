import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Auth.css';

const Signup = ({ onSignup, onSwitchToLogin }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    staffId: '',
    staffName: '',
    password: '',
    confirmPassword: '',
    yearsOfExperience: '',
    contactNo: '',
    department: '',
    staffShift: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form - check all required fields
    const requiredFields = ['staffId', 'staffName', 'password', 'confirmPassword', 'yearsOfExperience', 'contactNo', 'department', 'staffShift'];
    const isFormValid = requiredFields.every(field => formData[field].toString().trim() !== '');
    
    if (!isFormValid) {
      alert(t('fillAllFields'));
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert(t('passwordMismatch'));
      return;
    }

    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('staffUsers') || '[]');
    const userExists = existingUsers.find(u => u.staffId === formData.staffId);
    
    if (userExists) {
      alert('User with this Staff ID already exists!');
      return;
    }

    // Save new user with all details
    const newUser = {
      staffId: formData.staffId,
      staffName: formData.staffName,
      password: formData.password,
      yearsOfExperience: parseInt(formData.yearsOfExperience),
      contactNo: formData.contactNo,
      department: formData.department,
      staffShift: formData.staffShift,
      worksCompleted: 0,
      createdAt: new Date().toISOString()
    };

    existingUsers.push(newUser);
    localStorage.setItem('staffUsers', JSON.stringify(existingUsers));
    
    alert(t('signupSuccess'));
    onSignup();
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">{t('staffSignup')}</h2>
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
            <label>{t('staffName')}</label>
            <input
              type="text"
              name="staffName"
              value={formData.staffName}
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

          <div className="form-group">
            <label>{t('confirmPassword')}</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('yearsOfExperience')}</label>
            <input
              type="number"
              name="yearsOfExperience"
              value={formData.yearsOfExperience}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('contactNo')}</label>
            <input
              type="tel"
              name="contactNo"
              value={formData.contactNo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('department')}</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">{t('department')}</option>
              <option value="water">{t('water')}</option>
              <option value="road">{t('road')}</option>
              <option value="electricity">{t('electricity')}</option>
              <option value="sanitation">{t('sanitation')}</option>
            </select>
          </div>

          <div className="form-group">
            <label>{t('staffShift')}</label>
            <select
              name="staffShift"
              value={formData.staffShift}
              onChange={handleChange}
              required
            >
              <option value="">{t('staffShift')}</option>
              <option value="morning">{t('morningShift')}</option>
              <option value="night">{t('nightShift')}</option>
            </select>
          </div>

          <button type="submit" className="auth-btn signup-btn">
            {t('signup')}
          </button>
        </form>

        <p className="auth-switch">
          {t('alreadyHaveAccount')}{' '}
          <button onClick={onSwitchToLogin} className="switch-btn">
            {t('login')}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;
