// 1. Cambiamos el nombre del caché para forzar una actualización
const CACHE_NAME = 'caloriai-cache-v11';

// 2. Definimos solo los archivos locales básicos a cachear en la instalación
const urlsToCache = [
  '/',
  '/index.html', // Es buena práctica incluir el index explícitamente
];

/**
 * Evento 'install':
 * Guarda en caché el "cascarón" básico de la aplicación (archivos locales).
 * Las librerías externas se guardarán dinámicamente cuando se pidan.
 */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache abierto, guardando el cascarón de la app');
        return cache.addAll(urlsToCache);
      })
  );
});

/**
 * Evento 'activate':
 * Se activa después de la instalación y limpia cualquier caché antiguo
 * que no coincida con el nuevo CACHE_NAME.
 */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Borrando caché antiguo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

/**
 * Evento 'fetch':
 * Intercepta todas las peticiones de red. Usa una estrategia "Network first".
 */
self.addEventListener('fetch', event => {
  event.respondWith(
    // 1. Intenta buscar el recurso en la red primero.
    fetch(event.request)
      .then(networkResponse => {
        // Si la petición a la red es exitosa...
        // 2. Abre el caché, clona la respuesta y la guarda para uso futuro.
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, networkResponse.clone());
          // 3. Devuelve la respuesta original de la red a la página.
          return networkResponse;
        });
      })
      .catch(() => {
        // Si la petición a la red falla (por ejemplo, si no hay conexión)...
        // 4. Intenta buscar una copia de respaldo en el caché.
        return caches.match(event.request);
      })
  );
});