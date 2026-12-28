self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
// selalu ambil dari internet; jika putus, tampilkan pesan
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate")e.respondWith(fetch(e.request).catch(()=>new Response("<meta charset=utf-8><h2>Tidak ada internet</h2>",{headers:{"Content-Type":"text/html"}})))});
