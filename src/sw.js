// version: 1.3.17

import { cleanupOutdatedCaches, precacheAndRoute } from "workbox-precaching";

cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("push", (event) => {
  const data = event.data?.json();

  const title = data?.title ?? "MoodPhant";
  const options = {
    body: data?.body ?? "You have a new notification!",
    icon: "pwa-icon-192.png",
    badge: "pwa-icon-192.png",
    requireInteraction: true,
    vibrate: [100, 50, 100],
    // URL для переходу
    // data: {
    //   url: data?.url ?? "/",
    //   ...data,
    // },
    // actions: [
    //   { action: "open", title: "Open" },
    //   { action: "dismiss", title: "Dismiss" },
    // ],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// self.addEventListener("notificationclick", (event) => {
//   event.notification.close();
//   const url = event.notification.data?.url ?? "/";
//   event.waitUntil(
//     clients.matchAll({ type: "window" }).then((clientList) => {
//       // Якщо вже є вкладка з цим сайтом — фокусуємо
//       for (const client of clientList) {
//         if (client.url === url && "focus" in client) {
//           return client.focus();
//         }
//       }
//       if (clients.openWindow) {
//         return clients.openWindow(url);
//       }
//     })
//   );
// });
