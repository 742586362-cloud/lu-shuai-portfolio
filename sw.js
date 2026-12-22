// Only cache this portfolio's canonical entry. Other projects on the same
// GitHub Pages origin and deep links with query strings remain untouched.
const home = self.registration.scope
const bucket = 'portfolio-home-v1:' + home

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(bucket)
    const response = await fetch(home,{cache:'force-cache',priority:'low'})
    if (response.ok && !response.redirected) await cache.put(home,response)
    await self.skipWaiting()
  })())
})

self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))

self.addEventListener('fetch',event=>{
  const req=event.request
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
