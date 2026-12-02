/* 중부산동심 홈페이지 앱(홈 화면 추가)용 서비스워커 - 2026-12-02 */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;text-align:center;padding:60px 20px;color:#14213D"><h2>인터넷 연결을 확인해 주세요</h2><p>연결되면 중부산동심 홈페이지가 다시 열립니다.</p><p>문의 051-900-4777</p></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
