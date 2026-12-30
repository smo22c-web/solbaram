/* 옛 주소: 저장해 둔 화면을 쓰지 않고 스스로 해제 */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
