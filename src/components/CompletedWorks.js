import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Works.css';

const CompletedWorks = ({ works }) => {
  const { t } = useLanguage();

  return (
    <div className="works-container">
      <h2 className="works-title">{t('completedWorks')}</h2>
      
      {works.length === 0 ? (
        <div className="no-works">
          <p>No completed works yet</p>
        </div>
      ) : (
        <div className="works-grid">
          {works.map(work => (
            <div key={work.id} className="work-card completed-card">
              <div className="work-images">
                {work.image && (
                  <div className="original-image">
                    <h4>Original Issue:</h4>
                    <img src={work.image} alt="Original Issue" />
                  </div>
                )}
                
                {work.completedImage && (
                  <div className="completed-image">
                    <h4>After Resolution:</h4>
                    <img src={work.completedImage} alt="Completed Work" />
                  </div>
                )}
              </div>
              
              <div className="work-content">
                <h3 className="work-description">{work.description}</h3>
                
                <div className="work-details">
                  <div className="work-detail">
                    <strong>{t('location')}:</strong> {work.location}
                  </div>
                  <div className="work-detail">
                    <strong>Completed Date:</strong> {new Date(work.completedDate).toLocaleDateString()}
                  </div>
                  <div className="work-detail">
                    <strong>{t('status')}:</strong> 
                    <span className="status-badge completed-status">
                      {t('completed')}
                    </span>
                  </div>
                </div>

                {work.completedDescription && (
                  <div className="completion-description">
                    <h4>Resolution Details:</h4>
                    <p>{work.completedDescription}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompletedWorks;
