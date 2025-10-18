import { useEffect } from 'react';

export const useNotifications = () => {
  useEffect(() => {
    // Request notification permission if not already granted
    if ('Notification' in window && Notification.permission === 'default') {
      const permissions = localStorage.getItem('scrollsmart_permissions');
      if (permissions) {
        const parsed = JSON.parse(permissions);
        if (parsed.notifications) {
          Notification.requestPermission();
        }
      }
    }
  }, []);

  const sendNotification = (title: string, body: string, icon?: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      const permissions = localStorage.getItem('scrollsmart_permissions');
      if (permissions) {
        const parsed = JSON.parse(permissions);
        if (parsed.notifications) {
          new Notification(title, {
            body,
            icon: icon || '/icon-192.png',
            badge: '/icon-192.png',
          });
        }
      }
    }
  };

  return { sendNotification };
};
