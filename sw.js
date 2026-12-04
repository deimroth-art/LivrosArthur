self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // Mantém a requisição padrão na rede para sempre buscar livros atualizados
  e.respondWith(fetch(e.request));
});