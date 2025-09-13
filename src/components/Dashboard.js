import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import IssuedWorks from './IssuedWorks';
import CompletedWorks from './CompletedWorks';
import NotificationService from './NotificationService';
import NotificationHistory from './NotificationHistory';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('issued');
  const [showProfile, setShowProfile] = useState(false);
  const [works, setWorks] = useState({
    issued: [],
    completed: []
  });

  useEffect(() => {
    // Load sample data or from localStorage
    // Create department-specific sample data
    const allSampleWorks = [
      // Water Department Issues
      {
        id: 1,
        citizenId: 'CIT001',
        description: 'Plumbing code violation and pipe installation issues requiring immediate attention',
        location: 'Main Street, Block A',
        timeLimit: '2024-01-15',
        image: 'https://intownplumbingtx.com/wp-content/uploads/2024/05/international-plumbing-code-web-img.jpg',
        status: 'pending',
        assignedBy: 'Officer John',
        department: 'water'
      },
      {
        id: 2,
        citizenId: 'CIT002',
        description: 'Water leakage in residential building causing structural damage and water wastage',
        location: 'Garden Colony, Block D',
        timeLimit: '2024-01-16',
        image: 'https://waterproofing.com.sg/wp-content/uploads/2018/12/water-leakages-1024x1024.jpg',
        status: 'pending',
        assignedBy: 'Officer Smith',
        department: 'water'
      },
      {
        id: 3,
        citizenId: 'CIT003',
        description: 'Underground water leak detection and repair needed in residential area',
        location: 'Market Street, Block E',
        timeLimit: '2024-01-17',
        image: 'https://www.architectureadrenaline.com/wp-content/uploads/2023/06/How-to-Find-a-Water-Leak-Underground-A-Step-by-Step-Guide_48840.jpg',
        status: 'pending',
        assignedBy: 'Officer Davis',
        department: 'water'
      },
      {
        id: 4,
        citizenId: 'CIT004',
        description: 'Burst water pipe causing flooding and emergency repair required',
        location: 'Central Avenue, Block F',
        timeLimit: '2024-01-18',
        image: 'https://www.waterindustryjournal.co.uk/wp-content/uploads/2018/02/burst-pipe.jpeg',
        status: 'pending',
        assignedBy: 'Officer Wilson',
        department: 'water'
      },
      {
        id: 5,
        citizenId: 'CIT005',
        description: 'Water not coming in residential area - complete water supply failure',
        location: 'Residential Complex, Block G',
        timeLimit: '2024-01-19',
        image: 'https://www.thecitizen.co.tz/resource/image/4952048/landscape_ratio3x2/1200/800/38ff1f137bc3fc16234f97d8365c9d1b/SR/water.jpg',
        status: 'pending',
        assignedBy: 'Officer Martinez',
        department: 'water'
      },
      // Electricity Department Issues
      {
        id: 6,
        citizenId: 'CIT006',
        description: 'Street light not working, creating safety hazard during night hours',
        location: 'Park Avenue, Block B',
        timeLimit: '2024-01-16',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
        status: 'pending',
        assignedBy: 'Officer Smith',
        department: 'electricity'
      },
      {
        id: 7,
        citizenId: 'CIT007',
        description: 'Power outage in residential area',
        location: 'Sunrise Colony, Block F',
        timeLimit: '2024-01-18',
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop',
        status: 'pending',
        assignedBy: 'Officer Wilson',
        department: 'electricity'
      },
      // Road Department Issues
      {
        id: 8,
        citizenId: 'CIT008',
        description: 'Pothole on road causing vehicle damage and traffic issues',
        location: 'Central Road, Block C',
        timeLimit: '2024-01-17',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
        status: 'pending',
        assignedBy: 'Officer Davis',
        department: 'road'
      },
      {
        id: 9,
        citizenId: 'CIT009',
        description: 'Road construction debris blocking traffic',
        location: 'Highway Junction, Block G',
        timeLimit: '2024-01-19',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop',
        status: 'pending',
        assignedBy: 'Officer Brown',
        department: 'road'
      },
      // Sanitation Department Issues
      {
        id: 10,
        citizenId: 'CIT010',
        description: 'Garbage not collected for several days',
        location: 'Residential Area, Block H',
        timeLimit: '2024-01-20',
        image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop',
        status: 'pending',
        assignedBy: 'Officer Green',
        department: 'sanitation'
      }
    ];

    // Filter works based on user's department
    const sampleIssuedWorks = allSampleWorks.filter(work => 
      work.department.toLowerCase() === user.department.toLowerCase()
    );

    const savedWorks = JSON.parse(localStorage.getItem(`works_${user.staffId}`) || '{}');
    setWorks({
      issued: savedWorks.issued || sampleIssuedWorks,
      completed: savedWorks.completed || []
    });
  }, [user.staffId]);

  const saveWorks = (newWorks) => {
    setWorks(newWorks);
    localStorage.setItem(`works_${user.staffId}`, JSON.stringify(newWorks));
  };

  const handleAcceptWork = (workId) => {
    const updatedWorks = {
      ...works,
      issued: works.issued.map(work => 
        work.id === workId ? { ...work, status: 'in_progress' } : work
      )
    };
    saveWorks(updatedWorks);
    alert(t('workAccepted'));
  };

  const handleCompleteWork = async (workId, image, description) => {
    const workToComplete = works.issued.find(work => work.id === workId);
    if (workToComplete) {
      const completedWork = {
        ...workToComplete,
        status: 'completed',
        completedImage: image,
        completedDescription: description,
        completedDate: new Date().toISOString()
      };

      const updatedWorks = {
        issued: works.issued.filter(work => work.id !== workId),
        completed: [...works.completed, completedWork]
      };
      
      saveWorks(updatedWorks);
      
      // Update user's completed works count
      const updatedUser = { ...user, worksCompleted: (user.worksCompleted || 0) + 1 };
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      
      // Send notifications to officer and citizen
      try {
        await NotificationService.sendBothNotifications(
          workToComplete,
          user,
          image,
          description
        );
        alert(t('workCompleted') + ' - Notifications sent to officer and citizen');
      } catch (error) {
        console.error('Failed to send notifications:', error);
        alert(t('workCompleted') + ' - Warning: Failed to send notifications');
      }
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">{t('staffDashboard')}</h1>
        <div className="header-actions">
          <button 
            className="profile-btn"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="profile-icon">👤</div>
            <span className="profile-text">{t('profile')}</span>
          </button>
        </div>
      </header>

      {showProfile && (
        <div className="profile-modal">
          <div className="profile-content">
            <div className="profile-header">
              <h3>{t('profile')}</h3>
              <button 
                className="close-btn"
                onClick={() => setShowProfile(false)}
              >
                ×
              </button>
            </div>
            <div className="profile-info">
              <div className="profile-item">
                <strong>{t('staffId')}:</strong> {user.staffId}
              </div>
              <div className="profile-item">
                <strong>{t('staffName')}:</strong> {user.staffName}
              </div>
              <div className="profile-item">
                <strong>{t('worksCompleted')}:</strong> {user.worksCompleted || 0}
              </div>
              <div className="profile-item">
                <strong>{t('yearsOfExperience')}:</strong> {user.yearsOfExperience || 0}
              </div>
              <div className="profile-item">
                <strong>{t('department')}:</strong> {user.department ? t(user.department) : 'N/A'}
              </div>
              <div className="profile-item">
                <strong>{t('contactNo')}:</strong> {user.contactNo || 'N/A'}
              </div>
            </div>
            <button className="signout-btn" onClick={onLogout}>
              {t('signout')}
            </button>
          </div>
        </div>
      )}

      <nav className="dashboard-nav">
        <button 
          className={`nav-btn ${activeTab === 'issued' ? 'active' : ''}`}
          onClick={() => setActiveTab('issued')}
        >
          {t('issuedWorks')}
        </button>
        <button 
          className={`nav-btn ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          {t('completedWorks')}
        </button>
        <button 
          className={`nav-btn ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          Notifications
        </button>
      </nav>

      <main className="dashboard-main">
        {activeTab === 'issued' ? (
          <IssuedWorks 
            works={works.issued}
            onAcceptWork={handleAcceptWork}
            onCompleteWork={handleCompleteWork}
          />
        ) : activeTab === 'completed' ? (
          <CompletedWorks works={works.completed} />
        ) : (
          <NotificationHistory userType="officer" />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
