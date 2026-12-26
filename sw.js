
const key='kinetiq-1798320733645',urls=["./","./index.html","./logo.svg","./exercicios.json","./squat.png","./poses.webp","./rig/human-muscle-rig.NOTICE.md","./rig/human-muscle-rig.female.NOTICE.md","./rig/human-muscle-rig.female.json","./rig/human-muscle-rig.female.meshopt.glb","./rig/human-muscle-rig.json","./rig/human-muscle-rig.meshopt.glb","./manifest.webmanifest","./icon-192.png","./icon-512.png","./lite.task","./wasm/vision_wasm_internal.js","./wasm/vision_wasm_internal.wasm","./wasm/vision_wasm_nosimd_internal.js","./wasm/vision_wasm_nosimd_internal.wasm","./assets/atlas-BnP1SMaI.js","./assets/browser-_UCOGylI.js","./assets/encode-BbYnulgW.js","./assets/flow.worker-CBjsMwfl.js","./assets/ibm-plex-mono-latin-400-normal-B6RhGwqP.woff2","./assets/ibm-plex-mono-latin-400-normal-VQZwGNOI.woff","./assets/index-CbFpkqzf.css","./assets/index-CcuYf3Ks.js","./assets/index-Dxiltwgi.js","./assets/inference.worker-DL1e1iCj.js","./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","./assets/manrope-greek-wght-normal-DYTlBpHj.woff2","./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","./assets/readVideo-TaIBYIMY.js","./assets/trackFile-0paVtNSM.js","./assets/workbook-Bo8xaIKu.js"]
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kinetiq-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url)
if(e.request.method!=='GET'||u.origin!==location.origin)return
if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./')))
else if(urls.some(a=>new URL(a,location.href).href===u.href))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))
})
