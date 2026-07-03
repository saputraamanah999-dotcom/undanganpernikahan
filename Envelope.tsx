// Service Worker for Dual Wedding Invitation Reminders and Admin Broadcasts

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Listen for push notifications (simulated or real push server)
self.addEventListener('push', (event) => {
  let data = { title: 'Pemberitahuan Baru', message: 'Ada kabar baru dari pernikahan!', icon: '/icon.png' };
  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data = { title: 'Pemberitahuan', message: event.data.text() };
    }
  }

  const options = {
    body: data.message,
    icon: data.icon || 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=120',
    badge: data.icon || 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=120',
    vibrate: [200, 100, 200],
    data: {
      url: self.registration.scope
    }
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Listen to message events from the main window (for background/local task notifications)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    const { title, message, icon, url } = event.data;
    
    const options = {
      body: message,
      icon: icon || 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=120',
      badge: icon || 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=120',
      vibrate: [100, 50, 100],
      data: {
        url: url || self.registration.scope
      }
    };

    event.waitUntil(
      self.registration.showNotification(title, options)
    );
  }
});

// Handle notification click
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // If a window client is already open, focus it
      for (const client of clientList) {
        if (client.url === event.notification.data.url && 'focus' in client) {
          return client.focus();
        }
      }
      // Otherwise open a new window
      if (clients.openWindow) {
        return clients.openWindow(event.notification.data.url || '/');
      }
    })
  );
});
