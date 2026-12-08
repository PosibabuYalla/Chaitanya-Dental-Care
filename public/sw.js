self.addEventListener("push", (event) => {
  if (!event.data) return;
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification(data.title ?? "New Appointment", {
      body: data.body ?? "",
      icon: "/logo.png",
      badge: "/logo.png",
      tag: "new-appointment",
      renotify: true,
      data: { url: "/bookings/dashboard" },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if (client.url.includes("/bookings") && "focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("/bookings/dashboard");
    })
  );
});
