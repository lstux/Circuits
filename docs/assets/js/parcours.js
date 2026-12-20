/*
 * Parcours interactifs de Circuits.
 *
 * Une fiche devient une suite d'étapes qu'on découvre une à une. Certaines
 * étapes contiennent un défi (dans un simulateur) ou une question : il faut
 * les réussir pour débloquer la suite. La progression est gardée dans le
 * navigateur (localStorage), rien n'est envoyé nulle part.
 *
 * Dans une page Markdown :
 *
 *   <div class="parcours" data-fiche="1.1" data-module="1" markdown>
 *
 *   <div class="etape" data-titre="On se lance" markdown>
 *   … texte, bulles, simulateur …
 *   </div>
 *
 *   <div class="etape" data-titre="Le défi" data-defi="circuit-ferme" markdown>
 *   <div class="sim" data-sim="circuit"></div>
 *   <div class="reaction" data-quand="…" markdown> (apparaît quand … arrive) </div>
 *   <div class="reussite" markdown> (apparaît quand le défi est réussi) </div>
 *   </div>
 *
 *   <div class="etape" data-niveau="2" …>  (seulement au niveau 2 et plus)
 *
 *   <div class="etape fin" …>               (dernière étape : fiche réussie)
 *   </div>
 *
 * Une question à choix :
 *
 *   <div class="quiz" markdown>
 *   **La question ?**
 *
 *   - [ ] Mauvaise réponse :: pourquoi ce n'est pas ça
 *   - [x] Bonne réponse :: pourquoi c'est ça
 *   </div>
 *
 * On ne répond qu'une fois : bonne ou mauvaise réponse, l'explication s'affiche
 * (avec la bonne réponse si on s'est trompé) et on peut continuer.
 * Avec class="quiz hypothese", il n'y a pas de bonne réponse : c'est une
 * prédiction, on vérifie ensuite par l'expérience.
 *
 * Sans JavaScript, la fiche reste lisible d'un bout à l'autre.
 */
(function () {
  "use strict";

  /* ---------- Les défis : que doit-il se passer dans le simulateur ? ----------
   * Chaque défi reçoit l'état du simulateur (d) et une petite mémoire (m),
   * propre à l'étape, pour les défis en plusieurs temps.
   */
  const DEFIS = {
    /* 1.1 · le circuit à fermer */
    "circuit-ferme": (d) => d.sim === "circuit" && d.ferme,
    "circuit-pince-coupee": (d, m) => {
      if (d.sim !== "circuit") return false;
      if (d.ferme) m.aEteFerme = true;
      return !!m.aEteFerme && d.inter && !d.pince;
    },
    "circuit-electrons": (d) => d.sim === "circuit" && d.ferme && d.electrons,

    /* 1.2 · tension et courant */
    "eau-1v5": (d) => d.sim === "eau" && d.u === 1.5 && !d.ouvert,
    "eau-comparer": (d, m) => {
      if (d.sim !== "eau" || d.ouvert || d.tropFort || !d.u) return false;
      m.vus = m.vus || {};
      m.vus[d.u] = true;
      return [1.5, 3, 4.5].every((u) => m.vus[u]);
    },
    "eau-9v": (d) => d.sim === "eau" && d.tropFort,
    "eau-ouvert": (d) => d.sim === "eau" && d.ouvert && d.u > 0 && !d.tropFort,

    /* 1.3 · le multimètre */
    "mm-allume": (d) => d.sim === "multimetre" && d.mode === "v",
    "mm-pile-neuve": (d) => d.sim === "multimetre" && d.mode === "v" && d.objet === "aa-neuve" && !d.inverse,
    "mm-neuve-et-usee": (d, m) => {
      if (d.sim !== "multimetre" || d.mode !== "v" || d.inverse) return false;
      m[d.objet] = true;
      return !!(m["aa-neuve"] && m["aa-usee"]);
    },
    "mm-pile-usee": (d) => d.sim === "multimetre" && d.mode === "v" && d.objet === "aa-usee" && !d.inverse,
    "mm-inverse": (d) => d.sim === "multimetre" && d.mode === "v" && d.type === "pile" && d.inverse,
    "mm-ampere-pile": (d) => d.sim === "multimetre" && d.mode === "a" && d.type === "pile",
    "mm-fil-coupe": (d) => d.sim === "multimetre" && d.mode === "cont" && d.objet === "fil-coupe",
    "mm-fil-bon": (d) => d.sim === "multimetre" && d.mode === "cont" && d.objet === "fil-bon",

    /* 1.4 · conducteurs et isolants */
    "testeur-conducteur": (d) => d.sim === "testeur" && d.conduit >= 1,
    "testeur-isolant": (d) => d.sim === "testeur" && d.conduit === 0,
    "testeur-crayon": (d) => d.sim === "testeur" && d.objet === "crayon",
    "testeur-six": (d) => d.sim === "testeur" && d.testes.length >= 6,
    "testeur-tous": (d) => d.sim === "testeur" && d.testes.length >= 10,

    /* Module 2 */
    "cc-trouve": (d) => d.sim === "code-couleur" && /Bravo/.test(d.message),
    "ohm-10ma": (d) => d.sim === "ohm" && d.u > 0 && Math.abs(d.u / d.r - 0.01) <= 0.001,
    "led-coupe": (d) => d.sim === "led-resistance" && /Stop/.test(d.message),
    "led-sans-r": (d) => d.sim === "led-resistance" && d.r === 0,
    "led-protegee-9v": (d) => d.sim === "led-resistance" && d.u === 9 && /protégée/.test(d.message),
    "sp-500": (d) => d.sim === "serie-parallele" && Math.abs((d.mode === "serie" ? d.r1 + d.r2 : (d.r1 * d.r2) / (d.r1 + d.r2)) - 500) < 1,
    "sp-320": (d) => d.sim === "serie-parallele" && d.mode === "serie" && d.r1 + d.r2 === 320,
    "pot-max": (d) => d.sim === "potentiometre" && d.mode === "var" && d.pos >= 95,
    "pot-1v5": (d) => d.sim === "potentiometre" && d.mode === "div" && Math.abs((4.5 * d.pos) / 100 - 1.5) <= 0.1,

    /* Module 3 */
    "diode-bloque": (d) => d.sim === "diode" && /bloquant/.test(d.message),
    "diode-aller-retour": (d, m) => {
      if (d.sim !== "diode") return false;
      if (/bloquant/.test(d.message)) m.bloque = true;
      return !!m.bloque && /passant/.test(d.message);
    },
    "seuil-eteinte": (d) => d.sim === "seuil" && /ne pousse pas assez/.test(d.message),
    "seuil-bleue-juste": (d) => d.sim === "seuil" && d.led === "bleue" && d.u === 3,
    "calc-verte-5v": (d) => d.sim === "calcul-led" && d.led === "verte" && d.u === 5 && Math.abs(d.i - 0.01) < 1e-6,
    "detr-vert": (d) => d.sim === "detrompeur" && /retournée/.test(d.message),
    "rgb-jaune": (d) => d.sim === "rgb" && d.r >= 80 && d.g >= 80 && d.b <= 20,
    "rgb-blanc": (d) => d.sim === "rgb" && d.r >= 80 && d.g >= 80 && d.b >= 80,

    /* Module 4 */
    "res-sans-pile": (d) => d.sim === "reservoir" && /Pas de pile, et pourtant/.test(d.message),
    "res-sous-seuil": (d) => d.sim === "reservoir" && /sous le seuil/.test(d.message),
    "res-sans-condo": (d) => d.sim === "reservoir" && /Sans condensateur, la LED s'éteint/.test(d.message),
    "courbe-decharge": (d) => d.sim === "courbe" && d.mode === "led" && d.v > 3,
    "rc-egalite": (d) => d.sim === "constante-rc" && d.court && d.ra !== d.rb && Math.abs(d.ra * d.ca - d.rb * d.cb) < 1e-6,
    "cligno-rapide": (d) => d.sim === "clignotant" && /très souvent/.test(d.message),
    "cligno-lent": (d) => d.sim === "clignotant" && /patience/.test(d.message),

    /* Module 5 */
    "tr-allume": (d) => d.sim === "transistor" && d.on && d.par === "r",
    "tr-doigt": (d) => d.sim === "transistor" && d.on && d.par === "doigt",
    "tr-fil": (d) => d.sim === "transistor" && /Stop/.test(d.message),
    "gain-entrouvert": (d) => d.sim === "gain" && /entrouvert/.test(d.message),
    "gain-limite": (d) => d.sim === "gain" && d.beta === 200 && d.rb === 100000 && /saturé/.test(d.message),
    "veil-nuit": (d) => d.sim === "veilleuse" && /Il fait sombre/.test(d.message),
    "veil-seuil": (d) => d.sim === "veilleuse" && /au seuil/.test(d.message),
    "mv-asym": (d) => d.sim === "multivibrateur" && d.c1 !== d.c2,
    "mv-2x": (d) => d.sim === "multivibrateur" && d.c1 === d.c2 && d.r * d.c1 <= 0.5 * 47000 * 22e-6 * 1.01,

    /* Module 6 */
    "niv-pico-1": (d) => d.sim === "niveaux" && d.carte === "pico" && /lit un 1/.test(d.message),
    "niv-floue": (d) => d.sim === "niveaux" && /zone floue/.test(d.message),
    "niv-stop": (d) => d.sim === "niveaux" && /Stop/.test(d.message),
    "gpio-high": (d) => d.sim === "gpio" && d.montage === "gnd" && d.high,
    "gpio-vcc-low": (d) => d.sim === "gpio" && d.montage === "vcc" && !d.high,
    "lim-stop": (d) => d.sim === "limite-broche" && /Stop/.test(d.message),
    "lim-pico-parfait": (d) => d.sim === "limite-broche" && d.carte === "pico" && /parfait/.test(d.message),
    "blink-pas-a-pas": (d) => d.sim === "blink" && !d.joue && d.high,
    "blink-250": (d) => d.sim === "blink" && d.ms === 250 && d.joue,
  };

  /* Les défis déclarés par d'autres fichiers (logique.js : window.CircuitsDefis) */
  Object.assign(DEFIS, window.CircuitsDefis || {});

  const NIVEAUX = [
    { n: 1, icone: "🌱", nom: "Je découvre", age: "dès 8 ans" },
    { n: 2, icone: "💡", nom: "Je comprends", age: "dès 10 ans" },
    { n: 3, icone: "🚀", nom: "Plus loin", age: "ados et adultes" },
  ];

  /* ---------- La progression, gardée dans le navigateur ---------- */

  const CLE = "circuits.progression.v1";
  function lire() {
    try {
      const p = JSON.parse(localStorage.getItem(CLE));
      if (p && typeof p === "object") return Object.assign({ fiches: {}, badges: {} }, p);
    } catch (e) { /* stockage indisponible ou abîmé */ }
    return { fiches: {}, badges: {} };
  }
  function ecrire(p) {
    try { localStorage.setItem(CLE, JSON.stringify(p)); } catch (e) { /* tant pis */ }
  }
  function chemin(url) {
    try {
      return new URL(url, location.href).pathname.replace(/index\.html$/, "").replace(/\/?$/, "/");
    } catch (e) { return ""; }
  }

  /* ---------- Les défis reçoivent les évènements des simulateurs ---------- */

  document.addEventListener("sim:etat", (ev) => {
    const etape = ev.target.closest && ev.target.closest(".etape");
    if (!etape) return;
    if (etape.parcoursRecevoir) etape.parcoursRecevoir(ev.detail);
    else (etape.enAttente = etape.enAttente || []).push(ev.detail); // parcours pas encore prêt
  });

  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  /* ---------- Les questions à choix ---------- */

  /*
   * Une seule réponse par question : bonne ou mauvaise, on explique pourquoi
   * et on enchaîne. On montre aussi la bonne réponse et son explication.
   */
  /* « Oui : c'est ça » → « C'est ça » (on écrit déjà « Bonne réponse ! ») */
  function sansOui(t) {
    const r = t.replace(/^(oui|exactement|bravo|bien vu|bien joué)\s*(!|:|\.|,)?\s*/i, "");
    return r.charAt(0).toUpperCase() + r.slice(1);
  }

  function preparerQuiz(q, quandRepondu) {
    const ul = q.querySelector("ul");
    if (!ul) return;
    const hypothese = q.classList.contains("hypothese");
    const liste = el("div", "quiz-choix");
    const retour = el("div", "quiz-retour");
    retour.setAttribute("aria-live", "polite");
    const options = [];

    Array.from(ul.children).forEach((li) => {
      const case_ = li.querySelector("input[type=checkbox]");
      const bonne = !!(case_ && case_.checked);
      const ctrl = li.querySelector(".task-list-control") || case_;
      if (ctrl) ctrl.remove();
      const [texte, explication] = li.innerHTML.split("::");
      const b = el("button", "quiz-option", texte.trim());
      b.type = "button";
      options.push({ b, bonne, texte: texte.trim(), explication: (explication || "").trim() });
      liste.appendChild(b);
    });

    options.forEach((o) => o.b.addEventListener("click", () => {
      if (q.classList.contains("repondu")) return;
      q.classList.add("repondu");
      options.forEach((x) => { x.b.disabled = true; });
      if (hypothese) {
        o.b.classList.add("choisi");
        retour.className = "quiz-retour visible hypothese";
        retour.innerHTML = o.explication;
      } else if (o.bonne) {
        o.b.classList.add("bon");
        retour.className = "quiz-retour visible bon";
        retour.innerHTML = `<strong>Bonne réponse !</strong> ${sansOui(o.explication)}`;
      } else {
        o.b.classList.add("faux");
        const juste = options.find((x) => x.bonne);
        if (juste) juste.b.classList.add("bon", "attendu");
        retour.className = "quiz-retour visible faux";
        retour.innerHTML = `<strong>Raté !</strong> ${o.explication}` +
          (juste ? `<span class="quiz-juste">La bonne réponse : <strong>${juste.texte}</strong>. ${sansOui(juste.explication)}</span>` : "");
      }
      quandRepondu(o.bonne || hypothese);
    }));

    ul.replaceWith(liste);
    q.appendChild(retour);
    q.classList.add("pret");
  }

  /* ---------- Un peu de fête à la fin ---------- */

  function confettis(hote) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const zone = el("div", "confettis");
    const motifs = ["⚡", "💡", "⭐", "🔋", "✨"];
    for (let k = 0; k < 26; k++) {
      const s = el("span", "", motifs[k % motifs.length]);
      s.style.left = `${Math.random() * 100}%`;
      s.style.animationDelay = `${Math.random() * 0.6}s`;
      s.style.fontSize = `${0.9 + Math.random() * 0.9}rem`;
      zone.appendChild(s);
    }
    hote.appendChild(zone);
    setTimeout(() => zone.remove(), 3200);
  }

  /* ---------- Un parcours ---------- */

  function demarrerParcours(racine) {
    const fiche = racine.dataset.fiche;
    const module = racine.dataset.module;
    const etapes = Array.from(racine.querySelectorAll(":scope > .etape"));
    if (!fiche || !etapes.length) return;

    let prog = lire();
    const etatFiche = () => {
      prog.fiches[fiche] = prog.fiches[fiche] || { etape: 0, passes: [], fini: false };
      return prog.fiches[fiche];
    };
    const sauver = () => ecrire(prog);

    /* La dernière fiche ouverte : c'est là que « Reprendre » ramène (page d'accueil). */
    prog.derniere = { fiche: fiche, module: module, chemin: chemin(location.href), quand: new Date().toISOString() };
    etatFiche().chemin = chemin(location.href);
    sauver();

    racine.classList.add("parcours-actif");
    racine.style.scrollMarginTop = "4rem";

    /* La barre du haut */
    const barre = el("div", "parcours-barre");
    barre.innerHTML = `
      <div class="parcours-niveaux" role="group" aria-label="Mon niveau">
        <span class="parcours-legende">Mon niveau :</span>
        ${NIVEAUX.map((n) => `<button type="button" data-niveau="${n.n}" title="${n.age}"><span aria-hidden="true">${n.icone}</span> ${n.nom}</button>`).join("")}
      </div>
      <div class="parcours-avance">
        <div class="parcours-jauge" role="progressbar" aria-valuemin="0"><span></span></div>
        <span class="parcours-compteur"></span>
      </div>
      <ol class="parcours-points" aria-label="Les étapes"></ol>
      <label class="parcours-tout"><input type="checkbox"> Voir toute la fiche d'un coup</label>`;
    racine.prepend(barre);

    /* La navigation du bas */
    const nav = el("div", "parcours-nav");
    nav.innerHTML = `
      <button type="button" class="parcours-retour">← Retour</button>
      <span class="parcours-indice" aria-live="polite"></span>
      <button type="button" class="parcours-suivant md-button md-button--primary">Continuer →</button>`;
    racine.appendChild(nav);
    const bRetour = nav.querySelector(".parcours-retour");
    const bSuivant = nav.querySelector(".parcours-suivant");
    const indice = nav.querySelector(".parcours-indice");

    /* Les bonnes réponses de cette visite, affichées à la fin dans .quiz-score */
    const score = { total: 0, repondu: 0, bon: 0 };

    /* Chaque étape : son défi, ses questions, ses réactions */
    etapes.forEach((etape, k) => {
      etape.dataset.index = k;
      const besoins = new Set();
      const defi = etape.dataset.defi;
      if (defi && DEFIS[defi]) besoins.add("defi");
      const quiz = Array.from(etape.querySelectorAll(".quiz"));
      quiz.forEach((q, j) => {
        besoins.add(`quiz${j}`);
        if (!q.classList.contains("hypothese")) score.total++;
        preparerQuiz(q, (juste) => {
          if (!q.classList.contains("hypothese")) { score.repondu++; if (juste) score.bon++; }
          valider(etape, `quiz${j}`);
        });
      });
      etape.besoins = besoins;
      etape.faits = new Set();
      const memoires = {};

      etape.parcoursRecevoir = (detail) => {
        etape.querySelectorAll(".reaction[data-quand]").forEach((r) => {
          const f = DEFIS[r.dataset.quand];
          memoires[r.dataset.quand] = memoires[r.dataset.quand] || {};
          if (f && f(detail, memoires[r.dataset.quand])) r.classList.add("visible");
        });
        if (defi && DEFIS[defi]) {
          memoires.__defi = memoires.__defi || {};
          if (DEFIS[defi](detail, memoires.__defi)) valider(etape, "defi");
        }
      };

      (etape.enAttente || []).forEach(etape.parcoursRecevoir);
      etape.enAttente = null;

      if (defi && DEFIS[defi]) {
        etape.classList.add("a-defi");
        const titre = etape.querySelector(".defi");
        if (titre) titre.classList.add("en-cours");
      }
    });

    function niveau() { return prog.niveau || 1; }
    function visibles() {
      return etapes.filter((e) => (parseInt(e.dataset.niveau, 10) || 1) <= niveau());
    }
    function estDebloquee(etape) {
      if (prog.toutVoir) return true;
      if (etatFiche().passes.includes(Number(etape.dataset.index))) return true;
      for (const b of etape.besoins) if (!etape.faits.has(b)) return false;
      return true;
    }

    function valider(etape, besoin) {
      if (etape.faits.has(besoin)) return;
      etape.faits.add(besoin);
      if (besoin === "defi") {
        etape.classList.add("defi-reussi");
        const r = etape.querySelector(".reussite");
        if (r) r.classList.add("visible");
      }
      if (estDebloquee(etape)) {
        const ef = etatFiche();
        const i = Number(etape.dataset.index);
        if (!ef.passes.includes(i)) ef.passes.push(i);
        sauver();
      }
      majNav();
    }

    function courante() {
      const v = visibles();
      const i = etatFiche().etape;
      return v.find((e) => Number(e.dataset.index) === i) ||
        v.filter((e) => Number(e.dataset.index) < i).pop() || v[0];
    }

    function majNav() {
      const v = visibles();
      const cur = courante();
      const pos = v.indexOf(cur);
      bRetour.hidden = pos <= 0;
      const derniere = pos === v.length - 1;
      bSuivant.hidden = derniere;
      const ok = estDebloquee(cur);
      bSuivant.disabled = !ok;
      bSuivant.classList.toggle("pret", ok && cur.besoins.size > 0);
      if (!ok) {
        indice.textContent = cur.besoins.has("defi") ? "Réussis le défi pour continuer" : "Réponds à la question pour continuer";
      } else {
        indice.textContent = "";
      }
      const jauge = barre.querySelector(".parcours-jauge");
      const pct = v.length > 1 ? Math.round((100 * pos) / (v.length - 1)) : 100;
      jauge.firstElementChild.style.width = `${pct}%`;
      jauge.setAttribute("aria-valuenow", pct);
      jauge.setAttribute("aria-valuemax", 100);
      barre.querySelector(".parcours-compteur").textContent = `Étape ${pos + 1} sur ${v.length}`;
      const points = barre.querySelector(".parcours-points");
      points.innerHTML = "";
      v.forEach((e, j) => {
        const li = el("li");
        const b = el("button", "", `<span>${j + 1}</span>`);
        b.type = "button";
        b.title = e.dataset.titre || `Étape ${j + 1}`;
        b.setAttribute("aria-label", b.title);
        const atteinte = j <= pos || v.slice(0, j).every(estDebloquee);
        if (j < pos) b.className = "fait";
        if (j === pos) b.className = "ici";
        if (e.classList.contains("fin")) b.innerHTML = "<span>★</span>";
        b.disabled = !atteinte;
        b.addEventListener("click", () => aller(e));
        li.appendChild(b);
        points.appendChild(li);
      });
    }

    function afficher(defiler) {
      const tout = !!prog.toutVoir;
      racine.classList.toggle("tout-voir", tout);
      barre.querySelector(".parcours-tout input").checked = tout;
      barre.querySelectorAll("[data-niveau]").forEach((b) => {
        const on = Number(b.dataset.niveau) === niveau();
        b.classList.toggle("actif", on);
        b.setAttribute("aria-pressed", on);
      });
      const v = visibles();
      const cur = courante();
      etapes.forEach((e) => {
        e.hidden = tout ? false : e !== cur;
        e.classList.toggle("hors-niveau", !v.includes(e));
      });
      nav.hidden = tout;
      barre.querySelector(".parcours-avance").hidden = tout;
      barre.querySelector(".parcours-points").hidden = tout;
      if (!tout) {
        const t = cur.querySelector(".etape-titre");
        if (t && defiler) t.focus({ preventScroll: true });
        if (cur.classList.contains("fin")) terminer(cur);
      }
      majNav();
      if (defiler) {
        const haut = racine.getBoundingClientRect().top;
        if (haut < 0 || haut > window.innerHeight * 0.6) racine.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function aller(etape) {
      etatFiche().etape = Number(etape.dataset.index);
      sauver();
      afficher(true);
    }

    function terminer(etapeFin) {
      const ef = etatFiche();
      const premiereFois = !ef.fini;
      ef.fini = true;
      ef.chemin = chemin(location.href);
      if (racine.dataset.badge && module) {
        prog.badges[module] = prog.badges[module] || { nom: racine.dataset.badge, date: new Date().toISOString().slice(0, 10) };
      }
      sauver();
      marquerLiens();
      const cible = etapeFin.querySelector(".quiz-score");
      if (cible) {
        cible.hidden = !score.repondu;
        cible.textContent = `Tu as trouvé ${score.bon} bonne${score.bon > 1 ? "s" : ""} réponse${score.bon > 1 ? "s" : ""} sur ${score.repondu} question${score.repondu > 1 ? "s" : ""}.`;
      }
      if (premiereFois) confettis(etapeFin);
    }

    /* Un titre lisible en haut de chaque étape */
    etapes.forEach((e) => {
      if (!e.dataset.titre) return;
      const niv = parseInt(e.dataset.niveau, 10) || 1;
      const t = el("p", `etape-titre niveau-${niv}`,
        `<span class="etape-pastille">${NIVEAUX[niv - 1].icone} ${NIVEAUX[niv - 1].nom}</span> ${e.dataset.titre}`);
      t.tabIndex = -1;
      e.prepend(t);
    });

    bSuivant.addEventListener("click", () => {
      const v = visibles();
      const cur = courante();
      if (!estDebloquee(cur)) return;
      const ef = etatFiche();
      if (!ef.passes.includes(Number(cur.dataset.index))) ef.passes.push(Number(cur.dataset.index));
      const suiv = v[v.indexOf(cur) + 1];
      if (suiv) aller(suiv);
    });
    bRetour.addEventListener("click", () => {
      const v = visibles();
      const prec = v[v.indexOf(courante()) - 1];
      if (prec) aller(prec);
    });
    barre.querySelectorAll("[data-niveau]").forEach((b) =>
      b.addEventListener("click", () => {
        prog = lire();
        prog.niveau = Number(b.dataset.niveau);
        sauver();
        afficher(false);
      })
    );
    barre.querySelector(".parcours-tout input").addEventListener("change", (ev) => {
      prog = lire();
      prog.toutVoir = ev.target.checked;
      sauver();
      afficher(true);
    });

    afficher(false);
  }

  /* ---------- Les fiches réussies sont cochées dans les menus ---------- */

  function marquerLiens() {
    const prog = lire();
    const faits = new Set(Object.values(prog.fiches).filter((f) => f.fini && f.chemin).map((f) => f.chemin));
    document.querySelectorAll(".md-nav__link[href], .md-typeset a[href]").forEach((a) => {
      if (a.closest(".parcours-barre")) return;
      const h = a.getAttribute("href");
      if (!h || h.startsWith("#") || /^https?:/.test(h)) return;
      a.classList.toggle("parcours-fait", faits.has(chemin(a.href)));
    });
  }

  /* ---------- La progression d'un module (page d'accueil du module) ---------- */

  function demarrerProgressionModule(bloc) {
    const module = bloc.dataset.module;
    const fiches = (bloc.dataset.fiches || "").split(/\s+/).filter(Boolean);
    const badge = bloc.dataset.badge || `Module ${module}`;
    const image = bloc.dataset.image || "";
    function maj() {
      const prog = lire();
      const faites = fiches.filter((f) => prog.fiches[f] && prog.fiches[f].fini).length;
      const gagne = !!prog.badges[module];
      const pct = fiches.length ? Math.round((100 * faites) / fiches.length) : 0;
      bloc.innerHTML = `
        <div class="pm-badge ${gagne ? "gagne" : ""}">
          ${image ? `<img src="${image}" alt="">` : ""}
          <span class="pm-ruban">${gagne ? "Badge gagné !" : "Badge à gagner"}</span>
        </div>
        <div class="pm-texte">
          <strong>${badge}</strong>
          <div class="parcours-jauge"><span style="width:${pct}%"></span></div>
          <span>${faites} sur ${fiches.length} fiches réussies${gagne ? " · bravo !" : ""}</span>
          <button type="button" class="pm-raz">Recommencer le module à zéro</button>
        </div>`;
      bloc.querySelector(".pm-raz").addEventListener("click", () => {
        const p = lire();
        fiches.forEach((f) => delete p.fiches[f]);
        delete p.badges[module];
        ecrire(p);
        maj();
        marquerLiens();
      });
    }
    maj();
  }

  /* Pour la page d'accueil (accueil.js) et les Réglages : lire ou effacer la progression. */
  window.CircuitsProgression = {
    lire: lire,
    effacer: function () {
      const p = lire();
      ecrire({ fiches: {}, badges: {}, niveau: p.niveau, toutVoir: p.toutVoir });
      marquerLiens();
    },
  };

  function demarrer() {
    document.querySelectorAll(".parcours[data-fiche]").forEach(demarrerParcours);
    document.querySelectorAll(".progression-module[data-module]").forEach(demarrerProgressionModule);
    marquerLiens();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", demarrer);
  } else {
    demarrer();
  }
})();
