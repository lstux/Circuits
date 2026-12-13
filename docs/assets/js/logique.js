/*
 * Simulateurs de la deuxième partie de Circuits : la logique, du transistor au processeur.
 *
 * Même principe que simulateurs.js (dont on réutilise les outils, window.CircuitsSim) :
 *   <div class="sim" data-sim="inter-logique"></div>
 * est remplacé par le simulateur. Les défis des parcours sont déclarés ici aussi
 * (window.CircuitsDefis), et parcours.js les ajoute aux siens.
 *
 * Ce fichier doit être chargé après simulateurs.js et avant parcours.js.
 */
(function () {
  "use strict";

  const S = window.CircuitsSim;
  if (!S) return;
  const { el, cadre, boucle, fluxer, PILE, LEDS, dessinLed, eclairerLed, dessinResistance, dessinNpn, boutonsChoix, activer } = S;

  const DEFIS = (window.CircuitsDefis = window.CircuitsDefis || {});

  /* ---------- Outils communs à la logique ---------- */

  /* Les portes logiques : nom, symbole et calcul */
  const PORTES = {
    non: { nom: "NON", entrees: 1, f: (a) => !a, forme: "non", bulle: true, texte: "la sortie vaut l'inverse de l'entrée" },
    et: { nom: "ET", entrees: 2, f: (a, b) => a && b, forme: "et", texte: "la sortie vaut 1 seulement si A ET B valent 1" },
    ou: { nom: "OU", entrees: 2, f: (a, b) => a || b, forme: "ou", texte: "la sortie vaut 1 si A OU B (ou les deux) valent 1" },
    nonet: { nom: "NON-ET", entrees: 2, f: (a, b) => !(a && b), forme: "et", bulle: true, texte: "c'est un ET suivi d'un NON : la sortie vaut 0 seulement si A et B valent 1" },
    nonou: { nom: "NON-OU", entrees: 2, f: (a, b) => !(a || b), forme: "ou", bulle: true, texte: "c'est un OU suivi d'un NON : la sortie vaut 1 seulement si A et B valent 0" },
    oux: { nom: "OU exclusif", entrees: 2, f: (a, b) => a !== b, forme: "oux", texte: "la sortie vaut 1 si A et B sont différents" },
  };

  /*
   * Symbole d'une porte, centré en (x, y), environ 100 × 60. Entrées à gauche
   * (x − 50, y ± 15, ou y pour une porte à une entrée), sortie à droite (x + 50, y).
   * niveaux = [a, b, s] : chaque fil prend la couleur de son niveau (1 = allumé).
   */
  function symbolePorte(type, x, y, niveaux, attrs) {
    const p = PORTES[type];
    const n = niveaux || [];
    const fil = (v) => `sim-fil-logique ${v ? "niveau-1" : "niveau-0"}`;
    let corps = "";
    let bordEntree = -30;
    if (p.forme === "et") corps = `<path class="sim-porte" d="M-30 -30 H0 A30 30 0 0 1 0 30 H-30 Z" />`;
    if (p.forme === "ou" || p.forme === "oux") {
      corps = `<path class="sim-porte" d="M-34 -30 Q-14 0 -34 30 Q10 30 32 0 Q10 -30 -34 -30 Z" />`;
      bordEntree = -26;
    }
    if (p.forme === "oux") corps += `<path class="sim-porte-trait" d="M-42 -30 Q-22 0 -42 30" />`;
    if (p.forme === "non") corps = `<path class="sim-porte" d="M-24 -24 L22 0 L-24 24 Z" />`;
    const finCorps = p.forme === "non" ? 22 : p.forme === "et" ? 30 : 32;
    if (p.bulle) corps += `<circle class="sim-porte" cx="${finCorps + 5}" cy="0" r="5" />`;
    const sortieX = finCorps + (p.bulle ? 10 : 0);
    const entrees = p.entrees === 1
      ? `<line class="${fil(n[0])}" x1="-50" y1="0" x2="-24" y2="0" />`
      : `<line class="${fil(n[0])}" x1="-50" y1="-15" x2="${p.forme === "oux" ? -38 : bordEntree}" y2="-15" />
         <line class="${fil(n[1])}" x1="-50" y1="15" x2="${p.forme === "oux" ? -38 : bordEntree}" y2="15" />`;
    const s = n.length ? n[n.length - 1] : 0;
    return `
      <g transform="translate(${x},${y})" ${attrs || ""}>
        ${entrees}
        <line class="${fil(s)}" x1="${sortieX}" y1="0" x2="50" y2="0" />
        ${corps}
      </g>`;
  }

  /* Table de vérité : colonnes, lignes (tableaux de 0/1), ligne en cours, lignes déjà vues */
  function tableVerite(colonnes, lignes, courante, vues, sortieVisible) {
    const nbEntrees = colonnes.length - 1;
    return `<table class="sim-verite">
      <thead><tr>${colonnes.map((c, k) => `<th${k === nbEntrees ? ' class="sortie"' : ""}>${c}</th>`).join("")}</tr></thead>
      <tbody>${lignes.map((l, k) => {
        const cle = l.slice(0, nbEntrees).join("");
        const vue = vues.includes(cle);
        return `<tr class="${k === courante ? "actif" : ""} ${vue ? "vue" : ""}">${l.map((v, j) => {
          if (j < nbEntrees) return `<td>${v}</td>`;
          const montre = vue || (sortieVisible && sortieVisible(k));
          return `<td class="sortie ${montre ? `v${v}` : "inconnu"}">${montre ? v : "?"}</td>`;
        }).join("")}</tr>`;
      }).join("")}</tbody></table>`;
  }

  const LIGNES2 = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const LIGNES1 = [[0], [1]];

  /* Petit bouton-poussoir (ou interrupteur) horizontal entre x1 et x2, à la hauteur y */
  function poussoir(x1, x2, y, role, ferme, nom) {
    const bout = ferme ? `${x2 - 3},${y}` : `${x2 - 8},${y - 24}`;
    const [bx, by] = bout.split(",");
    return `
      <g class="sim-cliquable" data-role="${role}" tabindex="0" role="button" aria-label="Bouton ${nom}" aria-pressed="${ferme}">
        <rect x="${x1 - 10}" y="${y - 44}" width="${x2 - x1 + 20}" height="60" fill="transparent" />
        <circle cx="${x1}" cy="${y}" r="5" class="sim-borne" />
        <circle cx="${x2}" cy="${y}" r="5" class="sim-borne" />
        <line class="sim-levier" x1="${x1}" y1="${y}" x2="${bx}" y2="${by}" />
        <text x="${(x1 + x2) / 2}" y="${y - 30}" text-anchor="middle" class="sim-nom-entree ${ferme ? "niveau-1" : ""}">${nom}</text>
      </g>`;
  }

  /* Bouton du panneau de commandes pour une entrée (A, B…) qui vaut 0 ou 1 */
  function boutonEntree(nom) {
    return `<button type="button" class="sim-entree" data-entree="${nom}"><span>${nom}</span> <b>0</b></button>`;
  }
  function majBoutonEntree(cmd, nom, v) {
    const b = cmd.querySelector(`[data-entree="${nom}"]`);
    if (!b) return;
    b.querySelector("b").textContent = v ? "1" : "0";
    b.classList.toggle("actif", !!v);
    b.setAttribute("aria-pressed", !!v);
  }

  /* Rend cliquables (souris, doigt, clavier) les éléments [data-role] d'une scène redessinée */
  function deleguer(scene, roles, action) {
    scene.addEventListener("click", (ev) => {
      const n = ev.target.closest("[data-role]");
      if (n && roles.includes(n.dataset.role)) action(n.dataset.role);
    });
    scene.addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      const n = ev.target.closest("[data-role]");
      if (n && roles.includes(n.dataset.role)) { ev.preventDefault(); action(n.dataset.role); }
    });
  }

  function vus(liste, cle) {
    if (!liste.includes(cle)) liste.push(cle);
  }

  /* ---------- 7.1 Deux boutons : ET et OU avec des interrupteurs ---------- */

  function simInterLogique(hote) {
    const c = cadre(
      "Deux boutons, une LED",
      "Appuie sur A et sur B (clique dessus ou utilise les boutons du dessous). Essaie les quatre combinaisons et remplis la table."
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: "serie", t: "l'un après l'autre (série)" }, { v: "parallele", t: "côte à côte (parallèle)" }], "mode", "Les boutons sont branchés :")}
      <div class="sim-choix">${boutonEntree("A")}${boutonEntree("B")}</div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { mode: "serie", a: 0, b: 0, led: 0, vus: [] };
    c.etat = e;

    function dessiner() {
      const serie = e.mode === "serie";
      const boutons = serie
        ? `<path class="sim-fil" d="M90 90 H120 V60 H150 M210 60 H250 M310 60 H350" />
           ${poussoir(150, 210, 60, "a", e.a, "A")}${poussoir(250, 310, 60, "b", e.b, "B")}`
        : `<path class="sim-fil" d="M90 90 H120 V60 H150 M120 60 V140 H150 M210 60 H350 M210 140 H240 V60" />
           ${poussoir(150, 210, 60, "a", e.a, "A")}${poussoir(150, 210, 140, "b", e.b, "B")}`;
      let flux = "";
      if (e.led) {
        const debut = serie || e.a ? "M90 90 H120 V60 H450" : "M90 90 H120 V140 H240 V60 H450";
        flux = `<path class="sim-flux" d="${debut} V165 H463 V152 M477 144 V225 H105 V160 H90" />`;
      }
      scene.innerHTML = `
        <svg viewBox="0 0 520 250" role="img" aria-label="Une pile, deux boutons A et B, une résistance et une LED">
          ${PILE(20, 70, "4,5 V")}
          ${boutons}
          ${dessinResistance(395, 60)}
          <text x="395" y="40" text-anchor="middle" class="sim-etiquette">470 Ω</text>
          <path class="sim-fil" d="M440 60 H450 V165 H463 V152" />
          ${dessinLed(470, 100, LEDS.rouge.hex)}
          <path class="sim-fil retour" d="M477 144 V225 H105 V160 H90" />
          ${flux}
        </svg>
        ${tableVerite(["A", "B", "LED"], LIGNES2.map((l) => [...l, serie ? +(l[0] && l[1]) : +(l[0] || l[1])]), e.a * 2 + e.b, e.vus)}
        <p class="sim-legende-table">1 = appuyé ou allumée, 0 = relâché ou éteinte.</p>`;
      eclairerLed(scene.querySelector(".sim-led"), e.led ? 0.85 : 0);
      if (e.led) fluxer([scene.querySelector(".sim-flux")], 1);
    }

    function maj() {
      e.led = e.mode === "serie" ? +(e.a && e.b) : +(e.a || e.b);
      vus(e.vus, `${e.a}${e.b}`);
      activer(cmd, "mode", e.mode);
      majBoutonEntree(cmd, "A", e.a);
      majBoutonEntree(cmd, "B", e.b);
      dessiner();
      const combien = e.vus.length < 4 ? ` (${e.vus.length} combinaison${e.vus.length > 1 ? "s" : ""} sur 4 essayée${e.vus.length > 1 ? "s" : ""})` : " Les quatre combinaisons sont dans la table !";
      if (e.mode === "serie") {
        msg.textContent = (e.led
          ? "A et B sont appuyés : le chemin est complet, la LED s'allume."
          : e.a || e.b
            ? `Seul ${e.a ? "A" : "B"} est appuyé. Le courant doit traverser A puis B : un seul bouton ouvert, et tout le chemin est coupé.`
            : "Aucun bouton appuyé : le circuit est ouvert.") + combien;
      } else {
        msg.textContent = (e.led
          ? e.a && e.b
            ? "Les deux sont appuyés : deux chemins ouverts, la LED s'allume (pas plus fort : c'est la résistance qui fixe le courant)."
            : `${e.a ? "A" : "B"} suffit : le courant a deux chemins possibles, il en prend un.`
          : "Aucun bouton appuyé : les deux chemins sont coupés.") + combien;
      }
    }

    deleguer(scene, ["a", "b"], (r) => { e[r] = e[r] ? 0 : 1; maj(); });
    cmd.querySelectorAll("[data-entree]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.entree.toLowerCase(); e[k] = e[k] ? 0 : 1; maj();
    }));
    cmd.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
      if (e.mode !== b.dataset.mode) { e.mode = b.dataset.mode; e.vus = []; }
      maj();
    }));
    maj();
  }

  DEFIS["il-et"] = (d) => d.sim === "inter-logique" && d.mode === "serie" && d.vus.length === 4;
  DEFIS["il-ou"] = (d) => d.sim === "inter-logique" && d.mode === "parallele" && d.vus.length === 4;

  /* ---------- 7.2 Des portes faites avec des transistors ---------- */

  function simPorteTransistor(hote) {
    const c = cadre(
      "Des portes en transistors",
      "Choisis une porte, puis change les entrées A et B : quels transistors conduisent, et quand la LED s'allume-t-elle ?"
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    const depart = hote.dataset.porte || "non";
    cmd.innerHTML = `
      ${boutonsChoix([{ v: "non", t: "porte NON" }, { v: "et", t: "porte ET" }, { v: "ou", t: "porte OU" }], "porte", "Montage :")}
      <div class="sim-choix">${boutonEntree("A")}${boutonEntree("B")}</div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { porte: depart, a: 0, b: 0, led: 0, vus: [] };
    c.etat = e;

    /* Une entrée : le rail +, un interrupteur, la résistance de base, jusqu'à la base en (xb, y) */
    function entree(nom, y, actif, xb, saut) {
      const r = nom.toLowerCase();
      const versBase = saut ? `M305 ${y} H392 a8 8 0 0 1 16 0 H430 V160 H${xb}` : `M305 ${y} H${xb}`;
      return `
        <path class="sim-fil" d="M140 30 V${y}" />
        ${poussoir(140, 200, y, r, actif, nom)}
        <path class="sim-fil" d="M200 ${y} H215" />
        ${dessinResistance(260, y)}
        <text x="260" y="${y + 28}" text-anchor="middle" class="sim-etiquette">10 kΩ</text>
        <path class="sim-fil" d="${versBase}" />
        ${actif ? `<path class="sim-flux base" d="M140 30 V${y} H215 M305 ${y} ${versBase.slice(versBase.indexOf("H", 3))}" />` : ""}`;
    }
    const npn = (x, y, on) => `<g class="sim-npn-porte ${on ? "conduit" : ""}">${dessinNpn(x, y)}</g>`;

    function dessiner() {
      const { a, b } = e;
      let s = "";
      let flux = "";
      const ledChaine = `
        ${dessinResistance(300, 30)}
        <text x="300" y="14" text-anchor="middle" class="sim-etiquette">470 Ω</text>`;
      if (e.porte === "non") {
        s = `
          ${ledChaine}
          <path class="sim-fil" d="M345 30 H400 V120" />
          ${npn(390, 160, a)}
          <path class="sim-fil retour" d="M400 200 V305" />
          <path class="sim-fil" d="M400 120 H440 V175 H453 V162" />
          ${dessinLed(460, 110, LEDS.rouge.hex)}
          <path class="sim-fil retour" d="M467 154 V305 H400" />
          ${entree("A", 160, a, 364)}`;
        flux = a ? "M90 120 H110 V30 H400 V120 M400 200 V305 H105 V190 H90"
                 : "M90 120 H110 V30 H400 V120 H440 V175 H453 V162 M467 154 V305 H105 V190 H90";
      } else if (e.porte === "et") {
        s = `
          ${ledChaine}
          <path class="sim-fil" d="M345 30 H360 V115 H383 V102" />
          ${dessinLed(390, 50, LEDS.rouge.hex)}
          <path class="sim-fil" d="M397 94 V108 H400 V120" />
          ${npn(390, 160, a)}
          <path class="sim-fil" d="M400 200 V210" />
          ${npn(390, 250, b)}
          <path class="sim-fil retour" d="M400 290 V305" />
          ${entree("A", 160, a, 364)}
          ${entree("B", 250, b, 364)}`;
        flux = a && b ? "M90 120 H110 V30 H360 V115 H383 V102 M397 94 V108 H400 V305 H105 V190 H90" : "";
      } else {
        s = `
          ${ledChaine}
          <path class="sim-fil" d="M345 30 H360 V115 H383 V102" />
          ${dessinLed(390, 50, LEDS.rouge.hex)}
          <path class="sim-fil" d="M397 94 V108 H400 V120 H480" />
          ${npn(390, 160, a)}
          ${npn(470, 160, b)}
          <path class="sim-fil retour" d="M400 200 V305 H480 V200" />
          ${entree("A", 160, a, 364)}
          ${entree("B", 250, b, 444, true)}`;
        if (a || b) {
          flux = "M90 120 H110 V30 H360 V115 H383 V102 M397 94 V108 H400 V120";
          if (a) flux += " M400 120 V305";
          if (b) flux += " M400 120 H480 V305 H400";
          flux += " M400 305 H105 V190 H90";
        }
      }
      const p = PORTES[e.porte];
      const lignes = (p.entrees === 1 ? LIGNES1 : LIGNES2).map((l) => [...l, +p.f(...l.map(Boolean))]);
      const courante = p.entrees === 1 ? a : a * 2 + b;
      scene.innerHTML = `
        <svg viewBox="0 0 520 320" role="img" aria-label="Une porte ${p.nom} faite avec des transistors et une LED">
          ${PILE(20, 100, "4,5 V")}
          <path class="sim-fil" d="M90 120 H110 V30 H255" />
          <path class="sim-fil retour" d="M90 190 H105 V305 H400" />
          ${s}
          ${flux ? `<path class="sim-flux" data-role="flux" d="${flux}" />` : ""}
        </svg>
        <div class="sim-cote">
          <svg viewBox="-60 -40 120 80" class="sim-symbole" role="img" aria-label="Symbole de la porte ${p.nom}">${symbolePorte(e.porte, 0, 0, p.entrees === 1 ? [a, e.led] : [a, b, e.led])}</svg>
          <p class="sim-legende-table">Le symbole de la porte ${p.nom}</p>
          ${tableVerite(p.entrees === 1 ? ["A", "LED"] : ["A", "B", "LED"], lignes, courante, e.vus)}
        </div>`;
      eclairerLed(scene.querySelector(".sim-led"), e.led ? 0.85 : 0);
      scene.querySelectorAll(".sim-flux").forEach((f) => fluxer([f], f.classList.contains("base") ? 0.4 : 1));
    }

    function maj() {
      const p = PORTES[e.porte];
      if (p.entrees === 1) e.b = 0;
      e.led = +p.f(!!e.a, !!e.b);
      vus(e.vus, p.entrees === 1 ? `${e.a}` : `${e.a}${e.b}`);
      activer(cmd, "porte", e.porte);
      majBoutonEntree(cmd, "A", e.a);
      majBoutonEntree(cmd, "B", e.b);
      cmd.querySelector('[data-entree="B"]').hidden = p.entrees === 1;
      dessiner();
      const total = p.entrees === 1 ? 2 : 4;
      const fin = e.vus.length < total ? ` (${e.vus.length} ligne${e.vus.length > 1 ? "s" : ""} sur ${total} dans la table)` : " La table est complète !";
      let t;
      if (e.porte === "non") {
        t = e.a
          ? "A = 1 : le transistor conduit. Il offre au courant un raccourci vers le −, juste à côté de la LED : elle s'éteint. La résistance de 470 Ω limite ce courant, rien ne chauffe."
          : "A = 0 : le transistor est bloqué. Le seul chemin passe par la LED : elle s'allume. Entrée à 0, sortie à 1 : c'est l'inverse !";
      } else if (e.porte === "et") {
        t = e.a && e.b
          ? "Les deux transistors conduisent : ils sont l'un au-dessus de l'autre, sur le même chemin, comme les boutons en série. La LED s'allume."
          : "Il faut que les deux transistors conduisent : ils sont l'un après l'autre sur le chemin de la LED. " + (e.a || e.b ? `Seul ${e.a ? "le transistor A" : "le transistor B"} conduit, ça ne suffit pas.` : "Aucun ne conduit.");
      } else {
        t = e.a || e.b
          ? (e.a && e.b ? "Les deux transistors conduisent : deux chemins côte à côte, la LED s'allume." : `Le transistor ${e.a ? "A" : "B"} conduit : il ouvre un des deux chemins côte à côte, ça suffit pour la LED.`)
          : "Aucun transistor ne conduit : les deux chemins sont fermés, la LED reste éteinte.";
      }
      msg.textContent = t + fin;
    }

    deleguer(scene, ["a", "b"], (r) => { e[r] = e[r] ? 0 : 1; maj(); });
    cmd.querySelectorAll("[data-entree]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.entree.toLowerCase(); e[k] = e[k] ? 0 : 1; maj();
    }));
    cmd.querySelectorAll("[data-porte]").forEach((b) => b.addEventListener("click", () => {
      if (e.porte !== b.dataset.porte) { e.porte = b.dataset.porte; e.vus = []; }
      maj();
    }));
    maj();
  }

  DEFIS["pt-non"] = (d) => d.sim === "porte-transistor" && d.porte === "non" && d.vus.length === 2;
  DEFIS["pt-et"] = (d) => d.sim === "porte-transistor" && d.porte === "et" && d.vus.length === 4;
  DEFIS["pt-ou"] = (d) => d.sim === "porte-transistor" && d.porte === "ou" && d.vus.length === 4;

  /* ---------- 7.3 Les portes en puce : la famille 74HC ---------- */

  const PUCES = {
    "74HC08": { porte: "et", desc: "4 portes ET", entrees: [1, 2], sortie: 3 },
    "74HC32": { porte: "ou", desc: "4 portes OU", entrees: [1, 2], sortie: 3 },
    "74HC00": { porte: "nonet", desc: "4 portes NON-ET", entrees: [1, 2], sortie: 3 },
    "74HC04": { porte: "non", desc: "6 portes NON", entrees: [1], sortie: 2 },
  };

  function simPuce(hote) {
    const c = cadre(
      "La puce de portes logiques",
      "Choisis une puce, branche son alimentation, puis relie ses entrées au + ou au −. Et si tu laisses une entrée « en l'air » ?"
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    const etatsEntree = [{ v: "plus", t: "au +" }, { v: "moins", t: "au −" }, { v: "air", t: "en l'air" }];
    cmd.innerHTML = `
      ${boutonsChoix(Object.keys(PUCES).map((p) => ({ v: p, t: p })), "puce", "La puce :")}
      ${boutonsChoix([{ v: "oui", t: "branchée" }, { v: "non", t: "débranchée" }], "alim", "Alimentation (pattes 14 et 7) :")}
      <div class="sim-choix" data-role="e1">${etatsEntree.map((o) => `<button type="button" data-e1="${o.v}">${o.t}</button>`).join("")}</div>
      <div class="sim-choix" data-role="e2">${etatsEntree.map((o) => `<button type="button" data-e2="${o.v}">${o.t}</button>`).join("")}</div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { puce: hote.dataset.puce || "74HC08", alim: "oui", e1: hote.dataset.puce === "74HC04" ? "plus" : "moins", e2: "moins", sortie: 0, air: false, vus: [] };
    c.etat = e;
    let hasard = 0, prochain = 0;

    const X = (k) => 150 + (k - 1) * 40; // abscisse des pattes 1 à 7 (en bas), 14 à 8 (en haut)
    const patteX = (n) => (n <= 7 ? X(n) : X(15 - n));

    function dessiner() {
      const p = PUCES[e.puce];
      const pattes = [];
      const numeros = [];
      for (let n = 1; n <= 14; n++) {
        const x = patteX(n);
        const haut = n > 7;
        const role = n === 14 ? "vcc" : n === 7 ? "gnd" : p.entrees.includes(n) ? "entree" : n === p.sortie ? "sortie" : "";
        pattes.push(`<rect x="${x - 7}" y="${haut ? 62 : 158}" width="14" height="20" rx="2" class="sim-patte-puce ${role}" />`);
        numeros.push(`<text x="${x}" y="${haut ? 98 : 152}" text-anchor="middle" class="sim-num-patte">${n}</text>`);
      }
      const niv = (v) => (v === "plus" ? 1 : 0);
      const fils = [];
      // alimentation
      if (e.alim === "oui") {
        fils.push(`<path class="sim-fil" d="M${patteX(14)} 62 V30" />`);
        fils.push(`<path class="sim-fil retour" d="M${patteX(7)} 178 V240" />`);
      } else {
        fils.push(`<path class="sim-fil debranche" d="M${patteX(14)} 62 V48" /><path class="sim-fil debranche" d="M${patteX(7)} 178 V192" />`);
      }
      // entrées
      p.entrees.forEach((n, k) => {
        const v = k === 0 ? e.e1 : e.e2;
        const x = patteX(n);
        const nom = k === 0 ? "A" : "B";
        if (v === "plus") fils.push(`<path class="sim-fil-logique niveau-1" d="M${x} 178 V196 H${x - 22} V30" />`);
        else if (v === "moins") fils.push(`<path class="sim-fil-logique niveau-0" d="M${x} 178 V240" />`);
        else fils.push(`<path class="sim-fil debranche" d="M${x} 178 V202 l6 6" /><text x="${x + 10}" y="214" class="sim-etiquette">?</text>`);
        fils.push(`<text x="${x + 6}" y="${v === "plus" ? 192 : 232}" class="sim-nom-entree petit">${nom}</text>`);
      });
      // sortie vers la LED
      const xs = patteX(p.sortie);
      const so = e.alim === "oui" && e.sortie;
      fils.push(`<path class="sim-fil-logique ${so ? "niveau-1" : "niveau-0"}" d="M${xs} 178 V210 H420" />`);
      scene.innerHTML = `
        <svg viewBox="0 0 520 260" role="img" aria-label="Une puce ${e.puce} vue de dessus, avec ses 14 pattes, et une LED sur une sortie">
          <line x1="40" y1="30" x2="500" y2="30" class="sim-rail plus" />
          <line x1="40" y1="240" x2="500" y2="240" class="sim-rail moins" />
          <text x="30" y="35" text-anchor="end" class="sim-signe">+</text>
          <text x="30" y="245" text-anchor="end" class="sim-signe">−</text>
          <text x="500" y="22" text-anchor="end" class="sim-etiquette">4,5 V</text>
          ${fils.join("")}
          ${pattes.join("")}
          <rect x="125" y="80" width="290" height="80" rx="6" class="sim-puce" />
          <path d="M125 108 a12 12 0 0 1 0 24" class="sim-encoche" />
          <circle cx="${X(1)}" cy="146" r="4" class="sim-point-puce" />
          <text x="270" y="118" text-anchor="middle" class="sim-blanc">${e.puce}</text>
          <text x="270" y="136" text-anchor="middle" class="sim-blanc petit">${p.desc}</text>
          ${numeros.join("")}
          ${dessinResistance(440, 210)}
          <text x="440" y="196" text-anchor="middle" class="sim-etiquette">1 kΩ</text>
          <path class="sim-fil" d="M485 210 H490 V188 H475 V178" />
          ${dessinLed(482, 126, LEDS.rouge.hex)}
          <path class="sim-fil retour" d="M489 170 V176 H500 V240" />
        </svg>
        <div class="sim-cote">
          <svg viewBox="-60 -40 120 80" class="sim-symbole" role="img" aria-label="Symbole de la porte ${PORTES[p.porte].nom}">
            ${symbolePorte(p.porte, 0, 0, p.entrees.length === 1 ? [niv(e.e1), so] : [niv(e.e1), niv(e.e2), so])}
          </svg>
          <p class="sim-legende-table">Porte ${PORTES[p.porte].nom} n° 1 : entrée${p.entrees.length > 1 ? "s" : ""} ${p.entrees.join(" et ")}, sortie ${p.sortie}. Patte 14 au +, patte 7 au −.</p>
        </div>`;
      eclairerLed(scene.querySelector(".sim-led"), so ? 0.6 : 0);
    }

    function calculer() {
      const p = PUCES[e.puce];
      const vals = [e.e1, e.e2].slice(0, p.entrees.length);
      e.air = e.alim === "oui" && vals.includes("air");
      if (e.alim !== "oui") { e.sortie = 0; return; }
      if (e.air) { e.sortie = hasard; return; }
      e.sortie = +PORTES[p.porte].f(...vals.map((v) => v === "plus"));
    }

    function maj() {
      const p = PUCES[e.puce];
      calculer();
      activer(cmd, "puce", e.puce);
      activer(cmd, "alim", e.alim);
      activer(cmd, "e1", e.e1);
      activer(cmd, "e2", e.e2);
      cmd.querySelector('[data-role="e1"]').dataset.legende = `Patte ${p.entrees[0]} (A) :`;
      cmd.querySelector('[data-role="e2"]').hidden = p.entrees.length === 1;
      cmd.querySelector('[data-role="e2"]').dataset.legende = `Patte ${p.entrees[1] || ""} (B) :`;
      if (e.alim === "oui" && !e.air) vus(e.vus, `${e.puce}:${e.e1}${p.entrees.length > 1 ? e.e2 : ""}`);
      dessiner();
      const nomP = PORTES[p.porte].nom;
      if (e.alim !== "oui") {
        msg.textContent = "La puce n'est pas alimentée : sans + sur la patte 14 et − sur la patte 7, ses transistors n'ont aucune énergie pour travailler. La sortie ne donne rien, quelles que soient les entrées.";
      } else if (e.air) {
        msg.textContent = "Une entrée est en l'air : elle n'est reliée ni au + ni au −. La puce lit n'importe quoi, au gré des parasites (ta main qui approche suffit !) : la LED clignote au hasard. Une entrée doit toujours être reliée quelque part.";
      } else {
        const a = e.e1 === "plus" ? 1 : 0, b = e.e2 === "plus" ? 1 : 0;
        const ent = p.entrees.length === 1 ? `A = ${a}` : `A = ${a} et B = ${b}`;
        msg.textContent = `${ent} : la porte ${nomP} donne ${e.sortie}. La sortie (patte ${p.sortie}) ${e.sortie ? "passe à environ 4,5 V et allume la LED à travers sa résistance de 1 kΩ" : "reste à 0 V : la LED est éteinte"}.`;
      }
    }

    boucle((dt) => {
      if (!e.air) return;
      prochain -= dt;
      if (prochain <= 0) {
        prochain = 0.08 + Math.random() * 0.5;
        hasard = Math.random() < 0.5 ? 1 : 0;
        const avant = e.sortie;
        calculer();
        if (avant !== e.sortie) {
          const led = scene.querySelector(".sim-led");
          if (led) eclairerLed(led, e.sortie ? 0.6 : 0);
          const f = scene.querySelector(`path[d^="M${patteX(PUCES[e.puce].sortie)} 178 V210"]`);
          if (f) { f.classList.toggle("niveau-1", !!e.sortie); f.classList.toggle("niveau-0", !e.sortie); }
        }
      }
    });

    ["puce", "alim", "e1", "e2"].forEach((k) => cmd.querySelectorAll(`[data-${k}]`).forEach((b) => b.addEventListener("click", () => { e[k] = b.dataset[k]; maj(); })));
    maj();
  }

  DEFIS["puce-et-1"] = (d) => d.sim === "puce" && d.puce === "74HC08" && d.alim === "oui" && !d.air && d.sortie === 1;
  DEFIS["puce-air"] = (d) => d.sim === "puce" && d.air;
  DEFIS["puce-non"] = (d) => d.sim === "puce" && d.puce === "74HC04" && d.alim === "oui" && !d.air && d.sortie === 1;
  DEFIS["puce-quatre"] = (d) => d.sim === "puce" && d.vus.some((v) => v.startsWith("74HC32")) && d.vus.some((v) => v.startsWith("74HC00"));

  /* ---------- 7.4 La famille des portes, et la porte mystère ---------- */

  function simPortes(hote) {
    const mystere = hote.dataset.mode === "mystere";
    const c = cadre(
      mystere ? "La porte mystère" : "La famille des portes",
      mystere
        ? "Une porte se cache dans la boîte. Change A et B, observe la sortie, puis devine de quelle porte il s'agit."
        : "Choisis une porte, change A et B, et regarde comment elle réagit."
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    const DEUX = ["et", "ou", "nonet", "nonou", "oux"];
    const choix = DEUX.map((p) => ({ v: p, t: PORTES[p].nom }));
    cmd.innerHTML = mystere
      ? `<div class="sim-choix">${boutonEntree("A")}${boutonEntree("B")}</div>
         ${boutonsChoix(choix, "devine", "C'est la porte :")}
         <div class="sim-choix"><button type="button" data-role="nouvelle">🎲 Une autre porte mystère</button></div>`
      : `${boutonsChoix([{ v: "non", t: "NON" }, ...choix], "porte", "La porte :")}
         <div class="sim-choix">${boutonEntree("A")}${boutonEntree("B")}</div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { mode: mystere ? "mystere" : "libre", porte: mystere ? "" : hote.dataset.porte || "et", a: 0, b: 0, s: 0, vus: [], devine: null, trouvees: 0, tentees: 0 };
    c.etat = e;
    let derniere = "";

    function tirer() {
      const possibles = DEUX.filter((p) => p !== derniere);
      e.porte = possibles[Math.floor(Math.random() * possibles.length)];
      derniere = e.porte;
      e.vus = []; e.devine = null; e.a = 0; e.b = 0;
    }

    function dessiner() {
      const p = PORTES[e.porte];
      const un = p.entrees === 1;
      const cache = mystere && !e.devine;
      const niveaux = un ? [e.a, e.s] : [e.a, e.b, e.s];
      const dessin = cache
        ? `<g>
             <line class="sim-fil-logique ${e.a ? "niveau-1" : "niveau-0"}" x1="-50" y1="-15" x2="-30" y2="-15" />
             <line class="sim-fil-logique ${e.b ? "niveau-1" : "niveau-0"}" x1="-50" y1="15" x2="-30" y2="15" />
             <line class="sim-fil-logique ${e.s ? "niveau-1" : "niveau-0"}" x1="30" y1="0" x2="50" y2="0" />
             <rect x="-30" y="-32" width="60" height="64" rx="8" class="sim-boite-mystere" />
             <text x="0" y="12" text-anchor="middle" class="sim-mystere">?</text>
           </g>`
        : symbolePorte(e.porte, 0, 0, niveaux);
      const lignes = (un ? LIGNES1 : LIGNES2).map((l) => [...l, +p.f(...l.map(Boolean))]);
      scene.innerHTML = `
        <svg viewBox="-110 -60 300 120" class="sim-porte-grande" role="img" aria-label="${cache ? "Une porte cachée" : `La porte ${p.nom}`}, ses entrées et sa sortie">
          <text x="-62" y="${un ? 5 : -10}" text-anchor="end" class="sim-nom-entree ${e.a ? "niveau-1" : ""}">A = ${e.a}</text>
          ${un ? "" : `<text x="-62" y="20" text-anchor="end" class="sim-nom-entree ${e.b ? "niveau-1" : ""}">B = ${e.b}</text>`}
          ${dessin}
          <g transform="translate(90,-26)">${dessinLed(0, 0, LEDS.verte.hex)}</g>
          <line class="sim-fil-logique ${e.s ? "niveau-1" : "niveau-0"}" x1="50" y1="0" x2="83" y2="0" />
          <text x="130" y="5" class="sim-nom-entree ${e.s ? "niveau-1" : ""}">S = ${e.s}</text>
        </svg>
        <div class="sim-cote">
          ${tableVerite(un ? ["A", "S"] : ["A", "B", "S"], lignes, un ? e.a : e.a * 2 + e.b, e.vus, mystere && e.devine ? () => true : null)}
          ${mystere ? `<p class="sim-legende-table">Portes trouvées : ${e.trouvees} sur ${e.tentees}</p>` : `<p class="sim-legende-table">Porte ${p.nom} : ${p.texte}.</p>`}
        </div>`;
      eclairerLed(scene.querySelector(".sim-led"), e.s ? 0.85 : 0);
    }

    function maj() {
      const p = PORTES[e.porte];
      if (p.entrees === 1) e.b = 0;
      e.s = +p.f(!!e.a, !!e.b);
      vus(e.vus, p.entrees === 1 ? `${e.a}` : `${e.a}${e.b}`);
      majBoutonEntree(cmd, "A", e.a);
      majBoutonEntree(cmd, "B", e.b);
      const bB = cmd.querySelector('[data-entree="B"]');
      if (bB) bB.hidden = p.entrees === 1;
      if (!mystere) activer(cmd, "porte", e.porte);
      else activer(cmd, "devine", e.devine || "");
      dessiner();
      if (!mystere) {
        msg.textContent = `Porte ${p.nom} : ${p.entrees === 1 ? `A = ${e.a}` : `A = ${e.a} et B = ${e.b}`}, donc S = ${e.s}. ${p.texte.charAt(0).toUpperCase() + p.texte.slice(1)}.`;
      } else if (!e.devine) {
        msg.textContent = e.vus.length < 4
          ? `A = ${e.a}, B = ${e.b} : la sortie vaut ${e.s}. Tu as essayé ${e.vus.length} combinaison${e.vus.length > 1 ? "s" : ""} sur 4.`
          : "Tu as essayé les quatre combinaisons : la table est complète. Compare-la avec les portes que tu connais, et fais ton choix !";
      }
    }

    function deviner(g) {
      if (e.devine) return;
      e.devine = g;
      e.tentees++;
      const p = PORTES[e.porte];
      const bon = g === e.porte;
      if (bon) e.trouvees++;
      // la ligne de la table qui fait la différence
      let preuve = "";
      if (!bon) {
        const l = LIGNES2.find(([a, b]) => PORTES[g].f(!!a, !!b) !== p.f(!!a, !!b));
        preuve = ` Regarde la ligne A = ${l[0]}, B = ${l[1]} : la porte ${PORTES[g].nom} donnerait ${+PORTES[g].f(!!l[0], !!l[1])}, mais la boîte donne ${+p.f(!!l[0], !!l[1])}.`;
        if (e.vus.length < 4) preuve += " En essayant les quatre combinaisons avant de choisir, on ne peut pas se tromper.";
      }
      maj();
      msg.textContent = bon
        ? `Bien vu, c'était la porte ${p.nom} ! ${p.texte.charAt(0).toUpperCase() + p.texte.slice(1)}.${e.vus.length < 4 ? " Et tu l'as trouvée sans essayer toutes les combinaisons !" : ""} Clique sur « Une autre porte mystère » pour continuer.`
        : `C'était la porte ${p.nom}, pas la porte ${PORTES[g].nom}.${preuve} Clique sur « Une autre porte mystère » pour en essayer une nouvelle.`;
    }

    cmd.querySelectorAll("[data-entree]").forEach((b) => b.addEventListener("click", () => {
      if (mystere && e.devine) return;
      const k = b.dataset.entree.toLowerCase(); e[k] = e[k] ? 0 : 1; maj();
    }));
    cmd.querySelectorAll("[data-porte]").forEach((b) => b.addEventListener("click", () => {
      if (e.porte !== b.dataset.porte) { e.porte = b.dataset.porte; e.vus = []; }
      maj();
    }));
    cmd.querySelectorAll("[data-devine]").forEach((b) => b.addEventListener("click", () => deviner(b.dataset.devine)));
    const bN = cmd.querySelector('[data-role="nouvelle"]');
    if (bN) bN.addEventListener("click", () => { tirer(); maj(); });
    if (mystere) tirer();
    maj();
  }

  DEFIS["portes-oux"] = (d) => d.sim === "portes" && d.mode === "libre" && d.porte === "oux" && d.vus.length === 4;
  DEFIS["portes-nonet"] = (d) => d.sim === "portes" && d.mode === "libre" && d.porte === "nonet" && d.vus.length === 4;
  DEFIS["mystere-1"] = (d) => d.sim === "portes" && d.mode === "mystere" && d.trouvees >= 1;
  DEFIS["mystere-3"] = (d) => d.sim === "portes" && d.mode === "mystere" && d.trouvees >= 3;

  /* ---------- Bilan 7 : le coffre-fort à code (plusieurs portes ensemble) ---------- */

  function simCoffre(hote) {
    const c = cadre(
      "Le coffre-fort à code",
      "Trois boutons, trois portes. Trouve la combinaison qui allume la LED verte : le coffre s'ouvre !"
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `<div class="sim-choix">${boutonEntree("A")}${boutonEntree("B")}${boutonEntree("C")}</div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { a: 0, b: 0, c: 0, ouvert: 0, vus: [] };
    c.etat = e;

    function dessiner() {
      const et1 = e.a && e.b ? 1 : 0, non = e.c ? 0 : 1;
      const f = (v) => `sim-fil-logique ${v ? "niveau-1" : "niveau-0"}`;
      const entree = (nom, v, y) => `
        <g class="sim-cliquable" data-role="${nom.toLowerCase()}" tabindex="0" role="button" aria-label="Bouton ${nom}" aria-pressed="${!!v}">
          <rect x="4" y="${y - 18}" width="56" height="36" rx="8" class="sim-bouton-entree ${v ? "niveau-1" : ""}" />
          <text x="32" y="${y + 6}" text-anchor="middle" class="sim-nom-entree ${v ? "niveau-1" : ""}">${nom}=${v}</text>
        </g>`;
      scene.innerHTML = `
        <svg viewBox="0 0 520 220" role="img" aria-label="Trois boutons A, B, C reliés à deux portes ET et une porte NON, qui commandent une LED verte">
          <path class="${f(e.a)}" d="M60 55 H100" />
          <path class="${f(e.b)}" d="M60 105 H80 V85 H100" />
          <path class="${f(e.c)}" d="M60 170 H100" />
          ${symbolePorte("et", 150, 70, [e.a, e.b, et1])}
          ${symbolePorte("non", 150, 170, [e.c, non])}
          <path class="${f(et1)}" d="M200 70 H225 V105 H250" />
          <path class="${f(non)}" d="M200 170 H225 V135 H250" />
          ${symbolePorte("et", 300, 120, [et1, non, e.ouvert])}
          <path class="${f(e.ouvert)}" d="M350 120 H423 V132" />
          ${dessinLed(430, 80, LEDS.verte.hex)}
          <text x="470" y="70" class="sim-etiquette">${e.ouvert ? "ouvert !" : "fermé"}</text>
          ${entree("A", e.a, 55)}${entree("B", e.b, 105)}${entree("C", e.c, 170)}
          <text x="150" y="25" text-anchor="middle" class="sim-etiquette">74HC08</text>
          <text x="150" y="215" text-anchor="middle" class="sim-etiquette">74HC04</text>
          <text x="300" y="75" text-anchor="middle" class="sim-etiquette">74HC08</text>
        </svg>
        <p class="sim-legende-table">Combinaisons essayées : ${e.vus.length} sur 8</p>`;
      eclairerLed(scene.querySelector(".sim-led"), e.ouvert ? 0.9 : 0);
    }

    function maj() {
      e.ouvert = e.a && e.b && !e.c ? 1 : 0;
      vus(e.vus, `${e.a}${e.b}${e.c}`);
      ["A", "B", "C"].forEach((n) => majBoutonEntree(cmd, n, e[n.toLowerCase()]));
      dessiner();
      msg.textContent = e.ouvert
        ? "Le coffre s'ouvre ! A ET B valent 1, et C vaut 0 : la porte NON en fait un 1. La dernière porte ET reçoit deux 1."
        : e.a && e.b
          ? "A et B sont bons… mais C est appuyé : la porte NON donne 0, et la dernière porte ET reste fermée. C est le bouton piège !"
          : `Le coffre reste fermé. La première porte ET attend A = 1 et B = 1. (${e.vus.length} combinaison${e.vus.length > 1 ? "s" : ""} sur 8 essayée${e.vus.length > 1 ? "s" : ""})`;
    }

    deleguer(scene, ["a", "b", "c"], (r) => { e[r] = e[r] ? 0 : 1; maj(); });
    cmd.querySelectorAll("[data-entree]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.entree.toLowerCase(); e[k] = e[k] ? 0 : 1; maj();
    }));
    maj();
  }

  DEFIS["coffre-ouvert"] = (d) => d.sim === "coffre" && d.ouvert === 1;
  DEFIS["coffre-8"] = (d) => d.sim === "coffre" && d.vus.length === 8;

  /* ---------- Déclaration des simulateurs ---------- */

  S.ajouter("inter-logique", simInterLogique);
  S.ajouter("porte-transistor", simPorteTransistor);
  S.ajouter("puce", simPuce);
  S.ajouter("portes", simPortes);
  S.ajouter("coffre", simCoffre);

  /* Pour les modules suivants */
  window.CircuitsLogique = { PORTES, symbolePorte, tableVerite, poussoir, boutonEntree, majBoutonEntree, deleguer };
})();
