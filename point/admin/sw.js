/* 케이골프 포인트 관리자 — 서비스 워커.
   장부는 늘 실시간이어야 하므로 아무것도 캐시하지 않고 네트워크로 그대로 보낸다. */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){ /* network only */ });
