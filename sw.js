/* Retired: payment alerts moved to randomai.in/activation/. When the browser
   picks up this version it cancels the old alert subscription and removes
   itself, so the owner stops getting duplicate alerts. */
async function retire() {
  try {
    const sub = await self.registration.pushManager.getSubscription();
    if (sub) await sub.unsubscribe();
  } catch (e) {}
  await self.registration.unregister();
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(retire()));

// A push that still reaches this old address must be shown (browser rule),
// then the subscription is cancelled.
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.title || "Random XP Activation", {
    body: (d.body || "") + "\n(Alerts now come from randomai.in)",
    icon: "logo.png",
    data: { url: "https://randomai.in/activation/admin.html" }
  }).then(retire));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow("https://randomai.in/activation/admin.html"));
});
