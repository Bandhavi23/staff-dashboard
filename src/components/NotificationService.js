// Notification service for sending messages to officers and citizens
class NotificationService {
  static async sendNotificationToOfficer(workDetails, staffDetails, completionImage, completionDescription) {
    const message = {
      type: 'work_completed',
      timestamp: new Date().toISOString(),
      from: {
        staffId: staffDetails.staffId,
        staffName: staffDetails.staffName,
        department: staffDetails.department
      },
      workDetails: {
        workId: workDetails.id,
        citizenId: workDetails.citizenId,
        description: workDetails.description,
        location: workDetails.location,
        assignedBy: workDetails.assignedBy
      },
      completion: {
        image: completionImage,
        description: completionDescription,
        completedAt: new Date().toISOString()
      },
      message: `Work ID ${workDetails.id} has been completed by ${staffDetails.staffName} (${staffDetails.staffId}). Location: ${workDetails.location}. Completion details: ${completionDescription}`
    };

    // Simulate sending notification to officer
    console.log('📧 Notification sent to Officer:', message);
    
    // Store notification in localStorage for demo purposes
    const notifications = JSON.parse(localStorage.getItem('officer_notifications') || '[]');
    notifications.unshift(message);
    localStorage.setItem('officer_notifications', JSON.stringify(notifications.slice(0, 50))); // Keep last 50

    // Show success message
    this.showNotificationSuccess('Officer notified successfully');
    
    return message;
  }

  static async sendNotificationToCitizen(workDetails, staffDetails, completionImage, completionDescription) {
    const message = {
      type: 'work_completed',
      timestamp: new Date().toISOString(),
      to: {
        citizenId: workDetails.citizenId
      },
      from: {
        department: staffDetails.department,
        staffName: staffDetails.staffName
      },
      workDetails: {
        workId: workDetails.id,
        description: workDetails.description,
        location: workDetails.location
      },
      completion: {
        image: completionImage,
        description: completionDescription,
        completedAt: new Date().toISOString()
      },
      message: `Dear Citizen (${workDetails.citizenId}), your reported issue at ${workDetails.location} has been resolved. Issue: ${workDetails.description}. Resolution: ${completionDescription}. Thank you for your patience.`
    };

    // Simulate sending notification to citizen
    console.log('📱 Notification sent to Citizen:', message);
    
    // Store notification in localStorage for demo purposes
    const notifications = JSON.parse(localStorage.getItem('citizen_notifications') || '[]');
    notifications.unshift(message);
    localStorage.setItem('citizen_notifications', JSON.stringify(notifications.slice(0, 50))); // Keep last 50

    // Show success message
    this.showNotificationSuccess('Citizen notified successfully');
    
    return message;
  }

  static showNotificationSuccess(message) {
    // Create a temporary notification popup
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(45deg, #4CAF50, #45a049);
      color: white;
      padding: 15px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      z-index: 10000;
      font-weight: 500;
      animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = `✅ ${message}`;

    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
      const style = document.createElement('style');
      style.id = 'notification-styles';
      style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  static async sendBothNotifications(workDetails, staffDetails, completionImage, completionDescription) {
    try {
      // Send notification to officer
      await this.sendNotificationToOfficer(workDetails, staffDetails, completionImage, completionDescription);
      
      // Send notification to citizen
      await this.sendNotificationToCitizen(workDetails, staffDetails, completionImage, completionDescription);
      
      return {
        success: true,
        message: 'Notifications sent to both officer and citizen'
      };
    } catch (error) {
      console.error('Error sending notifications:', error);
      return {
        success: false,
        message: 'Failed to send notifications'
      };
    }
  }
}

export default NotificationService;
