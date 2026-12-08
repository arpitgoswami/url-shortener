/**
 * ShortLink Service Worker
 * Provides offline support and caching for static assets
 */

const CACHE_NAME = 'shortlink-v1';
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/script.js',
    '/README.md',
    // External CDN resources (cache-first strategy)
    'https://cdn.tailwindcss.com',
    'https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js',
    'https://unpkg.com/lucide@latest',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
    'https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[SW] Caching static assets');
                return cache.addAll(STATIC_ASSETS.map(url => {
                    return new Request(url, { credentials: 'omit' });
                })).catch(err => {
                    console.warn('[SW] Some assets failed to cache:', err);
                });
            })
            .then(() => self.skipWaiting())
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames
                        .filter((name) => name !== CACHE_NAME)
                        .map((name) => {
                            console.log('[SW] Deleting old cache:', name);
                            return caches.delete(name);
                        })
                );
            })
            .then(() => self.clients.claim())
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }

    // Skip chrome-extension and other non-http(s) schemes
    if (!url.protocol.startsWith('http')) {
        return;
    }

    // Strategy: Network first for HTML, Cache first for static assets
    const isHTML = request.headers.get('accept')?.includes('text/html');
    const isStaticAsset = url.pathname.match(/\.(js|css|woff2?|png|jpg|jpeg|svg|ico)$/);

    if (isHTML) {
        // Network first for HTML (always get fresh content)
        event.respondWith(networkFirst(request));
    } else if (isStaticAsset || url.origin !== location.origin) {
        // Cache first for static assets and CDN resources
        event.respondWith(cacheFirst(request));
    } else {
        // Default: network first
        event.respondWith(networkFirst(request));
    }
});

// Cache first strategy
async function cacheFirst(request) {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
        return cachedResponse;
    }

    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, networkResponse.clone());
        }
        return networkResponse;
    } catch (error) {
        console.warn('[SW] Network request failed:', error);
        // Return a basic offline response for HTML
        if (request.headers.get('accept')?.includes('text/html')) {
            return new Response(
                '<html><body><h1>Offline</h1><p>Please check your connection.</p></body></html>',
                { headers: { 'Content-Type': 'text/html' }, status: 503 }
            );
        }
        throw error;
    }
}

// Network first strategy
async function networkFirst(request) {
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, networkResponse.clone());
        }
        return networkResponse;
    } catch (error) {
        console.warn('[SW] Network failed, trying cache:', error);
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            return cachedResponse;
        }
        // Offline fallback for HTML
        if (request.headers.get('accept')?.includes('text/html')) {
            return new Response(
                `<!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Offline - ShortLink</title>
                    <style>
                        body { font-family: system-ui; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; background: #f8fafc; }
                        .card { background: white; padding: 2rem; border-radius: 1rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); text-align: center; max-width: 400px; }
                        h1 { color: #1e293b; margin-bottom: 0.5rem; }
                        p { color: #64748b; }
                        button { margin-top: 1rem; padding: 0.75rem 1.5rem; background: #4f46e5; color: white; border: none; border-radius: 0.5rem; cursor: pointer; }
                    </style>
                </head>
                <body>
                    <div class="card">
                        <h1>🌐 You're Offline</h1>
                        <p>ShortLink needs an internet connection to work. Please check your connection and try again.</p>
                        <button onclick="window.location.reload()">Retry</button>
                    </div>
                </body>
                </html>`,
                { headers: { 'Content-Type': 'text/html' }, status: 503 }
            );
        }
        throw error;
    }
}

// Background sync for form submissions (when online)
self.addEventListener('sync', (event) => {
    if (event.tag === 'sync-urls') {
        event.waitUntil(syncUrls());
    }
});

async function syncUrls() {
    // In a real app, this would sync pending URL creations to the server
    console.log('[SW] Background sync triggered');
}

// Push notifications (future enhancement)
self.addEventListener('push', (event) => {
    if (event.data) {
        const data = event.data.json();
        const options = {
            body: data.body,
            icon: '/icon-192.png',
            badge: '/badge-72.png',
            vibrate: [100, 50, 100],
            data: {
                url: data.url || '/'
            }
        };
        event.waitUntil(
            self.registration.showNotification(data.title, options)
        );
    }
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow(event.notification.data.url)
    );
});