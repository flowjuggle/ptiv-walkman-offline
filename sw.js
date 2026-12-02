// Scope cache ownership to this installation. Leave ambiguous legacy caches untouched.
const PREFIX='ptiv-walkman:'+self.registration.scope+':';
const CACHE=PREFIX+'v8-isolation';
const ASSETS=['./','./index.html','./manifest.webmanifest','./ptiv-catalog.json','./icon.svg','./icon-192.png','./icon-512.png','./focus-ui.js','./focus-ui.css','./progressive-lyrics.js','./cactus-candidates.js','./cactus-import-ui.js'];
const scope=new URL(self.registration.scope);
const shell=new URL('./index.html',scope).href;
const allowed=new Set(ASSETS.map(p=>new URL(p,scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 const isShell=r.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL(shell).pathname);
 if(!isShell&&(r.mode==='navigate'||!allowed.has(u.href)))return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE),key=isShell?shell:u.href;
  const hit=await c.match(key);
  if(hit)return hit;
  const response=await fetch(r);
  if(response.ok)await c.put(key,response.clone()).catch(()=>{});
  return response;
 })());
});
// Release process: bump CACHE version whenever bundled assets change.
