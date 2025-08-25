//service worker file
self.addEventListener('push', function (event) {
  console.log(event.data.text());
  const {title, body, icon}=  JSON.parse(event.data.text());
  if (event.data) {
    
    // const options = {
    //   body: data.body,
    //   icon: data.icon || '/favicon.png',
    //   badge: '/favicon.png',
    //   vibrate: [100, 50, 100],
    //   data: {
    //     dateOfArrival: Date.now(),
    //     primaryKey: '2',
    //   },
    // }

    event.waitUntil(self.registration.showNotification(title, {body, icon}))
  }
})
 
self.addEventListener('notificationclick', function (event) {
  console.log('Notification click received.')
  event.notification.close()
  event.waitUntil(clients.openWindow('<https://your-website.com>'))
})