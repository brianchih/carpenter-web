const CACHE_NAME = 'daily-soul-v1';
const urlsToCache = [
  '/',
  '/index.html',
  // 在正式環境中，我們會在這裡加入 CSS, JS 檔案和圖片的網址
];

// 安裝階段：將核心檔案存入快取
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// 攔截網路請求：如果快取有就給快取，沒有就去網路抓
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // 快取有命中，直接回傳
        if (response) {
          return response;
        }
        // 快取沒命中，向網路請求
        return fetch(event.request);
      }
    )
  );
});