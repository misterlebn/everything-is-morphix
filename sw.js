/* Appli installable. Le jeu (index.html) passe toujours par le réseau pour avoir la dernière version ;
   les images portent le numéro de version dans leur adresse (?v=...) : on les garde pour ouvrir plus vite la fois suivante. */
const C='pokecrab-images';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),v=u.searchParams.get('v');if(e.request.method!=='GET'||u.origin!==location.origin||!v||!/\.webp$/.test(u.pathname))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok){for(const k of await c.keys())if(new URL(k.url).searchParams.get('v')!==v)c.delete(k);c.put(e.request,r.clone())}return r}).catch(()=>fetch(e.request)))});
