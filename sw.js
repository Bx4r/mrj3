const CACHE='marjaa-f8d54a13d50f';
const ASSETS=["./logic-source-practice.js?v=f8d54a13d50f","./logic-plain-lessons.js?v=f8d54a13d50f","./lesson-images/cne2302/whiteboard/algebra.jpg","./logic-midterm2.js?v=f8d54a13d50f","./logic-midterm2-practice.js?v=f8d54a13d50f","./java-arrays-strings.js?v=f8d54a13d50f","./java78-practice.js?v=f8d54a13d50f","./java-teaching.js?v=f8d54a13d50f","./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./brand-logo.png","./study.css?v=f8d54a13d50f","./study-design.css?v=74a9a003254c","./fonts/ibm-plex-arabic-regular.ttf","./fonts/ibm-plex-arabic-medium.ttf","./fonts/ibm-plex-arabic-semibold.ttf","./fonts/ibm-plex-arabic-bold.ttf","./study-core.js?v=8db1d38f81ae","./java-data.js?v=f8d54a13d50f","./java-practice.js?v=f8d54a13d50f","./logic-data.js?v=f8d54a13d50f","./usul-data.js?v=f8d54a13d50f","./quran-excerpts.js?v=f8d54a13d50f","./fonts/uthmanic-hafs.ttf","./course-resources-data.js?v=f8d54a13d50f","./course-catalog.js?v=f8d54a13d50f","./study-components.js?v=f8d54a13d50f","./course-resources.js?v=52b015b12887","./lesson-explanations.js?v=f8d54a13d50f","./study-views.js?v=f8d54a13d50f","./study-exam.js?v=f8d54a13d50f","./course-labs.js?v=f8d54a13d50f","./study-desk.css?v=6fd0b6aa30e5","./study-desk.js?v=34bdc265709b","./study-app.js?v=fc374d07e16b","./favicon.svg","./favicon.ico","./maskable-512.png","./systems-data.js?v=f8d54a13d50f","./systems-diagrams.js?v=f8d54a13d50f","./diagram-images/cis2304/sad-usecase/13.jpg","./diagram-images/cis2304/sad-activity/9.jpg","./diagram-images/cis2304/sad-process/13.jpg","./diagram-images/cis2304/sad-process/15.jpg","./diagram-images/cis2304/sad-process/17.jpg","./diagram-images/cis2304/sad-behavior/10.jpg","./diagram-images/cis2304/sad-behavior/15.jpg","./diagram-images/cis2304/sad-behavior/21.jpg","./diagram-images/cis2304/sad-behavior/25.jpg","./diagram-images/cis2304/sad-design/15.jpg","./diagram-images/cis2304/sad-structure/11.jpg","./diagram-images/cis2304/sad-structure/35.jpg","./diagram-images/cis2304/sad-structure/33.jpg","./diagram-images/cis2304/sad-structure/14.jpg","./diagram-questions.js?v=f8d54a13d50f","./diagram-practice.js?v=f8d54a13d50f","./course-translations.js?v=f8d54a13d50f","./ui-translations.js?v=f8d54a13d50f","./java-advanced.js?v=f8d54a13d50f","./ethics-data.js?v=f8d54a13d50f","./digital-transformation-data.js?v=f8d54a13d50f","./lesson-images/cne2302/lecture-04/24.jpg","./lesson-images/cne2302/lecture-04/30.jpg","./lesson-images/cne2302/lecture-04/43.jpg","./lesson-images/cne2302/lecture-04/49.jpg","./lesson-images/cne2302/lecture-04/51.jpg","./lesson-images/cne2302/lecture-04/55.jpg","./lesson-images/cne2302/lecture-05/10.jpg","./lesson-images/cne2302/lecture-05/13.jpg","./lesson-images/cne2302/lecture-05/16.jpg","./diagram-images/cne2302/practice/s4-13c.jpg","./diagram-images/cne2302/practice/s4-13d.jpg","./diagram-images/cne2302/practice/s5-21.jpg","./diagram-images/cne2302/practice/s5-28.jpg","./diagram-images/cne2302/practice/s5-31.jpg","./diagram-images/cne2302/practice/s5-4d.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('marjaa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
async function navigation(request){
 const cache=await caches.open(CACHE),controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),6000);
 try{const response=await fetch(request,{signal:controller.signal});
  if(!response.ok)throw new Error('HTTP '+response.status);
  if((response.headers.get('content-type')||'').includes('text/html')){try{await cache.put('./index.html',response.clone());}catch{}}
  return response;
 }catch{const saved=await cache.match('./index.html');return saved||new Response('Connection unavailable. Please reconnect and try again.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
 finally{clearTimeout(timer);}
}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.headers.has('range')||e.request.destination==='video'||e.request.destination==='audio'||new URL(e.request.url).origin!==self.location.origin)return;
if(/\.(pdf|pptx)$/i.test(new URL(e.request.url).pathname)){e.respondWith((async()=>{const c=await caches.open(CACHE),saved=await c.match(e.request);if(saved)return saved;try{const r=await fetch(e.request);if(r.ok){try{await c.put(e.request,r.clone());}catch{}}return r;}catch{return new Response('Reconnect to open this PDF.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());}
else if(e.request.mode==='navigate'){e.respondWith(navigation(e.request));}
else{e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(async cached=>{if(cached)return cached;const response=await fetch(e.request);if(response.ok){try{const cache=await caches.open(CACHE);await cache.put(e.request,response.clone());}catch{}}return response;}));}});

// Match only the active app cache. Do not download or create entries for status checks.
self.addEventListener('message',event=>{
 const request=event.data, port=event.ports[0];
 if(request?.type!=='marjaa-availability'||!port||!Array.isArray(request.files))return;
 event.waitUntil((async()=>{
  const files={}, paths=[...new Set(request.files.filter(path=>
   typeof path==='string' && /^docs\/(?:[\w-]+\/)*[\w.-]+\.pdf$/i.test(path)))];
  await Promise.all(paths.map(async path=>{
   const response=await caches.match(new URL(path,self.location.href),{cacheName:CACHE});
   if(!response){files[path]='missing';return;}
   // A successful HTML fallback or a partial response is not an offline PDF.
   if(response.status===200 && /^application\/pdf(?:;|$)/i.test(response.headers.get('content-type')||'') &&
      response.headers.get('content-length')!=='0')files[path]='saved';
  }));
  let lessons=false;
  if(request.lessons && await caches.has(CACHE)){
   const cache=await caches.open(CACHE);
   const stored=new Set((await cache.keys()).map(key=>key.url));
   // Lesson text lives in the local scripts. This does not claim linked media is stored.
   lessons=ASSETS.filter(path=>path==='./index.html'||/\.js(?:\?|$)/.test(path))
     .every(path=>stored.has(new URL(path,self.location.href).href));
  }
  port.postMessage({files,lessons});
 })().catch(()=>port.postMessage({})));
});
