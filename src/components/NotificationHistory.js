import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './NotificationHistory.css';

const NotificationHistory = ({ userType = 'officer' }) => {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const storageKey = userType === 'officer' ? 'officer_notifications' : 'citizen_notifications';
    const savedNotifications = JSON.parse(localStorage.getItem(storageKey) || '[]');
    setNotifications(savedNotifications);
  }, [userType]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="notification-history">
      <div className="notification-header">
        <h3>{userType === 'officer' ? 'Officer Notifications' : 'Citizen Notifications'}</h3>
        <span className="notification-count">{notifications.length} messages</span>
      </div>
      
      <div className="notification-list">
        {notifications.length === 0 ? (
          <div className="no-notifications">
            <p>No notifications yet</p>
          </div>
        ) : (
          notifications.map((notification, index) => (
            <div key={index} className="notification-item">
              <div className="notification-content">
                <div className="notification-meta">
                  <span className="notification-type">Work Completed</span>
                  <span className="notification-time">{formatDate(notification.timestamp)}</span>
                </div>
                
                <div className="notification-details">
                  <p className="notification-message">{notification.message}</p>
                  
                  <div className="work-info">
                    <div className="work-detail">
                      <strong>Work ID:</strong> {notification.workDetails.workId}
                    </div>
                    <div className="work-detail">
                      <strong>Location:</strong> {notification.workDetails.location}
                    </div>
                    {userType === 'officer' && (
                      <div className="work-detail">
                        <strong>Completed by:</strong> {notification.from.staffName} ({notification.from.staffId})
                      </div>
                    )}
                    {userType === 'citizen' && (
                      <div className="work-detail">
                        <strong>Department:</strong> {notification.from.department}
                      </div>
                    )}
                  </div>
                  
                  {notification.completion.image && (
                    <div className="completion-image">
                      <img src={notification.completion.image} alt="Completed work" />
                    </div>
                  )}
                  
                  <div className="completion-description">
                    <strong>Resolution:</strong> {notification.completion.description}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationHistory;
