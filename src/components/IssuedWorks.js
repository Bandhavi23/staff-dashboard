import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Works.css';

const IssuedWorks = ({ works, onAcceptWork, onCompleteWork }) => {
  const { t } = useLanguage();
  const [completingWork, setCompletingWork] = useState(null);
  const [completionData, setCompletionData] = useState({
    image: null,
    description: ''
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCompletionData({
          ...completionData,
          image: e.target.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCompleteSubmit = () => {
    if (!completionData.image || !completionData.description) {
      alert(t('fillAllFields'));
      return;
    }
    
    onCompleteWork(completingWork, completionData.image, completionData.description);
    setCompletingWork(null);
    setCompletionData({ image: null, description: '' });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ff9800';
      case 'in_progress': return '#2196f3';
      case 'completed': return '#4caf50';
      default: return '#757575';
    }
  };

  return (
    <div className="works-container">
      <h2 className="works-title">{t('issuedWorks')}</h2>
      
      {works.length === 0 ? (
        <div className="no-works">
          <p>No issued works available</p>
        </div>
      ) : (
        <div className="works-grid">
          {works.map(work => (
            <div key={work.id} className="work-card">
              {work.image && (
                <div className="work-image">
                  <img src={work.image} alt="Issue" />
                </div>
              )}
              
              <div className="work-content">
                <h3 className="work-description">{work.description}</h3>
                
                <div className="work-details">
                  <div className="work-detail">
                    <strong>{t('citizenId') || 'Citizen ID'}:</strong> {work.citizenId}
                  </div>
                  <div className="work-detail">
                    <strong>{t('location')}:</strong> {work.location}
                  </div>
                  <div className="work-detail">
                    <strong>{t('timeLimit')}:</strong> {new Date(work.timeLimit).toLocaleDateString()}
                  </div>
                  <div className="work-detail">
                    <strong>{t('status')}:</strong> 
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(work.status) }}
                    >
                      {t(work.status)}
                    </span>
                  </div>
                </div>

                <div className="work-actions">
                  {work.status === 'pending' && (
                    <button 
                      className="accept-btn"
                      onClick={() => onAcceptWork(work.id)}
                    >
                      {t('acceptWork')}
                    </button>
                  )}
                  
                  {work.status === 'in_progress' && (
                    <button 
                      className="complete-btn"
                      onClick={() => setCompletingWork(work.id)}
                    >
                      Mark as {t('completed')}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {completingWork && (
        <div className="completion-modal">
          <div className="completion-content">
            <div className="completion-header">
              <h3>Complete Work</h3>
              <button 
                className="close-btn"
                onClick={() => setCompletingWork(null)}
              >
                ×
              </button>
            </div>
            
            <div className="completion-form">
              <div className="form-group">
                <label>{t('uploadImage')}</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageUpload}
                />
                {completionData.image && (
                  <div className="preview-image">
                    <img src={completionData.image} alt="Preview" />
                  </div>
                )}
              </div>
              
              <div className="form-group">
                <label>{t('issueDescription')}</label>
                <textarea
                  value={completionData.description}
                  onChange={(e) => setCompletionData({
                    ...completionData,
                    description: e.target.value
                  })}
                  placeholder="Describe how the issue was resolved..."
                  rows="4"
                />
              </div>
              
              <div className="completion-actions">
                <button 
                  className="submit-btn"
                  onClick={handleCompleteSubmit}
                >
                  {t('submit')}
                </button>
                <button 
                  className="cancel-btn"
                  onClick={() => setCompletingWork(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IssuedWorks;
