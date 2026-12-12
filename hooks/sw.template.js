// Service worker de Circuits : écrit par hooks/pwa.py à chaque build.
// Ne pas modifier sw.js à la main : modifier hooks/sw.template.js.
//
// VERSION est une empreinte du contenu de tout le site : la moindre page,
// image ou script modifié change sw.js, donc le navigateur installe le
// nouveau service worker, qui remet tout le site en cache (sans passer par
// le cache HTTP) puis efface les anciennes versions.
//
// Stratégie :
//   - pages, scripts, styles, JSON : le réseau d'abord (toujours la dernière
//     version quand on est en ligne), le cache si on est hors ligne ou si le
//     réseau traîne plus de 4 s ;
//   - images, polices, icônes : le cache d'abord (elles sont remises à neuf à
//     chaque nouvelle version, même si une pose de mascotte garde son nom) ;
//   - MathJax et les polices Google (autres sites) : servis depuis le cache
//     s'ils y sont, et rafraîchis en arrière-plan.

const VERSION = "__VERSION__";
const PREFIXE = "circuits-";            // lstux.github.io héberge aussi Slovingo :
const CACHE = PREFIXE + VERSION;        // on ne touche qu'à nos propres caches.
const CACHE_EXTERNE = PREFIXE + "externe";
const FICHIERS = __FICHIERS__;
const DELAI_RESEAU = 4000;

const BASE = new URL("./", self.location).href;
const PAGE_HORS_LIGNE = new URL("404.html", BASE).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(
        FICHIERS.map((f) => {
          const url = new URL(f, BASE).href;
          return fetch(new Request(url, { cache: "reload" }))
            .then((rep) => (rep.ok ? cache.put(url, rep) : null))
            .catch(() => console.warn("[Circuits] pas mis en cache :", url));
        })
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cles) =>
        Promise.all(
          cles
            .filter((c) => c.startsWith(PREFIXE) && c !== CACHE && c !== CACHE_EXTERNE)
            .map((c) => caches.delete(c))
        )
      )
      .then(() => self.clients.claim())
  );
});

function cleCache(req) {
  // ".../fiche/index.html" et ".../fiche/" sont la même page.
  const url = new URL(req.url);
  url.hash = "";
  url.search = "";
  if (url.pathname.endsWith("/index.html")) url.pathname = url.pathname.slice(0, -10);
  return url.href;
}

function reseauDabord(req, event) {
  const cle = cleCache(req);
  const reseau = fetch(req).then((rep) => {
    if (rep && rep.ok && rep.type === "basic") {
      const copie = rep.clone();
      event.waitUntil(caches.open(CACHE).then((c) => c.put(cle, copie)));
    }
    return rep;
  });
  const depuisCache = () =>
    caches.open(CACHE).then((c) => c.match(cle)).then((rep) => {
      if (rep) return rep;
      if (req.mode === "navigate") return caches.match(PAGE_HORS_LIGNE);
      return undefined;
    });
  return new Promise((resoudre) => {
    let fini = false;
    const minuteur = setTimeout(() => {
      depuisCache().then((rep) => {
        if (rep && !fini) { fini = true; resoudre(rep); }
      });
    }, DELAI_RESEAU);
    reseau
      .then((rep) => { if (!fini) { fini = true; clearTimeout(minuteur); resoudre(rep); } })
      .catch(() => {
        clearTimeout(minuteur);
        depuisCache().then((rep) => {
          if (!fini) { fini = true; resoudre(rep || Response.error()); }
        });
      });
  });
}

function cacheDabord(req, event, nomCache, cle) {
  return caches.open(nomCache).then((cache) =>
    cache.match(cle).then((enCache) => {
      const reseau = fetch(req)
        .then((rep) => {
          if (rep && (rep.ok || rep.type === "opaque")) {
            const copie = rep.clone();
            event.waitUntil(cache.put(cle, copie));
          }
          return rep;
        })
        .catch(() => enCache || Response.error());
      if (enCache) {
        // Externe : on rafraîchit en arrière-plan. Interne : la version en
        // cache est celle du build courant, inutile de la retélécharger.
        if (nomCache === CACHE_EXTERNE) event.waitUntil(reseau.catch(() => {}));
        return enCache;
      }
      return reseau;
    })
  );
}

const EXTERNES = ["https://cdn.jsdelivr.net/", "https://fonts.googleapis.com/", "https://fonts.gstatic.com/"];

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  if (EXTERNES.some((e) => req.url.startsWith(e))) {
    event.respondWith(cacheDabord(req, event, CACHE_EXTERNE, req.url));
    return;
  }
  if (!req.url.startsWith(BASE)) return;   // hors du site : on ne s'en mêle pas

  const chemin = new URL(req.url).pathname;
  const vivant = req.mode === "navigate" || /(\/|\.html|\.js|\.css|\.json|\.webmanifest)$/.test(chemin);
  event.respondWith(vivant ? reseauDabord(req, event) : cacheDabord(req, event, CACHE, cleCache(req)));
});
