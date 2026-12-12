/**
 * duo.js : le choix du duo de personnages (« Avec qui tu apprends ? »).
 *
 * Trois jeux, repris des cours Slovingo d'Eric :
 *   kids    : le renard et la hase enfants (Slovingo-sk-fr-kids). C'est le jeu par défaut,
 *             celui des images de docs/assets/mascottes/.
 *   friends : Gab et Andrea, ados (Slovingo-sk-fr-friends). Images dans mascottes/friends/,
 *             toutes les poses du duo kids (complet: true).
 *   sk-fr   : Gab et Andrea, adultes (Slovingo-sk-fr). Images dans mascottes/sk-fr/. Pas encore
 *             proposé dans le site (complet: false) tant que ses images ne sont pas toutes faites.
 *
 * Le choix est gardé dans le navigateur (localStorage, clé circuits.duo). Un petit script
 * dans overrides/main.html pose <html data-duo="..."> avant l'affichage, pour éviter
 * que les images d'enfants clignotent avant d'être remplacées.
 *
 * Ce que fait ce fichier sur chaque page :
 *   - remplace les images des mascottes par celles du jeu choisi. Si la pose n'existe pas
 *     encore dans ce jeu, on prend la pose la plus proche du même jeu (FAMILLE), pour ne
 *     jamais mélanger un renard enfant et un renard ado sur la même page ;
 *   - renomme « Le renard » et « La hase » en tête des bulles (Gab et Andrea) ;
 *   - dans une bulle qui a des répliques par jeu, n'affiche que celle du jeu choisi :
 *         **Le renard** : réplique des enfants
 *         { .v-kids }
 *
 *         **Le renard** : réplique des ados
 *         { .v-friends }
 *     Sans réplique pour le jeu choisi, c'est celle de kids qui reste. Une ligne sans
 *     classe v-... est commune aux trois jeux. Marche aussi pour tout bloc .v-... hors bulle ;
 *   - remplit les blocs <div class="choix-duo"></div> (accueil, Réglages) avec les trois cartes.
 *
 * Exposé pour les autres scripts (bac à sable, gags…) : window.CircuitsDuo
 *   .jeu()            "kids" | "friends" | "sk-fr"
 *   .nom("renard")    "Le renard" ou "Gab" (idem "hase")
 *   .image("renard-oups")  URL de la meilleure image pour ce jeu
 *   .choisir("friends")    change de jeu (et met la page à jour)
 *   et l'évènement "circuits:duo" sur document quand le jeu change.
 */
(function () {
  "use strict";

  const CLE = "circuits.duo";

  const JEUX = {
    kids: {
      titre: "Les petits",
      age: "dès 8 ans",
      renard: "Le renard",
      hase: "La hase",
      dossier: "",
      texte: "Le renard et la hase, deux copains qui débutent, curieux de tout.",
    },
    friends: {
      titre: "Les ados",
      age: "dès 12 ans",
      renard: "Gab",
      hase: "Andrea",
      dossier: "friends/",
      complet: true,
      texte: "Gab, bavard et ironique, et Andrea, pragmatique, qui trouve que les renards parlent trop.",
    },
    "sk-fr": {
      titre: "Les grands",
      age: "ados et adultes",
      renard: "Gab",
      hase: "Andrea",
      dossier: "sk-fr/",
      complet: false,
      texte: "Gab, qui découvre en même temps que ses neveux, et Andrea, qui croit tout savoir.",
    },
  };

  /* Les poses qui existent dans un jeu incomplet (un jeu complet a toutes celles de kids).
     À compléter quand de nouvelles images arrivent dans mascottes/sk-fr/. */
  const POSES = {
    "sk-fr": ["renard-content", "renard-bravo", "renard-reflechit", "renard-console",
              "hase-content", "hase-bravo", "hase-reflechit", "hase-console", "duo"],
  };

  /* Scènes du duo remplacées par le duo du jeu tant qu'il n'a pas les siennes. */
  const SCENES = ["duo", "duo-atelier", "duo-rate", "duo-tope", "duo-blink"];

  /* Pose absente : on se replie sur la plus proche, dans le même jeu. */
  const FAMILLE = {
    content: "content", reflechit: "reflechit", bravo: "bravo", console: "console",
    salut: "content", materiel: "content", lunettes: "content", plaque: "content",
    carte: "content", ordi: "content", pile: "content", chrono: "content",
    multimetre: "content", led: "content",
    perplexe: "reflechit", loupe: "reflechit", carnet: "reflechit",
    eureka: "bravo", fier: "bravo", fiere: "bravo",
    oups: "console", etonne: "console", etonnee: "console",
  };

  /* Seuls les jeux qui ont toutes leurs images sont proposés (kids, et complet: true). */
  function propose(j) { return j === "kids" || !!(JEUX[j] && JEUX[j].complet); }

  function lireJeu() {
    try {
      const j = localStorage.getItem(CLE);
      if (j && propose(j)) return j;
    } catch (e) { /* stockage indisponible */ }
    return "kids";
  }

  let jeu = lireJeu();

  /* Le dossier des mascottes, déduit du logo ou du premier script (marche à toute profondeur). */
  function baseMascottes() {
    const s = document.querySelector('script[src*="assets/js/duo.js"]');
    if (s) return s.src.replace(/js\/duo\.js.*$/, "mascottes/");
    return new URL("assets/mascottes/", document.baseURI).href;
  }

  /** Le nom de pose ("renard-oups", "duo-atelier") → le fichier à afficher pour le jeu. */
  function poseJeu(pose, j) {
    if (j === "kids") return pose;
    if (JEUX[j].complet) return JEUX[j].dossier + pose;
    const dispo = POSES[j] || [];
    if (dispo.includes(pose)) return JEUX[j].dossier + pose;
    if (SCENES.includes(pose)) return dispo.includes("duo") ? JEUX[j].dossier + "duo" : pose;
    const m = pose.match(/^(renard|hase)-(.+)$/);
    if (m && FAMILLE[m[2]]) {
      const proche = m[1] + "-" + FAMILLE[m[2]];
      if (dispo.includes(proche)) return JEUX[j].dossier + proche;
    }
    /* Les gags illustrés (gag-…, renard-suie, duo-pop…) n'ont pas d'équivalent proche :
       on garde l'image des petits en attendant celle du jeu (pages de prompts ados et grands). */
    return pose;
  }

  /* Une image de mascotte : on retient son nom de pose d'origine (data-pose) la première fois. */
  const RE_POSE = /assets\/mascottes\/(?:(?:friends|sk-fr)\/)?([a-z0-9-]+)\.webp(?:[?#].*)?$/;
  function majImage(img) {
    let pose = img.dataset.pose;
    if (!pose) {
      const m = (img.getAttribute("src") || "").match(RE_POSE);
      if (!m) return;
      pose = img.dataset.pose = m[1];
      img.dataset.srcKids = img.getAttribute("src");
    }
    const fichier = poseJeu(pose, jeu);
    const src = img.dataset.srcKids.replace(/(?:(?:friends|sk-fr)\/)?[a-z0-9-]+\.webp/, fichier + ".webp");
    if (img.getAttribute("src") !== src) img.setAttribute("src", src);
  }

  function majNoms(racine) {
    const j = JEUX[jeu];
    racine.querySelectorAll(".bulle strong").forEach(function (b) {
      if (!b.dataset.qui) {
        const t = b.textContent.trim();
        if (t === "Le renard") b.dataset.qui = "renard";
        else if (t === "La hase") b.dataset.qui = "hase";
        else return;
      }
      b.textContent = j[b.dataset.qui];
    });
  }

  /* Répliques par jeu : dans chaque parent, on montre celle du jeu, sinon celle de kids. */
  function majRepliques(racine) {
    const parents = new Set();
    racine.querySelectorAll(".v-kids, .v-friends, .v-sk-fr").forEach(function (el) {
      parents.add(el.parentElement);
    });
    parents.forEach(function (p) {
      const variantes = Array.from(p.children).filter(function (el) {
        return /\bv-(kids|friends|sk-fr)\b/.test(el.className);
      });
      const aSaVersion = variantes.some(function (el) { return el.classList.contains("v-" + jeu); });
      const montrer = aSaVersion ? "v-" + jeu : "v-kids";
      variantes.forEach(function (el) { el.hidden = !el.classList.contains(montrer); });
    });
  }

  function remplirChoix() {
    const base = baseMascottes();
    document.querySelectorAll(".choix-duo").forEach(function (boite) {
      if (!boite.dataset.pret) {
        boite.dataset.pret = "1";
        boite.setAttribute("role", "radiogroup");
        boite.setAttribute("aria-label", "Avec qui tu apprends ?");
        Object.keys(JEUX).filter(propose).forEach(function (cle) {
          const j = JEUX[cle];
          const b = document.createElement("button");
          b.type = "button";
          b.className = "choix-duo-carte";
          b.dataset.jeu = cle;
          b.setAttribute("role", "radio");
          const img = document.createElement("img");
          img.src = base + j.dossier + "duo.webp";
          img.alt = "";
          img.loading = "lazy";
          const titre = document.createElement("strong");
          titre.textContent = j.titre;
          const age = document.createElement("span");
          age.className = "choix-duo-age";
          age.textContent = j.age;
          const txt = document.createElement("span");
          txt.className = "choix-duo-texte";
          txt.textContent = j.texte;
          b.append(img, titre, age, txt);
          b.addEventListener("click", function () { choisir(cle); });
          boite.appendChild(b);
        });
      }
      boite.querySelectorAll(".choix-duo-carte").forEach(function (b) {
        const actif = b.dataset.jeu === jeu;
        b.classList.toggle("actif", actif);
        b.setAttribute("aria-checked", actif ? "true" : "false");
      });
    });
  }

  function appliquer() {
    document.documentElement.dataset.duo = jeu;
    document.querySelectorAll('img[src*="assets/mascottes/"]').forEach(majImage);
    majNoms(document);
    majRepliques(document);
    remplirChoix();
    document.documentElement.dataset.duoPret = "1";
  }

  function choisir(cle) {
    if (!propose(cle)) return;
    jeu = cle;
    try { localStorage.setItem(CLE, cle); } catch (e) { /* tant pis */ }
    appliquer();
    document.dispatchEvent(new CustomEvent("circuits:duo", { detail: { jeu: cle } }));
  }

  window.CircuitsDuo = {
    jeu: function () { return jeu; },
    nom: function (qui) { return (JEUX[jeu] || JEUX.kids)[qui] || qui; },
    image: function (pose) { return baseMascottes() + poseJeu(pose, jeu) + ".webp"; },
    choisir: choisir,
    jeux: JEUX,
  };

  /* Les images ajoutées plus tard (parcours.js, bac à sable…) suivent aussi le jeu choisi. */
  function surveiller() {
    appliquer();
    new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        m.addedNodes.forEach(function (n) {
          if (n.nodeType !== 1) return;
          const imgs = n.tagName === "IMG" ? [n] : n.querySelectorAll('img[src*="assets/mascottes/"]');
          imgs.forEach(function (img) { if (img.getAttribute("src")) majImage(img); });
          if (n.querySelector && n.querySelector(".bulle strong, .v-kids, .choix-duo")) {
            majNoms(n); majRepliques(n); remplirChoix();
          }
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", surveiller);
  else surveiller();
})();
