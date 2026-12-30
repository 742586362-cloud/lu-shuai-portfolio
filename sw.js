// Only reuse immutable image URLs without revalidation.
const home = self.registration.scope
const bucket = 'portfolio-home-v1:' + home

// Avoid a second homepage download competing with the first screen.
self.addEventListener('install',event=>event.waitUntil((async()=>{
  try {
    const response=await fetch(home,{mode:'same-origin',cache:'only-if-cached'})
    if (response.ok && !response.redirected) await (await caches.open(bucket)).put(home,response)
  } catch { /* The canonical URL may not have been visited yet. */ }
  await self.skipWaiting()
})()))

self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))

self.addEventListener('fetch',event=>{
  const req=event.request
  if (req.destination==='image' && req.cache==='default' && req.url.startsWith(home) &&
      (req.url.startsWith(home+'assets/') || new URL(req.url).searchParams.has('v'))) {
    event.respondWith(fetch(req,{cache:'force-cache'}))
    return
  }
  if (req.mode !== 'navigate' || req.method !== 'GET' || req.url !== home) return
  const saved=caches.open(bucket).then(cache=>cache.match(home)).catch(()=>undefined)
  const update=fetch(req,{cache:'no-cache'}).then(response=>{
    const copy=response.ok && !response.redirected ? response.clone() : null
    return {response,copy}
  })
  event.waitUntil(update.then(async ({copy})=>{
    if (copy) await (await caches.open(bucket)).put(home,copy)
  }).catch(()=>{}))
  event.respondWith((async ()=>{
    const hit=await saved
    if (hit && req.cache !== 'reload' && req.cache !== 'no-cache') return hit
    try { return (await update).response }
    catch (error) { if (hit) return hit; throw error }
  })())
})
