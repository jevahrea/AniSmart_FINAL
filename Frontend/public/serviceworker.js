/* eslint-disable no-restricted-globals */
const CACHE_NAME = "anismartv10";

// list of requests whose responses will be pre-cached at install
const INITIAL_CACHED_RESOURCES = [
	"/",
	// "/offline/",
	"/static/images/",
	"/offline/",
	"/offline.html",
	"/offline/offline.html",
	"/index.html",
	"/assets/style.css",
	"/assets/filter-tip-list.js",
	"/assets/share.js",
	"/assets/logo.png",
	"/hotlines",
	// "https://unpkg.com/prismjs@1.20.0/themes/prism-okaidia.css",
	// "/assets/localforage-1.10.0.min.js",
];

const OFFLINE_URL = "/offline/offline.html";

// install event handler (note async operation)
// opens named cache, pre-caches identified resources above
self.addEventListener("install", (event) => {
	event.waitUntil(
		(async () => {
			const cache = await caches.open(CACHE_NAME);
			console.log("[Service Worker] Caching all: app shell and content");
			await cache.addAll(INITIAL_CACHED_RESOURCES);
			// await cache.add(new Request(OFFLINE_URL, { cache: "reload" }));
		})()
	);
	// Force the waiting service worker to become the active service worker.
	self.skipWaiting();
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		(async () => {
			// Enable navigation preload if it's supported.
			// See https://developers.google.com/web/updates/2017/02/navigation-preload
			if ("navigationPreload" in self.registration) {
				await self.registration.navigationPreload.enable();
			}
		})()
	);

	// Tell the active service worker to take control of the page immediately.
	self.clients.claim();
});

// self.addEventListener("fetch", (e) => {
// 	console.log(`[Service Worker] Fetched resource ${e.request.url}`);
// });

self.addEventListener("fetch", (event) => {
	// Only call event.respondWith() if this is a navigation request
	// for an HTML page.
	if (event.request.mode === "navigate") {
		event.respondWith(
			(async () => {
				try {
					// First, try to use the navigation preload response if it's
					// supported.
					const preloadResponse = await event.preloadResponse;
					if (preloadResponse) {
						return preloadResponse;
					}

					// Always try the network first.
					const networkResponse = await fetch(event.request);
					return networkResponse;
				} catch (error) {
					// catch is only triggered if an exception is thrown, which is
					// likely due to a network error.
					// If fetch() returns a valid HTTP response with a response code in
					// the 4xx or 5xx range, the catch() will NOT be called.
					console.log("Fetch failed; returning offline page instead.", error);

					const cache = await caches.open(CACHE_NAME);
					const cachedResponse = await cache.match(OFFLINE_URL);
					return cachedResponse;
				}
			})()
		);
	}
});

// If our if() condition is false, then this fetch handler won't
// intercept the request. If there are any other fetch handlers
// registered, they will get a chance to call event.respondWith().
// If no fetch handlers call event.respondWith(), the request
// will be handled by the browser as if there were no service
// worker involvement.
