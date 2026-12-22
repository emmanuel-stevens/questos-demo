// THE SHELL IS KEPT SO THE REALM OPENS WITH NO NETWORK (B51 ruling C,
// 2026-09-04: "C first, then B, A, D — as recommended").
//
// THIS FILE OVERTURNS HALF OF A STANDING DECISION AND KEEPS THE OTHER HALF,
// which is why the reason is written here rather than in a commit message.
// `index.html` refused a service worker on 2026-08-25 in these words: *"the
// realm syncs, and an offline cache in front of a synced realm is a
// correctness problem wearing a feature's clothes."* That sentence is still
// true and this worker obeys it. What it refused was caching the REALM; what
// the founder ruled on 09-04 is caching the SHELL — the document, the script,
// the stylesheet, the icons. So the two live together under one hard law:
//
//   THE WORKER MAY NEVER CACHE A REALM RESPONSE. `/api/` is refused by name,
//   nothing but same-origin GET is considered, and a response that is not
//   `ok` is never stored. `tests/offline.test.js` reads THIS FILE and fails if
//   the refusal leaves it, because the law is only kept where it is called —
//   the lesson `/api/reach` paid for on 2026-09-01, where thirty passing unit
//   tests guarded a module while the route above it granted what they refuse.
//
// THE STALE SHELL IS THE NEW FAILURE SHAPE, and it is answered by construction
// rather than by a promise:
//
//   1. THE CACHE IS NAMED FOR THE BUILD. `src/offline.js` registers this
//      worker as `sw.js?v=<sha>`, so a new deploy is a new cache and the old
//      one is deleted on activate. THE WORKER HOLDS NO COPY OF THE STAMP —
//      it reads its own URL — so there is one place a build is identified and
//      no second copy to drift (the six-copies defect, one file over).
//   2. A DOCUMENT IS NETWORK-FIRST. Cache-first on the HTML is precisely how a
//      site serves a stale shell forever; network-first means an online knight
//      always gets the deploy that is live and the cache answers only when the
//      network does not. This is the whole difference between an offline door
//      and a trap.
//   3. NOTHING SKIPS WAITING. A new worker takes over on the next full load,
//      never under a running page — swapping an asset set beneath a mounted
//      app is how a half-old, half-new bundle happens. It also makes deleting
//      the old cache on activate safe, because no client is still using it.
//
// HASHED ASSETS ARE CACHE-FIRST because Vite names them by content: the URL IS
// the version, so a hit can never be stale. Everything else in scope is
// network-first with the cache behind it.
//
// THE FONTS ARE DELIBERATELY NOT CACHED. They are cross-origin and would store
// as opaque responses of unknown size and unknowable success. X50 already made
// them non-blocking with a real fallback declared on every face, so an offline
// realm renders in Georgia — which is the designed behaviour, not a
// degradation this worker introduces.

const VERSION = new URL(self.location.href).searchParams.get('v') || 'unstamped'
const CACHE = `questos-shell-${VERSION}`
// The scope's own document, resolved once. Relative strings are NOT used
// anywhere below: a bare './' resolves against the worker's scope in a browser
// and throws in every other runtime, so a guard that drives this file could
// not exercise the same code a knight runs. One absolute URL, both places.
const SHELL = new URL('./', self.location.href).href

// REFUSED BY NAME. Every realm read and write in this repo is under `/api/`
// (the twelve dev middlewares and the hosted functions alike), so one prefix
// covers the flows the 08-25 decision was about. A 404 from a static demo is
// refused twice over — by this list and by the `ok` check — because a cached
// "no" is worse than no cache at all.
const NEVER_CACHE = ['/api/']

function mayCache(url) {
  if (url.origin !== self.location.origin) return false
  for (const fragment of NEVER_CACHE) if (url.pathname.includes(fragment)) return false
  return true
}

// Vite writes `assets/name-<8+ hex>.js`. The hash IS the version, so these are
// safe to answer from the cache without asking the network first.
const isHashed = (url) => /\/assets\/[^/]+-[A-Za-z0-9_-]{8,}\.[a-z0-9]+$/.test(url.pathname)

// The same-origin hashed files an index.html names with src= or href=: the
// entry script, the modulepreload chunks and the stylesheet. Pure, so the test
// that runs this file can read what it would keep.
function shellAssets(html) {
  const found = new Set()
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    let url
    try { url = new URL(m[1], SHELL) } catch (e) { continue }
    if (url.origin === self.location.origin && isHashed(url)) found.add(url.href)
  }
  return [...found]
}

// Every hashed file an entry script names as a string (the dynamic imports).
function namedChunks(code) {
  const found = new Set()
  for (const m of code.matchAll(/assets\/[A-Za-z0-9_.-]+\.(?:js|css)/g)) {
    const url = new URL(m[0], SHELL)
    if (isHashed(url)) found.add(url.href)
  }
  return [...found]
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(async (cache) => {
        const shell = new Request(SHELL, { cache: 'reload' })
        const response = await fetch(shell)
        if (!response.ok) return
        await cache.put(shell, response.clone())
        // THE FIRST VISIT IS COVERED TOO (the shell keeper's first-visit miss,
        // 2026-12-10). A page opened before this worker controlled it fetched
        // its own entry script and stylesheet unseen, so a knight who visited
        // once and went offline held an index.html that named files nobody
        // kept. The worker reads the document it has just kept and keeps the
        // files that document names: the build's own entry chunks, the
        // modulepreload chunks and the stylesheet, no more.
        const urls = shellAssets(await response.text())
        const lazy = new Set()
        await Promise.all(urls.map(async (u) => {
          try {
            const req = new Request(u)
            const file = await fetch(req)
            if (!file.ok) return
            await cache.put(req, file.clone())
            // The entry script names every lazy chunk the build made (the
            // layouts a first screen draws are among them), and a page opened
            // before this worker controlled it fetched none of those under
            // its eye. One more pass keeps them too.
            if (/\.js$/.test(new URL(u).pathname)) for (const n of namedChunks(await file.text())) lazy.add(n)
          } catch (e) { /* a file that will not come is fetched, and kept, when the page asks */ }
        }))
        await Promise.all([...lazy].filter((n) => !urls.includes(n)).map((n) => cache.add(new Request(n)).catch(() => {})))
      })
      .catch(() => {})
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(
        names.filter((n) => n.startsWith('questos-shell-') && n !== CACHE).map((n) => caches.delete(n))
      )
      await self.clients.claim()
    })()
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (!mayCache(url)) return

  if (isHashed(url)) {
    event.respondWith(
      caches.match(request).then((hit) => hit || fetchAndKeep(request))
    )
    return
  }

  // NETWORK FIRST — see (2) above. The cache is the answer to a failed fetch
  // and never the answer to a working one.
  event.respondWith(
    fetchAndKeep(request).catch(async () => {
      const hit = await caches.match(request)
      if (hit) return hit
      // A navigation that was never cached under its own URL still opens the
      // realm: every route in this app is the same document, so the scope's
      // index is the honest fallback rather than a failure.
      if (request.mode === 'navigate') {
        const shell = await caches.match(SHELL)
        if (shell) return shell
      }
      throw new Error('offline and not cached')
    })
  )
})

async function fetchAndKeep(request) {
  const response = await fetch(request)
  // `ok` alone: a redirect is followed by fetch, an opaque response cannot be
  // read, and an error page is not a shell.
  if (response.ok && response.type === 'basic') {
    const copy = response.clone()
    caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {})
  }
  return response
}

// THE WAY OUT, and it is not optional insurance. A service worker that cannot
// be removed is the one failure a knight cannot recover from without clearing
// site data, so `?nosw` unregisters this worker and empties its caches —
// `src/offline.js` holds the other half.
self.addEventListener('message', (event) => {
  if (event.data === 'questos:unregister') {
    event.waitUntil(
      (async () => {
        const names = await caches.keys()
        await Promise.all(names.filter((n) => n.startsWith('questos-shell-')).map((n) => caches.delete(n)))
        await self.registration.unregister()
      })()
    )
  }
})

// ---------------------------------------------------------------------------
// THE BELLS THAT RING WITH THE TAB SHUT — B50 ruling D, ruled 2026-09-18.
//
// This is the only code in the realm that runs when nobody is looking at it,
// and it is deliberately the dumbest code in the realm: a push arrives
// carrying ONE word — which bell — and the worker draws the sentence from its
// own table. The words are NOT in the payload, and that is the covenant's
// flow 10 rather than a size optimisation: what crosses Apple's or Google's
// wire is the bell's name, so the least that can be said is the most that may
// be said.
//
// THE WORDS ARE A SECOND COPY AND THE DUPLICATE IS NAMED. `PUSH_LINES` in
// `src/push.js` is the source; this table cannot import it, because a service
// worker is its own module graph and Vite does not bundle `public/`. So
// `tests/push.test.js` reads BOTH and fails if they disagree — the six-copies
// defect answered by the only means available here, which is a guard rather
// than a shared module.
//
// A RING OPENS THE DOOR THE BELL IS FOR. `notificationclick` focuses an open
// realm if there is one and opens the bell's own surface if there is not — the
// same `?open=` addresses `src/BellsView.jsx` hands a Shortcut, so the two
// roads arrive at the same place.
// ---------------------------------------------------------------------------

const BELL_LINES = {
  morning: { title: 'The morning page', body: 'Write down your first thoughts of the day.', open: 'morning' },
  reckoning: { title: 'The Evening Reflection', body: 'Write your evening reflection.', open: 'reckoning' },
  sunday: { title: 'The Sunday Rite', body: 'Weigh the week that was and read the one ahead.', open: 'sunday' },
}

self.addEventListener('push', (event) => {
  event.waitUntil((async () => {
    let bell = null
    try {
      // A push with no data at all is possible (a service can send a bare
      // wake-up), and an unreadable body is possible too. Neither is a crash:
      // an unknown bell shows nothing rather than a notification saying
      // "undefined", which is worse than silence.
      const data = event.data ? event.data.json() : null
      bell = data && typeof data === 'object' ? data.bell : null
    } catch {
      bell = null
    }
    const line = BELL_LINES[bell]
    if (!line) return

    await self.registration.showNotification(line.title, {
      body: line.body,
      // The realm's own mark, already in public/icons for the manifest.
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      // ONE BELL AT A TIME. A tag replaces an unread notification of the same
      // kind rather than stacking, so a knight who was away for three days
      // comes back to one morning bell and not three.
      tag: `questos-bell-${bell}`,
      renotify: false,
      data: { open: line.open },
    })
  })())
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const open = event.notification?.data?.open
  const target = new URL(open ? `./?open=${encodeURIComponent(open)}` : './', self.location.href).href
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    for (const client of windows) {
      // An open realm is FOCUSED rather than replaced. Navigating a tab the
      // knight already had open would throw away whatever they were in the
      // middle of, which is the opposite of what a bell is for.
      if (client.url.startsWith(new URL('./', self.location.href).href)) {
        await client.focus()
        if (open && 'navigate' in client) await client.navigate(target).catch(() => {})
        return
      }
    }
    await self.clients.openWindow(target)
  })())
})
