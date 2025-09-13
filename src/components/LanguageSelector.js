import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './LanguageSelector.css';

const LanguageSelector = ({ onLanguageSelect }) => {
  const { t, setLanguage } = useLanguage();

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    onLanguageSelect();
  };

  return (
    <div className="language-selector-container">
      <div className="language-selector-card">
        <h2 className="language-title">{t('selectLanguage')}</h2>
        <div className="language-options">
          <button 
            className="language-btn english"
            onClick={() => handleLanguageSelect('english')}
          >
            English
          </button>
          <button 
            className="language-btn telugu"
            onClick={() => handleLanguageSelect('telugu')}
          >
            తెలుగు
          </button>
          <button 
            className="language-btn hindi"
            onClick={() => handleLanguageSelect('hindi')}
          >
            हिंदी
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;
