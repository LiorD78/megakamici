/* Letní verze tu měla upozornění z chatu. Nová aplikace je nemá, tenhle soubor je na telefonech odhlásí. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.registration.unregister()));
