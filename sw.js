// يحفظ صفحة الزائر وملفاتها لتعمل دون إنترنت في الوادي والرمال
const C='rawi-v3';
const CORE=['./','./index.html','./rawi.css','./data.js','./store.js','./config.js','./manifest.webmanifest','./icon-192.png','./symbol.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.hostname.includes('firestore')||u.hostname.includes('googleapis.com')&&!u.hostname.startsWith('fonts'))return;
  // ملفات الموقع نفسه: من الشبكة أولًا (لتصل التحديثات فورًا)، ومن الذاكرة عند انقطاع الإنترنت
  if(u.origin===location.origin){e.respondWith(fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));return}
  // الصوت والخطوط وملفات الموقع: من الذاكرة أولًا ثم الشبكة، مع حفظ نسخة
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&(u.origin===location.origin||/fonts|firebasestorage|unpkg|gstatic/.test(u.hostname))){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}
    return res;}).catch(()=>caches.match('./index.html'))));
});
