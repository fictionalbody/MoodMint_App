self.addEventListener("push", function (event) {
  const data = event.data?.json() ?? {};

  event.waitUntil(
    self.registration.showNotification(data.title || "MoodPhant3", {
      body: data.body || "You've got a message!",
      icon: "pwa-icon-192.png",
      badge: "pwa-icon-192.png",
      requireInteraction: true,
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const baseURL = self.location.origin;
  const path = "/today";
  const finalURL = baseURL + path;

  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if (client.url === finalURL && "focus" in client) {
            return client.focus();
          }
        }
        return clients.openWindow(finalURL);
      })
  );
});
