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

  /* =====================================================================
   * Module 8 · La logique combinatoire
   * ===================================================================== */

  /* Un rangée de bits cliquables (poids 8 4 2 1…), dans le panneau de commandes */
  function rangeeBits(nom, n, legende) {
    let s = `<div class="sim-choix sim-bits" data-rangee="${nom}">${legende ? `<span class="sim-legende">${legende}</span>` : ""}`;
    for (let k = n - 1; k >= 0; k--) s += `<button type="button" class="sim-bit" data-bit="${nom}${k}" aria-label="bit de poids ${1 << k}"><small>${1 << k}</small><b>0</b></button>`;
    return s + "</div>";
  }
  function majRangee(cmd, nom, n, valeur) {
    for (let k = 0; k < n; k++) {
      const b = cmd.querySelector(`[data-bit="${nom}${k}"]`);
      if (!b) continue;
      const v = (valeur >> k) & 1;
      b.querySelector("b").textContent = v;
      b.classList.toggle("actif", !!v);
      b.setAttribute("aria-pressed", !!v);
    }
  }
  function brancherRangee(cmd, nom, action) {
    cmd.querySelectorAll(`[data-bit^="${nom}"]`).forEach((b) => b.addEventListener("click", () => {
      action(parseInt(b.dataset.bit.slice(nom.length), 10));
    }));
  }
  const enBinaire = (v, n) => v.toString(2).padStart(n, "0");

  /* L'afficheur 7 segments : segments a à g (+ le point) */
  const CHIFFRES = { 0: "abcdef", 1: "bc", 2: "abdeg", 3: "abcdg", 4: "bcfg", 5: "acdfg", 6: "acdefg", 7: "abc", 8: "abcdefg", 9: "abcdfg" };
  /* La 74HC4511 dessine le 6 et le 9 sans « queue » */
  const CHIFFRES_4511 = Object.assign({}, CHIFFRES, { 6: "cdefg", 9: "abcfg" });
  function afficheur7(x, y, allumes, cliquable) {
    const seg = {
      a: "M-22 -52 L22 -52 L28 -46 L22 -40 L-22 -40 L-28 -46 Z",
      b: "M30 -44 L36 -38 L36 -6 L30 0 L24 -6 L24 -38 Z",
      c: "M30 4 L36 10 L36 42 L30 48 L24 42 L24 10 Z",
      d: "M-22 44 L22 44 L28 50 L22 56 L-22 56 L-28 50 Z",
      e: "M-30 4 L-24 10 L-24 42 L-30 48 L-36 42 L-36 10 Z",
      f: "M-30 -44 L-24 -38 L-24 -6 L-30 0 L-36 -6 L-36 -38 Z",
      g: "M-22 -4 L22 -4 L28 2 L22 8 L-22 8 L-28 2 Z",
    };
    return `
      <g transform="translate(${x},${y})">
        <rect x="-52" y="-70" width="104" height="144" rx="8" class="sim-7s-boitier" />
        ${Object.keys(seg).map((k) => `<path d="${seg[k]}" class="sim-7s-seg ${allumes.includes(k) ? "allume" : ""} ${cliquable ? "sim-cliquable" : ""}" ${cliquable ? `data-role="seg-${k}" tabindex="0" role="button" aria-label="segment ${k}" aria-pressed="${allumes.includes(k)}"` : ""} />
          ${cliquable ? `<text x="${k === "b" || k === "c" ? 44 : k === "e" || k === "f" ? -44 : 0}" y="${{ a: -58, b: -20, c: 28, d: 70, e: 28, f: -20, g: -12 }[k]}" text-anchor="middle" class="sim-7s-lettre">${k}</text>` : ""}`).join("")}
      </g>`;
  }

  /* ---------- 8.1 Compter en binaire ---------- */

  function simBinaire(hote) {
    const n = parseInt(hote.dataset.bits || "4", 10);
    const c = cadre(
      "Compter avec des lampes",
      `Chaque lampe vaut le double de sa voisine de droite. Allume-les pour fabriquer un nombre : ${n === 4 ? "de 0 à 15" : "de 0 à 255"}.`
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `${rangeeBits("x", n)}
      <div class="sim-choix"><button type="button" data-role="plus1">+1</button><button type="button" data-role="zero">Tout éteindre</button></div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { bits: n, valeur: 0, vus: [] };
    c.etat = e;
    const L = n === 4 ? 110 : 60;

    function dessiner() {
      let lampes = "";
      for (let k = n - 1; k >= 0; k--) {
        const x = 30 + (n - 1 - k) * L + L / 2;
        const v = (e.valeur >> k) & 1;
        lampes += `
          <g class="sim-cliquable" data-role="b${k}" tabindex="0" role="button" aria-label="Lampe de poids ${1 << k}" aria-pressed="${!!v}">
            <rect x="${x - L / 2 + 4}" y="10" width="${L - 8}" height="${n === 4 ? 150 : 130}" fill="transparent" />
            <circle cx="${x}" cy="60" r="${n === 4 ? 34 : 22}" class="sim-lampe-bit ${v ? "allume" : ""}" />
            <text x="${x}" y="${n === 4 ? 72 : 68}" text-anchor="middle" class="sim-chiffre-bit">${v}</text>
            <text x="${x}" y="${n === 4 ? 125 : 110}" text-anchor="middle" class="sim-poids">${1 << k}</text>
          </g>`;
      }
      const somme = [];
      for (let k = n - 1; k >= 0; k--) if ((e.valeur >> k) & 1) somme.push(1 << k);
      const W = 60 + n * L;
      scene.innerHTML = `
        <svg viewBox="0 0 ${W} 190" role="img" aria-label="${n} lampes qui forment un nombre en binaire">
          ${lampes}
          <text x="${W / 2}" y="${n === 4 ? 175 : 160}" text-anchor="middle" class="sim-grand">${enBinaire(e.valeur, n)} = ${somme.length ? somme.join(" + ") + (somme.length > 1 ? " = " + e.valeur : "") : "0"}</text>
        </svg>`;
    }
    function maj() {
      vus(e.vus, e.valeur);
      majRangee(cmd, "x", n, e.valeur);
      dessiner();
      msg.textContent = e.valeur === (1 << n) - 1
        ? `Toutes les lampes sont allumées : ${e.valeur}, le plus grand nombre qu'on peut écrire avec ${n} bits. Un de plus, et il faudrait une ${n + 1}e lampe !`
        : `En binaire, ${enBinaire(e.valeur, n)} ; en décimal, ${e.valeur}. On additionne les poids des lampes allumées.`;
    }
    deleguer(scene, Array.from({ length: n }, (_, k) => `b${k}`), (r) => { e.valeur ^= 1 << parseInt(r.slice(1), 10); maj(); });
    brancherRangee(cmd, "x", (k) => { e.valeur ^= 1 << k; maj(); });
    cmd.querySelector('[data-role="plus1"]').addEventListener("click", () => { e.valeur = (e.valeur + 1) % (1 << n); maj(); });
    cmd.querySelector('[data-role="zero"]').addEventListener("click", () => { e.valeur = 0; maj(); });
    maj();
  }

  DEFIS["bin-5"] = (d) => d.sim === "binaire" && d.valeur === 5;
  DEFIS["bin-13"] = (d) => d.sim === "binaire" && d.valeur === 13;
  DEFIS["bin-max"] = (d) => d.sim === "binaire" && d.bits === 4 && d.valeur === 15;
  DEFIS["bin-compte"] = (d) => d.sim === "binaire" && d.bits === 4 && d.vus.length >= 16;
  DEFIS["bin-100"] = (d) => d.sim === "binaire" && d.valeur === 100;

  /* ---------- 8.2 Le demi-additionneur ---------- */

  function simDemiAdd(hote) {
    const c = cadre(
      "Le demi-additionneur",
      "Deux portes suffisent pour additionner deux bits. Change A et B, et lis le résultat : la retenue R et la somme S."
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `<div class="sim-choix">${boutonEntree("A")}${boutonEntree("B")}</div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { a: 0, b: 0, s: 0, r: 0, vus: [] };
    c.etat = e;

    function dessiner() {
      const f = (v) => `sim-fil-logique ${v ? "niveau-1" : "niveau-0"}`;
      scene.innerHTML = `
        <svg viewBox="0 0 520 220" role="img" aria-label="Un OU exclusif et une porte ET qui additionnent A et B">
          <text x="30" y="60" class="sim-nom-entree ${e.a ? "niveau-1" : ""}">A = ${e.a}</text>
          <text x="30" y="110" class="sim-nom-entree ${e.b ? "niveau-1" : ""}">B = ${e.b}</text>
          <path class="${f(e.a)}" d="M90 55 H200 M130 55 V145 H200" />
          <path class="${f(e.b)}" d="M90 105 H180 V85 H200 M160 105 V175 H200" />
          <circle cx="130" cy="55" r="5" class="sim-noeud ${e.a ? "niveau-1" : ""}" />
          <circle cx="160" cy="105" r="5" class="sim-noeud ${e.b ? "niveau-1" : ""}" />
          ${symbolePorte("oux", 250, 70, [e.a, e.b, e.s])}
          ${symbolePorte("et", 250, 160, [e.a, e.b, e.r])}
          <path class="${f(e.s)}" d="M300 70 H383 V82" />
          <path class="${f(e.r)}" d="M300 160 H383 V172" />
          <g transform="translate(390,30)">${dessinLed(0, 0, LEDS.jaune.hex)}</g>
          <g transform="translate(390,120)">${dessinLed(0, 0, LEDS.rouge.hex)}</g>
          <text x="430" y="40" class="sim-nom-entree ${e.s ? "niveau-1" : ""}">S = ${e.s}</text>
          <text x="430" y="58" class="sim-etiquette">somme</text>
          <text x="430" y="130" class="sim-nom-entree ${e.r ? "niveau-1" : ""}">R = ${e.r}</text>
          <text x="430" y="148" class="sim-etiquette">retenue</text>
          <text x="250" y="25" text-anchor="middle" class="sim-etiquette">OU exclusif</text>
          <text x="250" y="210" text-anchor="middle" class="sim-etiquette">ET</text>
        </svg>
        <div class="sim-cote">
          ${tableVerite(["A", "B", "R S"], LIGNES2.map(([a, b]) => [a, b, `${a & b}${a ^ b}`]), e.a * 2 + e.b, e.vus)}
          <p class="sim-legende-table">${e.a} + ${e.b} = ${e.a + e.b}, qui s'écrit <strong>${e.r}${e.s}</strong> en binaire.</p>
        </div>`;
      scene.querySelectorAll(".sim-led").forEach((l, k) => eclairerLed(l, (k === 0 ? e.s : e.r) ? 0.85 : 0));
    }
    function maj() {
      e.s = e.a ^ e.b; e.r = e.a & e.b;
      vus(e.vus, `${e.a}${e.b}`);
      majBoutonEntree(cmd, "A", e.a); majBoutonEntree(cmd, "B", e.b);
      dessiner();
      msg.textContent = e.a && e.b
        ? "1 + 1 = 2, qui s'écrit 10 en binaire : on pose 0 (la somme S) et on retient 1 (la retenue R). Comme 5 + 5 = 10 en décimal !"
        : `${e.a} + ${e.b} = ${e.a + e.b} : pas de retenue. Le OU exclusif donne la somme, la porte ET donne la retenue.${e.vus.length < 4 ? ` (${e.vus.length} ligne${e.vus.length > 1 ? "s" : ""} sur 4)` : ""}`;
    }
    cmd.querySelectorAll("[data-entree]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.entree.toLowerCase(); e[k] ^= 1; maj();
    }));
    maj();
  }

  DEFIS["da-11"] = (d) => d.sim === "demi-add" && d.a === 1 && d.b === 1;
  DEFIS["da-table"] = (d) => d.sim === "demi-add" && d.vus.length === 4;

  /* ---------- 8.3 L'additionneur complet ---------- */

  function simAddComplet(hote) {
    const c = cadre(
      "L'additionneur complet",
      "Trois entrées : A, B et la retenue qui arrive (Re). Deux demi-additionneurs et une porte OU calculent la somme S et la retenue qui part (Rs)."
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `<div class="sim-choix">${boutonEntree("A")}${boutonEntree("B")}${boutonEntree("Re")}</div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { a: 0, b: 0, re: 0, s: 0, rs: 0, vus: [] };
    c.etat = e;

    function dessiner() {
      const f = (v) => `sim-fil-logique ${v ? "niveau-1" : "niveau-0"}`;
      const x1 = e.a ^ e.b, et1 = x1 & e.re, et2 = e.a & e.b;
      const noeud = (x, y, v) => `<circle cx="${x}" cy="${y}" r="5" class="sim-noeud ${v ? "niveau-1" : ""}" />`;
      scene.innerHTML = `
        <svg viewBox="0 0 560 290" role="img" aria-label="Un additionneur complet : deux OU exclusifs, deux portes ET et une porte OU">
          <text x="10" y="50" class="sim-nom-entree ${e.a ? "niveau-1" : ""}">A=${e.a}</text>
          <text x="10" y="80" class="sim-nom-entree ${e.b ? "niveau-1" : ""}">B=${e.b}</text>
          <text x="10" y="155" class="sim-nom-entree ${e.re ? "niveau-1" : ""}">Re=${e.re}</text>
          <path class="${f(e.a)}" d="M60 45 H100 M75 45 V235 H100" />
          <path class="${f(e.b)}" d="M60 75 H100 M88 75 V265 H100" />
          <path class="${f(e.re)}" d="M60 150 H238 V105 H250 M238 150 V195 H250" />
          ${noeud(75, 45, e.a)}${noeud(88, 75, e.b)}${noeud(238, 150, e.re)}
          ${symbolePorte("oux", 150, 60, [e.a, e.b, x1])}
          ${symbolePorte("et", 150, 250, [e.a, e.b, et2])}
          <path class="${f(x1)}" d="M200 60 H222 V75 H250 M222 75 V165 H250" />
          ${noeud(222, 75, x1)}
          ${symbolePorte("oux", 300, 90, [x1, e.re, e.s])}
          ${symbolePorte("et", 300, 180, [x1, e.re, et1])}
          <path class="${f(et1)}" d="M350 180 H368 V200 H380" />
          <path class="${f(et2)}" d="M200 250 H368 V230 H380" />
          ${symbolePorte("ou", 430, 215, [et1, et2, e.rs])}
          <path class="${f(e.s)}" d="M350 90 H480" />
          <path class="${f(e.rs)}" d="M480 215 H490" />
          <text x="488" y="95" class="sim-nom-entree ${e.s ? "niveau-1" : ""}">S=${e.s}</text>
          <text x="494" y="220" class="sim-nom-entree ${e.rs ? "niveau-1" : ""}">Rs=${e.rs}</text>
        </svg>
        <div class="sim-cote">
          ${tableVerite(["A", "B", "Re", "Rs S"], [0, 1, 2, 3, 4, 5, 6, 7].map((v) => { const a = v >> 2, b = (v >> 1) & 1, r = v & 1, t = a + b + r; return [a, b, r, `${t >> 1}${t & 1}`]; }), e.a * 4 + e.b * 2 + e.re, e.vus)}
          <p class="sim-legende-table">${e.a} + ${e.b} + ${e.re} = ${e.a + e.b + e.re} = <strong>${e.rs}${e.s}</strong> en binaire.</p>
        </div>`;
    }
    function maj() {
      const t = e.a + e.b + e.re;
      e.s = t & 1; e.rs = t >> 1;
      vus(e.vus, `${e.a}${e.b}${e.re}`);
      majBoutonEntree(cmd, "A", e.a); majBoutonEntree(cmd, "B", e.b); majBoutonEntree(cmd, "Re", e.re);
      dessiner();
      msg.textContent = t === 3
        ? "1 + 1 + 1 = 3, soit 11 en binaire : on pose 1 et on retient 1. C'est la seule ligne où S et Rs valent 1 tous les deux."
        : `${e.a} + ${e.b} + ${e.re} = ${t}, soit ${e.rs}${e.s} en binaire. (${e.vus.length} ligne${e.vus.length > 1 ? "s" : ""} sur 8 essayée${e.vus.length > 1 ? "s" : ""})`;
    }
    cmd.querySelectorAll("[data-entree]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.entree.toLowerCase(); e[k] ^= 1; maj();
    }));
    maj();
  }

  DEFIS["ac-111"] = (d) => d.sim === "add-complet" && d.a === 1 && d.b === 1 && d.re === 1;
  DEFIS["ac-table"] = (d) => d.sim === "add-complet" && d.vus.length === 8;

  /* ---------- 8.3 L'additionneur 4 bits (74HC283) ---------- */

  function simAdditionneur(hote) {
    const c = cadre(
      "L'additionneur 4 bits",
      "Écris deux nombres en binaire (de 0 à 15). Quatre additionneurs complets, en chaîne, posent l'addition comme toi sur ton cahier."
    );
    const scene = c.querySelector(".sim-scene");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `${rangeeBits("a", 4, "A :")}${rangeeBits("b", 4, "B :")}`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { a: 0, b: 0, somme: 0, deborde: false };
    c.etat = e;

    function dessiner() {
      const ret = [0];
      for (let k = 0; k < 4; k++) ret.push((((e.a >> k) & 1) + ((e.b >> k) & 1) + ret[k]) >> 1);
      const X = (k) => 330 - k * 60; // colonne du bit k
      let s = "";
      for (let k = 0; k < 4; k++) {
        const a = (e.a >> k) & 1, b = (e.b >> k) & 1, r = ret[k], so = (e.somme >> k) & 1;
        s += `
          <text x="${X(k)}" y="20" text-anchor="middle" class="sim-poids">${1 << k}</text>
          <text x="${X(k)}" y="48" text-anchor="middle" class="sim-retenue ${r ? "niveau-1" : ""}">${k === 0 ? "" : r ? "1" : ""}</text>
          <text x="${X(k)}" y="82" text-anchor="middle" class="sim-chiffre ${a ? "niveau-1" : ""}">${a}</text>
          <text x="${X(k)}" y="118" text-anchor="middle" class="sim-chiffre ${b ? "niveau-1" : ""}">${b}</text>
          <text x="${X(k)}" y="168" text-anchor="middle" class="sim-chiffre ${so ? "niveau-1" : ""}">${so}</text>
          <rect x="${X(k) - 26}" y="180" width="52" height="34" rx="6" class="sim-bloc-add" />
          <text x="${X(k)}" y="202" text-anchor="middle" class="sim-etiquette">AC ${k}</text>`;
        if (k < 3) s += `<path class="sim-fil-logique ${ret[k + 1] ? "niveau-1" : "niveau-0"}" d="M${X(k) - 26} 197 H${X(k + 1) + 26}" />`;
      }
      const r4 = ret[4];
      s += `<text x="${X(4)}" y="48" text-anchor="middle" class="sim-retenue ${r4 ? "niveau-1" : ""}">${r4 ? "1" : ""}</text>
        <text x="${X(4)}" y="168" text-anchor="middle" class="sim-chiffre ${r4 ? "niveau-1 deborde" : "eteint"}">${r4}</text>
        <path class="sim-fil-logique ${r4 ? "niveau-1" : "niveau-0"}" d="M${X(3) - 26} 197 H${X(4)} V178" />
        <text x="${X(4)}" y="20" text-anchor="middle" class="sim-poids">16</text>`;
      scene.innerHTML = `
        <svg viewBox="0 0 520 230" role="img" aria-label="L'addition en binaire de ${e.a} et ${e.b}, colonne par colonne, avec les retenues">
          <text x="20" y="48" class="sim-etiquette">retenues</text>
          <text x="20" y="82" class="sim-etiquette">A</text>
          <text x="20" y="118" class="sim-etiquette">+ B</text>
          <line x1="${X(4) - 25}" y1="132" x2="${X(0) + 25}" y2="132" class="sim-trait-addition" />
          <text x="20" y="168" class="sim-etiquette">= S</text>
          ${s}
          <text x="400" y="82" class="sim-grand">${e.a}</text>
          <text x="400" y="118" class="sim-grand">+ ${e.b}</text>
          <text x="400" y="168" class="sim-grand">= ${e.a + e.b}</text>
        </svg>`;
    }
    function maj() {
      e.somme = e.a + e.b;
      e.deborde = e.somme > 15;
      majRangee(cmd, "a", 4, e.a); majRangee(cmd, "b", 4, e.b);
      dessiner();
      msg.textContent = e.deborde
        ? `${e.a} + ${e.b} = ${e.somme} : c'est plus que 15 ! Le résultat ne tient pas sur 4 bits, la dernière retenue sort de l'additionneur (on dit que ça « déborde »). Sans elle, on lirait ${e.somme - 16}.`
        : `${enBinaire(e.a, 4)} + ${enBinaire(e.b, 4)} = ${enBinaire(e.somme, 4)}, soit ${e.a} + ${e.b} = ${e.somme}. Chaque colonne passe sa retenue à sa voisine de gauche.`;
    }
    brancherRangee(cmd, "a", (k) => { e.a ^= 1 << k; maj(); });
    brancherRangee(cmd, "b", (k) => { e.b ^= 1 << k; maj(); });
    maj();
  }

  DEFIS["add-5-3"] = (d) => d.sim === "additionneur" && d.a === 5 && d.b === 3;
  DEFIS["add-deborde"] = (d) => d.sim === "additionneur" && d.deborde;

  /* ---------- 8.4 L'afficheur 7 segments et son décodeur ---------- */

  function simSeptSegments(hote) {
    const c = cadre(
      "L'afficheur 7 segments",
      "À la main : touche les segments pour dessiner un chiffre. Avec le décodeur : donne-lui un nombre en binaire, il allume les bons segments tout seul."
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: "main", t: "à la main" }, { v: "decodeur", t: "avec le décodeur 74HC4511" }], "mode", "Mode :")}
      <div data-role="segs" class="sim-choix"><span class="sim-legende">Segments :</span>${"abcdefg".split("").map((k) => `<button type="button" data-seg="${k}">${k}</button>`).join("")}</div>
      ${rangeeBits("n", 4, "Entrées D C B A :")}`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { mode: hote.dataset.mode || "main", segments: "", valeur: 0, chiffre: null };
    c.etat = e;

    function dessiner() {
      const allumes = e.mode === "main" ? e.segments : e.valeur <= 9 ? CHIFFRES_4511[e.valeur] : "";
      const puce = e.mode === "decodeur" ? `
          <rect x="40" y="40" width="120" height="150" rx="6" class="sim-puce" />
          <text x="100" y="105" text-anchor="middle" class="sim-blanc">74HC4511</text>
          <text x="100" y="125" text-anchor="middle" class="sim-blanc petit">décodeur</text>
          ${[3, 2, 1, 0].map((k, i) => `<text x="12" y="${70 + i * 30}" class="sim-nom-entree petit ${(e.valeur >> k) & 1 ? "niveau-1" : ""}">${"ABCD"[k]}=${(e.valeur >> k) & 1}</text><path class="sim-fil-logique ${(e.valeur >> k) & 1 ? "niveau-1" : "niveau-0"}" d="M30 ${75 + i * 30} H40" />`).join("")}
          ${"abcdefg".split("").map((k, i) => `<path class="sim-fil-logique ${allumes.includes(k) ? "niveau-1" : "niveau-0"}" d="M160 ${55 + i * 20} H${200 + i * 4}" /><text x="166" y="${52 + i * 20}" class="sim-7s-lettre">${k}</text>`).join("")}` : "";
      scene.innerHTML = `
        <svg viewBox="0 0 ${e.mode === "decodeur" ? 380 : 220} 230" role="img" aria-label="Un afficheur 7 segments${e.mode === "decodeur" ? " commandé par un décodeur" : ""}">
          ${puce}
          ${afficheur7(e.mode === "decodeur" ? 300 : 110, 115, allumes, e.mode === "main")}
        </svg>`;
    }
    function maj() {
      const tri = (s) => s.split("").sort().join("");
      e.segments = tri(e.segments);
      e.chiffre = null;
      if (e.mode === "main") {
        for (const [ch, s] of Object.entries(CHIFFRES)) if (tri(s) === e.segments) e.chiffre = +ch;
        if (e.chiffre === null && e.segments === tri(CHIFFRES_4511[6])) e.chiffre = 6;
        if (e.chiffre === null && e.segments === tri(CHIFFRES_4511[9])) e.chiffre = 9;
      } else if (e.valeur <= 9) e.chiffre = e.valeur;
      activer(cmd, "mode", e.mode);
      cmd.querySelector('[data-role="segs"]').hidden = e.mode !== "main";
      cmd.querySelector('[data-rangee="n"]').hidden = e.mode !== "decodeur";
      cmd.querySelectorAll("[data-seg]").forEach((b) => { const on = e.segments.includes(b.dataset.seg); b.classList.toggle("actif", on); b.setAttribute("aria-pressed", on); });
      majRangee(cmd, "n", 4, e.valeur);
      dessiner();
      if (e.mode === "main") {
        msg.textContent = !e.segments
          ? "Tous les segments sont éteints. Chacun est une LED allongée, nommée par une lettre de a à g."
          : e.chiffre !== null
            ? `Segments ${e.segments.split("").join(", ")} : on lit le chiffre ${e.chiffre} !`
            : `Segments ${e.segments.split("").join(", ")} : ce n'est pas (encore) un chiffre.`;
      } else {
        msg.textContent = e.valeur <= 9
          ? `Entrées ${enBinaire(e.valeur, 4)} = ${e.valeur}. Le décodeur allume les segments ${CHIFFRES_4511[e.valeur].split("").join(", ")}.`
          : `Entrées ${enBinaire(e.valeur, 4)} = ${e.valeur} : ce n'est pas un chiffre de 0 à 9 ! La 74HC4511 ne sait pas l'afficher, alors elle éteint tout.`;
      }
    }
    deleguer(scene, "abcdefg".split("").map((k) => `seg-${k}`), (r) => {
      const k = r.slice(4);
      e.segments = e.segments.includes(k) ? e.segments.replace(k, "") : e.segments + k;
      maj();
    });
    cmd.querySelectorAll("[data-seg]").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.seg;
      e.segments = e.segments.includes(k) ? e.segments.replace(k, "") : e.segments + k;
      maj();
    }));
    cmd.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { e.mode = b.dataset.mode; maj(); }));
    brancherRangee(cmd, "n", (k) => { e.valeur ^= 1 << k; maj(); });
    maj();
  }

  DEFIS["7s-trois"] = (d) => d.sim === "sept-segments" && d.mode === "main" && d.chiffre === 3;
  DEFIS["7s-huit"] = (d) => d.sim === "sept-segments" && d.mode === "main" && d.chiffre === 8;
  DEFIS["7s-sept"] = (d) => d.sim === "sept-segments" && d.mode === "decodeur" && d.valeur === 7;
  DEFIS["7s-blanc"] = (d) => d.sim === "sept-segments" && d.mode === "decodeur" && d.valeur > 9;

  /* ---------- Bilan 8 : la calculatrice (additionneur + décodeur + afficheur) ---------- */

  function simCalculatrice(hote) {
    const c = cadre(
      "La calculatrice faite main",
      "Deux nombres en binaire entrent dans l'additionneur 74HC283 ; sa sortie passe dans le décodeur 74HC4511, qui allume l'afficheur."
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `${rangeeBits("a", 4, "A :")}${rangeeBits("b", 4, "B :")}`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { a: 0, b: 0, somme: 0, affiche: 0 };
    c.etat = e;

    function dessiner() {
      const s4 = e.somme & 15, r4 = e.somme >> 4;
      const allumes = !r4 && s4 <= 9 ? CHIFFRES_4511[s4] : "";
      scene.innerHTML = `
        <svg viewBox="0 0 520 210" role="img" aria-label="Additionneur, décodeur et afficheur : ${e.a} + ${e.b}">
          <text x="10" y="60" class="sim-nom-entree">A = ${enBinaire(e.a, 4)}</text>
          <text x="10" y="150" class="sim-nom-entree">B = ${enBinaire(e.b, 4)}</text>
          <path class="sim-fil-logique ${e.a ? "niveau-1" : "niveau-0"}" d="M110 55 H150" />
          <path class="sim-fil-logique ${e.b ? "niveau-1" : "niveau-0"}" d="M110 145 H150" />
          <rect x="150" y="30" width="90" height="140" rx="6" class="sim-puce" />
          <text x="195" y="95" text-anchor="middle" class="sim-blanc">74HC283</text>
          <text x="195" y="113" text-anchor="middle" class="sim-blanc petit">additionneur</text>
          <path class="sim-fil-logique ${s4 ? "niveau-1" : "niveau-0"}" d="M240 100 H280" />
          <text x="260" y="92" text-anchor="middle" class="sim-etiquette">${enBinaire(s4, 4)}</text>
          <path class="sim-fil-logique ${r4 ? "niveau-1" : "niveau-0"}" d="M195 170 V195 H300" />
          <text x="305" y="199" class="sim-etiquette ${r4 ? "alerte" : ""}">retenue ${r4}</text>
          <rect x="280" y="45" width="90" height="110" rx="6" class="sim-puce" />
          <text x="325" y="95" text-anchor="middle" class="sim-blanc">74HC4511</text>
          <text x="325" y="113" text-anchor="middle" class="sim-blanc petit">décodeur</text>
          <path class="sim-fil-logique ${allumes ? "niveau-1" : "niveau-0"}" d="M370 100 H395" />
          ${afficheur7(450, 95, allumes, false)}
        </svg>`;
    }
    function maj() {
      e.somme = e.a + e.b;
      e.affiche = e.somme <= 9 ? e.somme : -1;
      majRangee(cmd, "a", 4, e.a); majRangee(cmd, "b", 4, e.b);
      dessiner();
      msg.textContent = e.somme <= 9
        ? `${e.a} + ${e.b} = ${e.somme}. L'additionneur sort ${enBinaire(e.somme, 4)}, le décodeur en fait un ${e.somme} sur l'afficheur.`
        : `${e.a} + ${e.b} = ${e.somme} : deux chiffres ! Notre afficheur n'en a qu'un, et le décodeur ne sait afficher que 0 à 9 : il éteint tout. Pour aller plus loin, il faudrait un deuxième afficheur… et un peu plus de logique.`;
    }
    brancherRangee(cmd, "a", (k) => { e.a ^= 1 << k; maj(); });
    brancherRangee(cmd, "b", (k) => { e.b ^= 1 << k; maj(); });
    maj();
  }

  DEFIS["calc-4-5"] = (d) => d.sim === "calculatrice" && d.a === 4 && d.b === 5;
  DEFIS["calc-trop"] = (d) => d.sim === "calculatrice" && d.somme > 9;


  /* =====================================================================
   * Module 9 · La mémoire
   * ===================================================================== */

  /* Chronogramme : des lignes de signaux 0/1 au cours du temps (fenêtre de `duree` s) */
  function chronogramme(x0, y0, l, hLigne, noms, histo, t, duree) {
    let s = "";
    noms.forEach((nom, k) => {
      const yb = y0 + k * hLigne + hLigne - 6, yh = y0 + k * hLigne + 8;
      const X = (tt) => x0 + (l * (tt - t + duree)) / duree;
      let pts = [];
      let prec = null;
      histo.forEach((h) => {
        const x = Math.max(x0, X(h.t));
        const y = h.v[k] ? yh : yb;
        if (prec !== null && prec !== y) pts.push(`${x.toFixed(1)},${prec}`);
        pts.push(`${x.toFixed(1)},${y}`);
        prec = y;
      });
      if (prec !== null) pts.push(`${x0 + l},${prec}`);
      s += `<text x="${x0 - 8}" y="${yb - 2}" text-anchor="end" class="sim-etiquette">${nom}</text>
        <line x1="${x0}" y1="${yb}" x2="${x0 + l}" y2="${yb}" class="sim-grille" />
        <polyline points="${pts.join(" ")}" class="sim-trace-logique" />`;
    });
    return s;
  }
  function noter(histo, t, v, duree) {
    const der = histo[histo.length - 1];
    if (!der || der.v.join() !== v.join()) histo.push({ t, v: v.slice() });
    while (histo.length > 2 && histo[1].t < t - duree) histo.shift();
  }

  /* Bouton qu'on « appuie » un court instant (clic, doigt ou clavier) */
  function impulsion(bouton, duree, debut, fin) {
    bouton.addEventListener("click", () => {
      if (bouton.classList.contains("appuye")) return;
      bouton.classList.add("appuye");
      debut();
      setTimeout(() => { bouton.classList.remove("appuye"); fin(); }, duree);
    });
  }

  /* ---------- 9.1 La bascule RS (deux portes NON-OU qui se tiennent) ---------- */

  function simBasculeRS(hote) {
    const c = cadre(
      "La bascule RS",
      "Appuie un instant sur S (mise à 1) ou sur R (remise à 0), puis lâche. La LED se souvient-elle ?"
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `<div class="sim-choix">
        <button type="button" class="sim-poussoir" data-role="s">S · mise à 1</button>
        <button type="button" class="sim-poussoir" data-role="r">R · remise à 0</button>
        <button type="button" class="sim-poussoir" data-role="sr">Les deux en même temps</button>
      </div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { s: 0, r: 0, q: 0, qb: 1, deux: false, fois: 0 };
    c.etat = e;

    function stabiliser() {
      for (let k = 0; k < 4; k++) {
        e.q = +!(e.r || e.qb);
        e.qb = +!(e.s || e.q);
      }
    }
    function dessiner() {
      const f = (v) => `sim-fil-logique ${v ? "niveau-1" : "niveau-0"}`;
      scene.innerHTML = `
        <svg viewBox="0 0 480 250" role="img" aria-label="Deux portes NON-OU qui se tiennent par la main : une bascule RS">
          <text x="10" y="60" class="sim-nom-entree ${e.r ? "niveau-1" : ""}">R=${e.r}</text>
          <text x="10" y="210" class="sim-nom-entree ${e.s ? "niveau-1" : ""}">S=${e.s}</text>
          <path class="${f(e.r)}" d="M60 55 H170" />
          <path class="${f(e.s)}" d="M60 205 H170" />
          <path class="${f(e.q)}" d="M270 70 H390 M300 70 V120 H150 V175 H170" />
          <path class="${f(e.qb)}" d="M270 190 H340 M310 190 V140 H140 V85 H170" />
          <circle cx="300" cy="70" r="5" class="sim-noeud ${e.q ? "niveau-1" : ""}" />
          <circle cx="310" cy="190" r="5" class="sim-noeud ${e.qb ? "niveau-1" : ""}" />
          ${symbolePorte("nonou", 220, 70, [e.r, e.qb, e.q])}
          ${symbolePorte("nonou", 220, 190, [e.q, e.s, e.qb])}
          <path class="${f(e.q)}" d="M390 70 H413 V82" />
          <g transform="translate(420,30)">${dessinLed(0, 0, LEDS.rouge.hex)}</g>
          <text x="352" y="60" class="sim-nom-entree ${e.q ? "niveau-1" : ""}">Q=${e.q}</text>
          <text x="346" y="195" class="sim-nom-entree ${e.qb ? "niveau-1" : ""}">Q̄=${e.qb}</text>
        </svg>`;
      eclairerLed(scene.querySelector(".sim-led"), e.q ? 0.9 : 0);
    }
    function maj(texte) {
      dessiner();
      if (texte) { msg.textContent = texte; return; }
      if (e.s && e.r) msg.textContent = "S et R appuyés ensemble : les deux portes reçoivent un 1, Q et Q̄ valent 0 tous les deux. C'est l'état « interdit » : Q̄ devrait être l'inverse de Q !";
      else if (e.s) msg.textContent = "S appuyé : la porte du bas donne Q̄ = 0, donc la porte du haut reçoit deux 0 et donne Q = 1.";
      else if (e.r) msg.textContent = "R appuyé : la porte du haut reçoit un 1, elle donne Q = 0. La LED s'éteint.";
      else msg.textContent = e.q
        ? "Les boutons sont relâchés… et la LED reste allumée ! Q = 1 revient sur la porte du bas, qui garde Q̄ = 0, qui garde Q = 1. La bascule se souvient."
        : "Les boutons sont relâchés et la LED reste éteinte : la bascule se souvient qu'on l'a remise à 0.";
    }
    const b = (r) => cmd.querySelector(`[data-role="${r}"]`);
    impulsion(b("s"), 500, () => { e.s = 1; e.deux = false; stabiliser(); maj(); }, () => { e.s = 0; stabiliser(); if (e.q) e.fois++; maj(); });
    impulsion(b("r"), 500, () => { e.r = 1; e.deux = false; stabiliser(); maj(); }, () => { e.r = 0; stabiliser(); maj(); });
    impulsion(b("sr"), 700, () => { e.s = 1; e.r = 1; e.deux = true; stabiliser(); maj(); }, () => {
      e.s = 0; e.r = 0;
      // les deux portes repartent en même temps : la plus rapide gagne, au hasard
      if (Math.random() < 0.5) { e.q = 1; e.qb = 0; } else { e.q = 0; e.qb = 1; }
      maj(`On lâche les deux en même temps… et la bascule tombe au hasard sur Q = ${e.q}. Les deux portes ont fait la course, et on ne sait pas laquelle gagne. C'est pour ça qu'on n'appuie jamais sur S et R ensemble.`);
    });
    stabiliser();
    maj();
  }

  DEFIS["rs-allume"] = (d) => d.sim === "bascule-rs" && d.q === 1 && !d.s && !d.r && !d.deux;
  DEFIS["rs-eteint"] = (d, m) => {
    if (d.sim !== "bascule-rs") return false;
    if (d.q === 1 && !d.s) m.allume = true;
    return !!m.allume && d.q === 0 && !d.s && !d.r && !d.deux;
  };
  DEFIS["rs-deux"] = (d) => d.sim === "bascule-rs" && d.deux;

  /* ---------- 9.2 L'horloge : un 555 en astable ---------- */

  function simHorloge(hote) {
    const c = cadre(
      "L'horloge du circuit",
      "Le 555 fait clignoter la LED tout seul. Change la résistance R2 et le condensateur C : l'horloge bat plus vite ou plus lentement."
    );
    const scene = c.querySelector(".sim-scene");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: 10000, t: "10 kΩ" }, { v: 47000, t: "47 kΩ" }, { v: 100000, t: "100 kΩ" }], "r2", "R2 :")}
      ${boutonsChoix([{ v: 1e-6, t: "1 µF" }, { v: 10e-6, t: "10 µF" }, { v: 22e-6, t: "22 µF" }], "cap", "C :")}`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { r2: 47000, cap: 10e-6, f: 0, sortie: 0, tops: 0 };
    c.etat = e;
    const R1 = 1000;
    let t = 0, phase = 0;
    const histo = [];
    const DUREE = 6;

    scene.innerHTML = `
      <svg viewBox="0 0 520 250" role="img" aria-label="Un circuit 555 qui fait clignoter une LED, et la courbe de sa sortie">
        <rect x="40" y="30" width="110" height="110" rx="6" class="sim-puce" />
        <text x="95" y="80" text-anchor="middle" class="sim-blanc">555</text>
        <text x="95" y="100" text-anchor="middle" class="sim-blanc petit">horloge</text>
        <text x="40" y="158" class="sim-etiquette">R1 = 1 kΩ, <tspan data-role="txt"></tspan></text>
        <path class="sim-fil-logique niveau-0" data-role="fs" d="M150 85 H200" />
        ${dessinResistance(245, 85)}
        <text x="245" y="70" text-anchor="middle" class="sim-etiquette">1 kΩ</text>
        <path class="sim-fil" d="M290 85 H303 V122" />
        <g transform="translate(310,70)">${dessinLed(0, 0, LEDS.verte.hex)}</g>
        <text x="370" y="70" class="sim-grand" data-role="f"></text>
        <text x="370" y="92" class="sim-etiquette">tops par seconde</text>
        <text x="370" y="125" class="sim-etiquette" data-role="tops"></text>
        <g data-role="chrono"></g>
      </svg>`;
    const svg = scene.querySelector("svg");
    const led = svg.querySelector(".sim-led");

    function regler() {
      e.f = 1.44 / ((R1 + 2 * e.r2) * e.cap);
      activer(cmd, "r2", e.r2);
      activer(cmd, "cap", e.cap);
      svg.querySelector('[data-role="f"]').textContent = `${S.fmtCourt(e.f)} Hz`;
      svg.querySelector('[data-role="txt"]').textContent = `R2 ${S.ohms(e.r2)}, C ${S.fmtCourt(e.cap * 1e6)} µF`;
      msg.textContent = e.f < 1
        ? `Environ ${S.fmtCourt(e.f)} top par seconde : une horloge tranquille, on a le temps de compter. f = 1,44 ÷ ((R1 + 2 × R2) × C).`
        : e.f > 5
          ? `Environ ${S.fmtCourt(e.f)} tops par seconde : la LED clignote très vite. Une puce comme la Pico bat 125 millions de fois par seconde !`
          : `Environ ${S.fmtCourt(e.f)} tops par seconde. Plus R2 ou C sont grands, plus le condensateur met de temps à se remplir et à se vider (module 4), plus l'horloge est lente.`;
    }
    boucle((dt) => {
      t += dt;
      const periode = 1 / e.f;
      const haut = (R1 + e.r2) / (R1 + 2 * e.r2); // part du temps où la sortie est à 1
      phase = (phase + dt / periode) % 1;
      const s = phase < haut ? 1 : 0;
      if (s && !e.sortie) e.tops++;
      if (s !== e.sortie) {
        e.sortie = s;
        eclairerLed(led, s ? 0.9 : 0);
        const fs = svg.querySelector('[data-role="fs"]');
        fs.classList.toggle("niveau-1", !!s); fs.classList.toggle("niveau-0", !s);
        svg.querySelector('[data-role="tops"]').textContent = `${e.tops} top${e.tops > 1 ? "s" : ""} depuis le début`;
      }
      noter(histo, t, [s], DUREE);
      svg.querySelector('[data-role="chrono"]').innerHTML = chronogramme(70, 180, 430, 60, ["sortie"], histo, t, DUREE);
    });
    cmd.querySelectorAll("[data-r2]").forEach((b) => b.addEventListener("click", () => { e.r2 = +b.dataset.r2; regler(); }));
    cmd.querySelectorAll("[data-cap]").forEach((b) => b.addEventListener("click", () => { e.cap = +b.dataset.cap; regler(); }));
    regler();
  }

  DEFIS["h-lent"] = (d) => d.sim === "horloge" && d.f < 1;
  DEFIS["h-rapide"] = (d) => d.sim === "horloge" && d.f > 5;

  /* ---------- 9.3 La bascule D et le registre ---------- */

  function simBasculeD(hote) {
    const n = parseInt(hote.dataset.bits || "1", 10);
    const registre = n > 1;
    const c = cadre(
      registre ? "Le registre 4 bits" : "La bascule D",
      registre
        ? "Prépare un nombre sur les entrées D, puis donne un top d'horloge : le registre le copie et le garde, même si les entrées changent ensuite."
        : "Choisis D, puis donne un top d'horloge. Q ne copie D qu'au moment du top, et le garde jusqu'au top suivant."
    );
    const scene = c.querySelector(".sim-scene");
    if (!registre) scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `${registre ? rangeeBits("d", 4, "Entrées D :") : `<div class="sim-choix">${boutonEntree("D")}</div>`}
      <div class="sim-choix"><button type="button" class="sim-poussoir" data-role="clk">⏱ Top d'horloge</button></div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { d: 0, q: 0, clk: 0, tops: 0 };
    c.etat = e;
    let t = 0;
    const histo = [];
    const DUREE = 8;
    let attente = 0;

    function dessiner() {
      if (registre) {
        let s = "";
        for (let k = 3; k >= 0; k--) {
          const x = 70 + (3 - k) * 110;
          const dv = (e.d >> k) & 1, qv = (e.q >> k) & 1;
          s += `
            <text x="${x}" y="25" text-anchor="middle" class="sim-poids">${1 << k}</text>
            <text x="${x}" y="52" text-anchor="middle" class="sim-nom-entree ${dv ? "niveau-1" : ""}">D=${dv}</text>
            <path class="sim-fil-logique ${dv ? "niveau-1" : "niveau-0"}" d="M${x} 60 V80" />
            <rect x="${x - 38}" y="80" width="76" height="56" rx="6" class="sim-bloc-add" />
            <text x="${x}" y="113" text-anchor="middle" class="sim-etiquette">bascule</text>
            <path class="sim-fil-logique ${qv ? "niveau-1" : "niveau-0"}" d="M${x} 136 V160" />
            <circle cx="${x}" cy="180" r="20" class="sim-lampe-bit ${qv ? "allume" : ""}" />
            <text x="${x}" y="188" text-anchor="middle" class="sim-chiffre-bit petit">${qv}</text>`;
        }
        scene.innerHTML = `
          <svg viewBox="0 0 480 240" role="img" aria-label="Quatre bascules D qui forment un registre">
            <path class="sim-fil-logique ${e.clk ? "niveau-1" : "niveau-0"}" d="M20 108 H442" />
            <text x="20" y="100" class="sim-etiquette">horloge</text>
            ${s}
            <text x="240" y="232" text-anchor="middle" class="sim-grand">mémoire : ${enBinaire(e.q, 4)} = ${e.q}</text>
          </svg>`;
        return;
      }
      scene.innerHTML = `
        <svg viewBox="0 0 520 300" role="img" aria-label="Une bascule D, son horloge et le chronogramme de D, de l'horloge et de Q">
          <text x="30" y="60" class="sim-nom-entree ${e.d ? "niveau-1" : ""}">D=${e.d}</text>
          <text x="30" y="110" class="sim-nom-entree ${e.clk ? "niveau-1" : ""}">⏱=${e.clk}</text>
          <path class="sim-fil-logique ${e.d ? "niveau-1" : "niveau-0"}" d="M95 55 H160" />
          <path class="sim-fil-logique ${e.clk ? "niveau-1" : "niveau-0"}" d="M95 105 H160" />
          <rect x="160" y="30" width="110" height="100" rx="6" class="sim-bloc-add" />
          <text x="172" y="60" class="sim-etiquette">D</text>
          <path d="M160 96 l12 9 l-12 9" class="sim-porte-trait" />
          <text x="258" y="60" text-anchor="end" class="sim-etiquette">Q</text>
          <text x="215" y="100" text-anchor="middle" class="sim-etiquette">bascule D</text>
          <path class="sim-fil-logique ${e.q ? "niveau-1" : "niveau-0"}" d="M270 55 H353 V67" />
          <g transform="translate(360,15)">${dessinLed(0, 0, LEDS.rouge.hex)}</g>
          <text x="400" y="60" class="sim-nom-entree ${e.q ? "niveau-1" : ""}">Q=${e.q}</text>
          ${chronogramme(70, 160, 430, 45, ["D", "⏱", "Q"], histo, t, DUREE)}
        </svg>`;
      eclairerLed(scene.querySelector(".sim-led"), e.q ? 0.9 : 0);
    }
    function maj(texte) {
      if (registre) majRangee(cmd, "d", 4, e.d); else majBoutonEntree(cmd, "D", e.d);
      dessiner();
      if (texte) msg.textContent = texte;
    }
    boucle((dt) => {
      t += dt;
      if (registre) return;
      noter(histo, t, [e.d, e.clk, e.q], DUREE);
      attente -= dt;
      if (attente <= 0) { attente = 0.05; dessiner(); }
    });
    if (registre) brancherRangee(cmd, "d", (k) => {
      e.d ^= 1 << k;
      maj(e.d === e.q ? "Les entrées et la mémoire sont pareilles." : `Les entrées valent ${enBinaire(e.d, 4)}, mais la mémoire garde ${enBinaire(e.q, 4)} : sans top d'horloge, le registre ne bouge pas.`);
    });
    else cmd.querySelector('[data-entree="D"]').addEventListener("click", () => {
      e.d ^= 1;
      maj(e.d === e.q ? `D = ${e.d}, Q = ${e.q} : pareil.` : `D passe à ${e.d}, mais Q reste à ${e.q} : sans top d'horloge, la bascule ne regarde pas D.`);
    });
    impulsion(cmd.querySelector('[data-role="clk"]'), 350, () => {
      e.clk = 1; e.tops++;
      const avant = e.q;
      e.q = e.d;
      maj(registre
        ? `Top ! Le registre copie ${enBinaire(e.d, 4)} (${e.d}) et le garde.`
        : `Top ! Au moment où l'horloge monte, Q copie D : Q = ${e.q}.${avant === e.q ? " (Il valait déjà " + avant + ".)" : ""}`);
    }, () => { e.clk = 0; maj(); });
    maj(registre ? "La mémoire vaut 0000. Prépare un nombre sur les entrées, puis donne un top." : "D = 0, Q = 0. Change D, puis donne un top d'horloge.");
  }

  DEFIS["d-capture"] = (d) => d.sim === "bascule-d" && d.q === 1 && d.tops > 0;
  DEFIS["d-garde"] = (d, m) => {
    if (d.sim !== "bascule-d") return false;
    if (d.q === 1 && d.tops > 0) m.un = true;
    return !!m.un && d.q === 1 && d.d === 0;
  };
  DEFIS["reg-10"] = (d) => d.sim === "bascule-d" && d.q === 10;
  DEFIS["reg-garde"] = (d) => d.sim === "bascule-d" && d.q === 10 && d.d !== 10;

  /* ---------- 9.4 Le compteur (74HC393), et sa remise à zéro à 10 ---------- */

  function simCompteur(hote) {
    const afficheur = hote.dataset.afficheur === "oui";
    const c = cadre(
      afficheur ? "Le compteur qui avance tout seul" : "Le compteur binaire",
      afficheur
        ? "Une horloge, un compteur, un décodeur, un afficheur. Lance l'horloge et regarde compter. Et si le compteur revenait à 0 après 9 ?"
        : "Chaque top d'horloge ajoute 1. Regarde les bits : chacun bascule deux fois moins souvent que son voisin de droite."
    );
    const scene = c.querySelector(".sim-scene");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <div class="sim-choix">
        <button type="button" class="sim-poussoir" data-role="clk">⏱ Top à la main</button>
        <button type="button" data-role="auto">▶ Horloge automatique</button>
        <button type="button" data-role="raz">↺ Remise à zéro</button>
      </div>
      ${afficheur
        ? boutonsChoix([{ v: "non", t: "compter jusqu'à 15" }, { v: "oui", t: "revenir à 0 après 9" }], "dec", "Le compteur :")
        : boutonsChoix([{ v: "propre", t: "bouton anti-rebond" }, { v: "rebond", t: "bouton ordinaire" }], "bouton", "Le bouton du top :")}`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { valeur: 0, tops: 0, auto: false, dec: "non", bouton: "propre", tour: false, rebond: false, apres9: false };
    c.etat = e;
    let t = 0, phase = 0, clk = 0, attente = 0;
    const histo = [];
    const DUREE = 8;

    function avancer(source) {
      e.tops++;
      const avant = e.valeur;
      e.valeur = (e.valeur + 1) % 16;
      let texte = "";
      if (afficheur && e.dec === "oui" && e.valeur === 10) {
        e.valeur = 0;
        e.apres9 = true;
        texte = "9 + 1 = 10 = 1010 : les bits de 8 et de 2 valent 1 en même temps. La porte ET le voit, et remet aussitôt le compteur à 0. Un compteur décimal !";
      } else if (avant === 15) {
        e.tour = true;
        texte = "15 + 1 = 16… qui ne tient pas sur 4 bits : le compteur repart de 0, comme un compteur kilométrique qui fait le tour.";
      } else if (afficheur && e.valeur > 9) texte = `${e.valeur} = ${enBinaire(e.valeur, 4)} : le décodeur ne sait pas l'afficher, l'afficheur s'éteint. Il faudrait revenir à 0 après 9…`;
      else texte = `${source === "rebond" ? "" : "Top ! "}${avant} + 1 = ${e.valeur}, soit ${enBinaire(e.valeur, 4)}.`;
      return texte;
    }

    function dessiner() {
      let s = "";
      for (let k = 3; k >= 0; k--) {
        const x = 60 + (3 - k) * 75;
        const v = (e.valeur >> k) & 1;
        s += `<circle cx="${x}" cy="50" r="24" class="sim-lampe-bit ${v ? "allume" : ""}" />
          <text x="${x}" y="59" text-anchor="middle" class="sim-chiffre-bit petit">${v}</text>
          <text x="${x}" y="95" text-anchor="middle" class="sim-poids">${1 << k}</text>`;
      }
      const allumes = e.valeur <= 9 ? CHIFFRES_4511[e.valeur] : "";
      scene.innerHTML = `
        <svg viewBox="0 0 520 ${afficheur ? 140 : 330}" role="img" aria-label="Un compteur 4 bits${afficheur ? " et son afficheur" : ", avec le chronogramme de l'horloge et des bits"}">
          ${s}
          <text x="${afficheur ? 330 : 400}" y="62" text-anchor="middle" class="sim-grand">= ${e.valeur}</text>
          ${afficheur ? afficheur7(450, 70, allumes, false).replace('translate(450,70)', 'translate(450,70) scale(0.85)') : chronogramme(70, 120, 430, 40, ["⏱", "1", "2", "4", "8"], histo, t, DUREE)}
        </svg>`;
    }
    function maj(texte) {
      activer(cmd, "dec", e.dec);
      activer(cmd, "bouton", e.bouton);
      cmd.querySelector('[data-role="auto"]').textContent = e.auto ? "⏸ Arrêter l'horloge" : "▶ Horloge automatique";
      dessiner();
      if (texte) msg.textContent = texte;
    }
    boucle((dt) => {
      t += dt;
      if (e.auto) {
        phase += dt * 2.5;
        if (phase >= 1) phase -= 1;
        const n = phase < 0.5 ? 1 : 0;
        if (n && !clk) { clk = 1; maj(avancer("auto")); } else if (!n && clk) { clk = 0; }
      }
      noter(histo, t, [clk, e.valeur & 1, (e.valeur >> 1) & 1, (e.valeur >> 2) & 1, (e.valeur >> 3) & 1], DUREE);
      attente -= dt;
      if (!afficheur && attente <= 0) { attente = 0.05; dessiner(); }
    });
    impulsion(cmd.querySelector('[data-role="clk"]'), 250, () => {
      clk = 1;
      let texte = avancer("main");
      if (e.bouton === "rebond") {
        const extra = 1 + Math.floor(Math.random() * 3);
        for (let k = 0; k < extra; k++) avancer("rebond");
        e.rebond = true;
        texte = `Un seul appui… et le compteur a avancé de ${extra + 1} ! Le contact du bouton a « rebondi » : en se fermant, il a fait plusieurs tops en quelques millisecondes. Le compteur, très rapide, les a tous comptés.`;
      }
      maj(texte);
    }, () => { clk = 0; maj(); });
    cmd.querySelector('[data-role="auto"]').addEventListener("click", () => { e.auto = !e.auto; maj(e.auto ? "L'horloge tourne : 2,5 tops par seconde." : "Horloge arrêtée."); });
    cmd.querySelector('[data-role="raz"]').addEventListener("click", () => { e.valeur = 0; maj("Remise à zéro : tous les bits à 0."); });
    cmd.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => { e.dec = b.dataset.dec; maj(e.dec === "oui" ? "Une porte ET surveille les bits de 8 et de 2. Quand les deux valent 1 (c'est 10), elle remet le compteur à zéro." : "Le compteur va jusqu'à 15."); }));
    cmd.querySelectorAll("[data-bouton]").forEach((b) => b.addEventListener("click", () => { e.bouton = b.dataset.bouton; maj(); }));
    maj(afficheur ? "Lance l'horloge, ou donne des tops à la main." : "Le compteur vaut 0. Donne des tops, à la main ou avec l'horloge.");
  }

  DEFIS["cpt-5"] = (d) => d.sim === "compteur" && d.valeur === 5;
  DEFIS["cpt-tour"] = (d) => d.sim === "compteur" && d.tour;
  DEFIS["cpt-rebond"] = (d) => d.sim === "compteur" && d.rebond;
  DEFIS["cpt-decimal"] = (d) => d.sim === "compteur" && d.apres9;


  /* =====================================================================
   * Module 10 · Un mini processeur 4 bits
   * ===================================================================== */

  /* Le jeu d'instructions : 4 bits de code, 4 bits d'adresse ou de nombre */
  const INSTR = {
    0: { m: "NOP", x: "ne rien faire (ou simple nombre rangé là)" },
    1: { m: "LDA", x: "charger dans A le nombre de la case n" },
    2: { m: "ADD", x: "ajouter à A le nombre de la case n" },
    3: { m: "SUB", x: "retirer à A le nombre de la case n" },
    4: { m: "STA", x: "ranger A dans la case n" },
    5: { m: "LDI", x: "mettre le nombre n dans A" },
    6: { m: "JMP", x: "sauter à la case n" },
    7: { m: "JC", x: "sauter à la case n s'il y a eu une retenue" },
    8: { m: "JZ", x: "sauter à la case n si A vaut 0" },
    14: { m: "OUT", x: "copier A sur l'afficheur" },
    15: { m: "HLT", x: "arrêter le processeur" },
  };
  const SANS_ARG = [14, 15];
  const oct = (op, n) => ((op & 15) << 4) | (n & 15);

  const PROGRAMMES = {
    addition: { nom: "Addition", code: [[1, 14], [2, 15], [14, 0], [15, 0]], donnees: { 14: 3, 15: 4 } },
    compter: { nom: "Compter", code: [[5, 0], [14, 0], [2, 15], [6, 1]], donnees: { 15: 1 } },
    blink: { nom: "Blink", code: [[5, 1], [14, 0], [5, 0], [14, 0], [6, 0]], donnees: {} },
    rebours: { nom: "Compte à rebours", code: [[5, 9], [14, 0], [3, 15], [8, 5], [6, 1], [14, 0], [15, 0]], donnees: { 15: 1 } },
    libre: { nom: "Page blanche", code: [], donnees: {} },
  };

  function simCpu(hote) {
    const liste = (hote.dataset.programmes || "addition").split(/\s+/);
    const c = cadre(
      "Le mini-processeur 4 bits",
      "Le programme est rangé dans la mémoire, à gauche. Avance phase par phase (chercher, décoder, exécuter), ou lance le processeur."
    );
    const scene = c.querySelector(".sim-scene");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${liste.length > 1 ? boutonsChoix(liste.map((p) => ({ v: p, t: PROGRAMMES[p].nom })), "prog", "Programme :") : ""}
      <div class="sim-choix">
        <button type="button" data-role="phase">⏭ Phase suivante</button>
        <button type="button" data-role="instr">⏩ Instruction suivante</button>
        <button type="button" data-role="run">▶ Lancer</button>
        <button type="button" data-role="reset">↺ Redémarrer</button>
      </div>
      ${boutonsChoix([{ v: "lent", t: "lent" }, { v: "rapide", t: "rapide" }], "vitesse", "Vitesse :")}`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { prog: liste[0], pc: 0, ir: 0, a: 0, carry: 0, zero: 1, out: 0, halt: false, phase: 0, instr: 0, pas: 0, sorties: [], changements: 0, modifie: false, joue: false, vitesse: "lent" };
    c.etat = e;
    let mem = new Array(16).fill(0);
    let lue = -1, ecrite = -1, actif = "";
    let reste = 0;

    function charger() {
      const p = PROGRAMMES[e.prog];
      mem = new Array(16).fill(0);
      p.code.forEach(([op, n], k) => { mem[k] = oct(op, n); });
      Object.entries(p.donnees).forEach(([k, v]) => { mem[+k] = v & 15; });
      e.modifie = false;
    }
    function redemarrer() {
      e.pc = 0; e.ir = 0; e.a = 0; e.carry = 0; e.zero = 1; e.out = 0; e.halt = false; e.phase = 0;
      e.instr = 0; e.pas = 0; e.sorties = []; e.changements = 0; lue = -1; ecrite = -1; actif = "";
    }
    const nom = (v) => INSTR[v >> 4] ? INSTR[v >> 4].m : "???";
    const sens = (v) => {
      const op = v >> 4, n = v & 15;
      if (!INSTR[op]) return "???";
      if (op === 0) return `NOP (nombre ${n})`;
      return SANS_ARG.includes(op) ? INSTR[op].m : `${INSTR[op].m} ${n}`;
    };

    function afficher() {
      const p = PROGRAMMES[e.prog];
      const lignes = mem.map((v, k) => {
        const estDonnee = k in p.donnees;
        const opts = Object.keys(INSTR).map((o) => `<option value="${o}" ${+o === v >> 4 ? "selected" : ""}>${+o === 0 ? "nombre" : INSTR[o].m}</option>`).join("");
        const args = Array.from({ length: 16 }, (_, n) => `<option value="${n}" ${n === (v & 15) ? "selected" : ""}>${n}</option>`).join("");
        return `<tr class="${k === e.pc && !e.halt ? "pc" : ""} ${k === lue ? "lue" : ""} ${k === ecrite ? "ecrite" : ""}">
          <td class="adr">${k}</td>
          <td class="bin"><span class="op">${enBinaire(v >> 4, 4)}</span> ${enBinaire(v & 15, 4)}</td>
          <td class="sens">${estDonnee
            ? `nombre <select data-case="${k}" data-champ="n" aria-label="Nombre de la case ${k}">${args}</select>`
            : `<select data-case="${k}" data-champ="op" aria-label="Instruction de la case ${k}">${opts}</select>${SANS_ARG.includes(v >> 4) ? "" : ` <select data-case="${k}" data-champ="n" aria-label="Argument de la case ${k}">${args}</select>`}`}</td>
        </tr>`;
      }).join("");
      const dizaines = Math.floor(e.out / 10), unites = e.out % 10;
      const phases = ["Chercher", "Décoder", "Exécuter"];
      scene.innerHTML = `
        <div class="cpu">
          <div class="cpu-memoire">
            <div class="cpu-titre">Mémoire</div>
            <table><thead><tr><th>Case</th><th>Contenu</th><th>Ce que c'est</th></tr></thead><tbody>${lignes}</tbody></table>
          </div>
          <div class="cpu-coeur">
            <ol class="cpu-phases">${phases.map((t, k) => `<li class="${!e.halt && e.phase === k ? "actif" : ""}">${k + 1}. ${t}</li>`).join("")}</ol>
            <div class="cpu-bloc ${actif === "pc" ? "actif" : ""}"><span>Compteur de programme</span><b>${enBinaire(e.pc, 4)}</b><small>case ${e.pc}</small></div>
            <div class="cpu-bloc ${actif === "ir" ? "actif" : ""}"><span>Registre d'instruction</span><b>${enBinaire(e.ir >> 4, 4)} ${enBinaire(e.ir & 15, 4)}</b><small>${e.instr || e.phase ? sens(e.ir) : "—"}</small></div>
            <div class="cpu-bloc ${actif === "a" ? "actif" : ""}"><span>Registre A</span><b>${enBinaire(e.a, 4)}</b><small>= ${e.a}</small></div>
            <div class="cpu-bloc ${actif === "ual" ? "actif" : ""}"><span>UAL (calcul)</span><b>${e.carry ? "retenue 1" : "retenue 0"}</b><small>${e.zero ? "A = 0" : "A ≠ 0"}</small></div>
            <div class="cpu-bloc sortie ${actif === "out" ? "actif" : ""}"><span>Afficheur</span>
              <svg viewBox="0 0 230 160" role="img" aria-label="L'afficheur montre ${e.out}">
                ${afficheur7(60, 75, e.out >= 10 ? CHIFFRES[dizaines] : "", false)}${afficheur7(170, 75, CHIFFRES[unites], false)}
              </svg>
              <small class="cpu-led ${e.out & 1 ? "allume" : ""}">LED du bit 1</small>
            </div>
          </div>
        </div>`;
      scene.querySelectorAll("select[data-case]").forEach((s) => s.addEventListener("change", () => {
        const k = +s.dataset.case, v = +s.value;
        if (s.dataset.champ === "op") mem[k] = oct(v, mem[k] & 15);
        else mem[k] = (mem[k] & 0xf0) | v;
        e.modifie = true;
        afficher();
        signalerEtat();
      }));
    }
    function signalerEtat() {
      c.etat.memoire = mem.slice();
      c.dispatchEvent(new Event("change", { bubbles: false }));
    }

    function phaseSuivante() {
      if (e.halt) { msg.textContent = "Le processeur est arrêté (HLT). Clique sur « Redémarrer » pour recommencer."; return; }
      lue = -1; ecrite = -1;
      const op = e.ir >> 4, n = e.ir & 15;
      let t = "";
      if (e.phase === 0) {
        e.ir = mem[e.pc];
        lue = e.pc;
        const ancien = e.pc;
        e.pc = (e.pc + 1) % 16;
        actif = "ir";
        t = `1. Chercher : le compteur de programme vaut ${ancien}. On lit la case ${ancien} de la mémoire (${enBinaire(e.ir >> 4, 4)} ${enBinaire(e.ir & 15, 4)}) et on la copie dans le registre d'instruction. Le compteur avance à ${e.pc}.`;
        e.phase = 1;
      } else if (e.phase === 1) {
        const o = e.ir >> 4, a = e.ir & 15;
        actif = "ir";
        t = INSTR[o]
          ? `2. Décoder : les 4 premiers bits, ${enBinaire(o, 4)}, c'est ${INSTR[o].m} : ${INSTR[o].x.replace(/ n\b/g, ` ${a}`)}.`
          : `2. Décoder : ${enBinaire(o, 4)} n'est pas une instruction connue. Le processeur ne fait rien.`;
        e.phase = 2;
      } else {
        switch (op) {
          case 1: e.a = mem[n] & 15; lue = n; actif = "a"; t = `A reçoit le nombre de la case ${n} : ${e.a}.`; break;
          case 2: case 3: {
            const b = mem[n] & 15;
            const r = op === 2 ? e.a + b : e.a - b;
            e.carry = op === 2 ? +(r > 15) : +(r < 0);
            const av = e.a;
            e.a = (r + 16) & 15;
            lue = n; actif = "ual";
            t = `L'UAL calcule ${av} ${op === 2 ? "+" : "−"} ${b} = ${r}${e.carry ? ` : ça ne tient pas sur 4 bits, la retenue passe à 1 et A reçoit ${e.a}` : ""}. A vaut maintenant ${e.a}.`;
            break;
          }
          case 4: mem[n] = e.a; ecrite = n; actif = "a"; t = `On range A (${e.a}) dans la case ${n} de la mémoire.`; break;
          case 5: e.a = n; actif = "a"; t = `A reçoit directement le nombre ${n}.`; break;
          case 6: e.pc = n; actif = "pc"; t = `Saut ! Le compteur de programme passe à ${n} : la prochaine instruction sera lue dans la case ${n}.`; break;
          case 7: if (e.carry) { e.pc = n; t = `Il y a eu une retenue : on saute à la case ${n}.`; } else t = "Pas de retenue : on ne saute pas, on continue."; actif = "pc"; break;
          case 8: if (e.a === 0) { e.pc = n; t = `A vaut 0 : on saute à la case ${n}.`; } else t = `A vaut ${e.a}, pas 0 : on ne saute pas, on continue à la case ${e.pc}.`; actif = "pc"; break;
          case 14: {
            if (e.out !== e.a) e.changements++;
            e.out = e.a; actif = "out";
            if (!e.sorties.includes(e.a)) e.sorties.push(e.a);
            t = `L'afficheur reçoit A : ${e.a}.`;
            break;
          }
          case 15: e.halt = true; e.joue = false; actif = ""; t = "HLT : le processeur s'arrête. Fin du programme !"; break;
          default: t = "Rien à faire pour cette instruction."; actif = "";
        }
        e.zero = +(e.a === 0);
        e.phase = 0;
        e.instr++;
        t = `3. Exécuter : ${t}`;
      }
      e.pas++;
      afficher();
      msg.textContent = t;
    }
    function instructionSuivante() {
      do phaseSuivante(); while (e.phase !== 0 && !e.halt);
    }
    function majBoutons() {
      activer(cmd, "prog", e.prog);
      activer(cmd, "vitesse", e.vitesse);
      cmd.querySelector('[data-role="run"]').textContent = e.joue ? "⏸ Pause" : "▶ Lancer";
    }

    boucle((dt) => {
      if (!e.joue) return;
      reste -= dt;
      if (reste > 0) return;
      if (e.vitesse === "lent") { reste = 0.8; phaseSuivante(); } else { reste = 0.25; instructionSuivante(); }
      if (e.halt) { e.joue = false; majBoutons(); }
    });
    cmd.querySelector('[data-role="phase"]').addEventListener("click", () => { e.joue = false; majBoutons(); phaseSuivante(); });
    cmd.querySelector('[data-role="instr"]').addEventListener("click", () => { e.joue = false; majBoutons(); instructionSuivante(); });
    cmd.querySelector('[data-role="run"]').addEventListener("click", () => {
      if (e.halt) { redemarrer(); afficher(); }
      e.joue = !e.joue; reste = 0; majBoutons();
    });
    cmd.querySelector('[data-role="reset"]').addEventListener("click", () => {
      e.joue = false; redemarrer(); majBoutons(); afficher();
      msg.textContent = "Redémarrage : tous les registres à 0, le compteur de programme repart de la case 0. La mémoire, elle, garde le programme.";
    });
    cmd.querySelectorAll("[data-prog]").forEach((b) => b.addEventListener("click", () => {
      e.prog = b.dataset.prog; e.joue = false; charger(); redemarrer(); majBoutons(); afficher();
      msg.textContent = e.prog === "libre"
        ? "Page blanche : toute la mémoire vaut 0. Choisis une instruction pour chaque case, à toi de programmer !"
        : `Programme « ${PROGRAMMES[e.prog].nom} » chargé dans la mémoire. Avance pas à pas, ou lance-le.`;
    }));
    cmd.querySelectorAll("[data-vitesse]").forEach((b) => b.addEventListener("click", () => { e.vitesse = b.dataset.vitesse; majBoutons(); }));
    charger(); redemarrer(); majBoutons(); afficher();
    msg.textContent = "Le processeur est prêt : le compteur de programme vaut 0. Clique sur « Phase suivante » pour qu'il aille chercher sa première instruction.";
  }

  DEFIS["cpu-instruction"] = (d) => d.sim === "cpu" && d.pas >= 3 && d.instr >= 1;
  DEFIS["cpu-add7"] = (d) => d.sim === "cpu" && d.prog === "addition" && d.halt && d.out === 7;
  DEFIS["cpu-add9"] = (d) => d.sim === "cpu" && d.prog === "addition" && d.halt && d.out === 9;
  DEFIS["cpu-compte10"] = (d) => d.sim === "cpu" && d.prog === "compter" && d.out === 10;
  DEFIS["cpu-blink"] = (d) => d.sim === "cpu" && d.prog === "blink" && d.changements >= 4;
  DEFIS["cpu-rebours"] = (d) => d.sim === "cpu" && d.prog === "rebours" && d.halt && d.out === 0;
  DEFIS["cpu-12"] = (d) => d.sim === "cpu" && d.prog === "libre" && d.out === 12;
  DEFIS["cpu-table3"] = (d) => d.sim === "cpu" && d.prog === "libre" && [3, 6, 9, 12].every((v) => d.sorties.includes(v));


  /* =====================================================================
   * Module 11 · La Pico vue de l'intérieur
   * ===================================================================== */

  const nombreFr = (v, d) => v.toLocaleString("fr-FR", { maximumFractionDigits: d === undefined ? 2 : d });
  const hex8 = (v) => "0x" + (v >>> 0).toString(16).padStart(8, "0");
  function duree(s) {
    if (s >= 1) return `${nombreFr(s)} s`;
    if (s >= 1e-3) return `${nombreFr(s * 1e3)} ms`;
    if (s >= 1e-6) return `${nombreFr(s * 1e6)} µs`;
    return `${nombreFr(s * 1e9, 0)} ns`;
  }

  /* ---------- 11.1 La carte de la puce RP2040 ---------- */

  const BLOCS_RP = [
    { id: "coeur0", t: "Cœur 0", x: 20, y: 20, w: 85, h: 62, cl: "coeur",
      d: "Un processeur Cortex-M0+ de 32 bits. Comme Renard-1, il a un compteur de programme, un registre d'instruction, une UAL… mais 16 registres de 32 bits au lieu d'un seul de 4 bits, et une cinquantaine d'instructions. Tu connais : module 10." },
    { id: "coeur1", t: "Cœur 1", x: 115, y: 20, w: 85, h: 62, cl: "coeur",
      d: "Un deuxième processeur, identique au premier ! La Pico peut faire deux choses à la fois. MicroPython n'utilise que le cœur 0, sauf si on lui demande." },
    { id: "sram", t: "SRAM 264 Ko", x: 210, y: 20, w: 180, h: 62, cl: "memoire",
      d: "La mémoire vive : 264 Ko, plus de 2 millions de bits. Chaque bit est gardé par une petite bascule de 6 transistors (module 9). Elle s'efface quand on coupe le courant : les variables de ton programme y vivent." },
    { id: "bus", t: "Le bus : le grand carrefour", x: 20, y: 92, w: 370, h: 26, cl: "bus",
      d: "Des centaines de fils qui relient les cœurs aux mémoires et aux périphériques. Comme les fils entre la mémoire et les registres de Renard-1, mais en 32 bits." },
    { id: "rom", t: "ROM 16 Ko", x: 20, y: 128, w: 85, h: 50, cl: "memoire",
      d: "Une mémoire gravée en usine, qu'on ne peut pas modifier. Elle contient le tout premier programme lancé à l'allumage : celui qui fait apparaître le disque RPI-RP2 quand on branche la Pico en appuyant sur BOOTSEL." },
    { id: "flash", t: "Accès flash", x: 115, y: 128, w: 85, h: 50, cl: "memoire",
      d: "Ton programme, et MicroPython lui-même, sont rangés dans une puce de mémoire flash de 2 Mo, posée à côté du RP2040 sur la carte. Elle garde tout sans courant. Ce bloc permet aux cœurs d'y lire leurs instructions." },
    { id: "horloge", t: "Horloges", x: 210, y: 128, w: 85, h: 50, cl: "temps",
      d: "Un quartz de 12 MHz sur la carte, et un circuit (une PLL) qui multiplie sa fréquence : 125 millions de tops par seconde. C'est l'horloge du module 9, en très, très rapide." },
    { id: "timer", t: "Timer", x: 305, y: 128, w: 85, h: 50, cl: "temps",
      d: "Un compteur (module 9) qui avance d'un cran à chaque microseconde. C'est lui que time.sleep() regarde pour savoir quand la demi-seconde est passée." },
    { id: "gpio", t: "GPIO", x: 20, y: 188, w: 85, h: 50, cl: "broches",
      d: "Les 30 broches GPIO et leurs registres de commande. On écrit un 1 dans le bon bit d'un registre, et la broche passe à 3,3 V : c'est la fiche 11.2. Tu connais : module 6." },
    { id: "pio", t: "PIO × 2", x: 115, y: 188, w: 85, h: 50, cl: "broches",
      d: "Deux blocs de 4 minuscules processeurs qui ne savent faire qu'une chose : remuer des broches, très vite et très régulièrement. C'est une spécialité de la Pico." },
    { id: "comm", t: "UART SPI I2C", x: 210, y: 188, w: 85, h: 50, cl: "broches",
      d: "Des circuits pour discuter avec d'autres puces (capteurs, écrans, autres cartes) en envoyant les bits les uns après les autres sur quelques fils." },
    { id: "pwm", t: "PWM", x: 305, y: 188, w: 85, h: 50, cl: "broches",
      d: "Des compteurs qui allument et éteignent une broche très vite, plus ou moins longtemps à chaque fois : pour faire varier la lumière d'une LED ou la vitesse d'un moteur." },
    { id: "adc", t: "ADC", x: 20, y: 248, w: 85, h: 42, cl: "broches",
      d: "Le convertisseur analogique-numérique : il transforme une tension entre 0 et 3,3 V en un nombre de 12 bits (de 0 à 4095). Il a aussi un thermomètre intégré !" },
    { id: "usb", t: "USB", x: 115, y: 248, w: 85, h: 42, cl: "broches",
      d: "Le circuit qui parle avec l'ordinateur par le câble USB : c'est par là que Thonny envoie ton programme." },
  ];

  function simRp2040(hote) {
    const c = cadre(
      "La carte de la puce RP2040",
      "Voici le plan de la puce de la Pico, vu de très près. Touche chaque bloc pour savoir ce qu'il fait."
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { choisi: "", vus: [], total: BLOCS_RP.length };
    c.etat = e;

    function dessiner() {
      const blocs = BLOCS_RP.map((b) => `
        <g class="sim-cliquable rp-bloc rp-${b.cl} ${e.choisi === b.id ? "choisi" : ""} ${e.vus.includes(b.id) ? "vu" : ""}" data-role="${b.id}" tabindex="0" role="button" aria-label="${b.t}" aria-pressed="${e.choisi === b.id}">
          <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="5" />
          <text x="${b.x + b.w / 2}" y="${b.y + b.h / 2 + 4}" text-anchor="middle">${b.t}</text>
          ${e.vus.includes(b.id) ? `<text x="${b.x + b.w - 9}" y="${b.y + 13}" text-anchor="middle" class="rp-coche">✓</text>` : ""}
        </g>`).join("");
      scene.innerHTML = `
        <svg viewBox="0 0 410 310" role="img" aria-label="Plan de la puce RP2040, ${e.vus.length} blocs visités sur ${e.total}">
          <rect x="6" y="6" width="398" height="298" rx="10" class="rp-puce" />
          ${blocs}
          <text x="300" y="266" text-anchor="middle" class="rp-nom">RP2040</text>
          <text x="300" y="284" text-anchor="middle" class="rp-legende">${e.vus.length} / ${e.total} blocs visités</text>
        </svg>`;
    }
    deleguer(scene, BLOCS_RP.map((b) => b.id), (r) => {
      const b = BLOCS_RP.find((x) => x.id === r);
      e.choisi = r;
      vus(e.vus, r);
      dessiner();
      msg.textContent = `${b.t} : ${b.d}${e.vus.length === e.total ? " Tu as visité toute la puce !" : ""}`;
    });
    dessiner();
    msg.textContent = "La puce mesure 7 mm de côté. Dedans, le silicium ne fait qu'environ 1,5 mm de côté. Touche un bloc pour commencer la visite.";
  }

  DEFIS["rp-coeur"] = (d) => d.sim === "rp2040" && (d.vus.includes("coeur0") || d.vus.includes("coeur1"));
  DEFIS["rp-tout"] = (d) => d.sim === "rp2040" && d.vus.length === d.total;

  /* ---------- 11.2 Les registres qui commandent les broches ---------- */

  function simGpioRegistres(hote) {
    const c = cadre(
      "Les registres des broches",
      "Deux registres de 32 bits commandent les broches : GPIO_OE (sortie ou pas) et GPIO_OUT (1 ou 0). Le bit n° 25 commande GP25, la LED de la carte."
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    const options = Array.from({ length: 29 }, (_, k) => `<option value="${k}" ${k === 25 ? "selected" : ""}>GP${k}${k === 25 ? " (LED de la carte)" : k === 15 ? " (notre LED)" : ""}</option>`).join("");
    cmd.innerHTML = `
      <div class="sim-choix"><span class="sim-legende">Broche :</span><select data-role="broche" aria-label="Broche choisie">${options}</select></div>
      <div class="sim-choix">
        <button type="button" class="sim-entree" data-reg="oe"><span>GPIO_OE</span> <b>0</b></button>
        <button type="button" class="sim-entree" data-reg="out"><span>GPIO_OUT</span> <b>0</b></button>
        <button type="button" data-role="zero">Tout à 0</button>
      </div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { broche: 25, oe: 0, out: 0, oubli: false, led25: false, led15: false };
    c.etat = e;
    const bit = (v, k) => (v >>> k) & 1;
    const X = (i) => 14 + i * 12 + Math.floor(i / 8) * 4; // i = 0 pour le bit 31

    function registre(nom, adr, v, y) {
      let s = `<text x="14" y="${y - 6}" class="gp-nom">${nom} <tspan class="gp-adr">(adresse ${adr})</tspan> = ${hex8(v)}</text>`;
      for (let i = 0; i < 32; i++) {
        const k = 31 - i;
        const on = bit(v, k);
        s += `<g class="${k <= 28 ? "sim-cliquable " : ""}gp-bit ${on ? "un" : ""} ${k === e.broche ? "choisi" : ""} ${k > 29 ? "inutile" : ""}" data-role="${nom === "GPIO_OE" ? "oe" : "out"}-${k}" tabindex="-1" role="button" aria-label="${nom}, bit ${k}">
          <rect x="${X(i)}" y="${y}" width="11" height="18" rx="2" />
          <text x="${X(i) + 5.5}" y="${y + 13}" text-anchor="middle">${on}</text></g>`;
      }
      [31, 25, 15, 0].forEach((k) => { s += `<text x="${X(31 - k) + 5.5}" y="${y + 30}" text-anchor="middle" class="gp-num">${k}</text>`; });
      return s;
    }

    function dessiner() {
      const sortie = (k) => bit(e.oe, k);
      const niveau = (k) => sortie(k) && bit(e.out, k);
      const etatBroche = (k) => sortie(k) ? (bit(e.out, k) ? "3,3 V" : "0 V") : "entrée";
      const autre = e.broche !== 15 && e.broche !== 25;
      scene.innerHTML = `
        <svg viewBox="0 0 420 320" role="img" aria-label="Registres GPIO_OE et GPIO_OUT, et la carte Pico">
          ${registre("GPIO_OE", "0xd0000020", e.oe, 24)}
          ${registre("GPIO_OUT", "0xd0000010", e.out, 82)}
          <rect x="20" y="150" width="280" height="110" rx="8" class="gp-carte" />
          <rect x="8" y="188" width="26" height="34" rx="3" class="gp-usb" />
          <rect x="130" y="180" width="54" height="54" rx="4" class="gp-rp" />
          <text x="157" y="211" text-anchor="middle" class="gp-rp-nom">RP2040</text>
          ${Array.from({ length: 20 }, (_, k) => `<circle cx="${34 + k * 13.5}" cy="160" r="3" class="gp-trou" /><circle cx="${34 + k * 13.5}" cy="250" r="3" class="gp-trou" />`).join("")}
          <circle cx="56" cy="192" r="8" class="gp-led ${niveau(25) ? "allume verte" : ""}" />
          <text x="56" y="218" text-anchor="middle" class="gp-etiquette">GP25</text>
          <text x="56" y="230" text-anchor="middle" class="gp-etiquette">${etatBroche(25)}</text>
          <circle cx="${34 + 9 * 13.5}" cy="250" r="5" class="gp-trou choisi" />
          <text x="${34 + 9 * 13.5}" y="242" text-anchor="middle" class="gp-etiquette">GP15</text>
          <path d="M${34 + 9 * 13.5} 255 V290 H330" class="sim-fil-logique ${niveau(15) ? "niveau-1" : "niveau-0"}" />
          <rect x="315" y="284" width="30" height="12" rx="3" class="gp-resistance" />
          <text x="330" y="312" text-anchor="middle" class="gp-etiquette">330 Ω</text>
          <path d="M345 290 H370" class="sim-fil-logique ${niveau(15) ? "niveau-1" : "niveau-0"}" />
          <circle cx="382" cy="290" r="11" class="gp-led ${niveau(15) ? "allume" : ""}" />
          <path d="M393 290 H410 V150" class="sim-fil-logique niveau-0" />
          <text x="406" y="145" text-anchor="end" class="gp-etiquette">GND</text>
          <text x="382" y="270" text-anchor="middle" class="gp-etiquette">${etatBroche(15)}</text>
          ${autre ? `<text x="240" y="205" text-anchor="middle" class="gp-etiquette">GP${e.broche} :</text><text x="240" y="219" text-anchor="middle" class="gp-etiquette fort">${etatBroche(e.broche)}</text>` : ""}
        </svg>`;
    }
    function maj() {
      const k = e.broche;
      const o = bit(e.oe, k), v = bit(e.out, k);
      e.led25 = !!(bit(e.oe, 25) && bit(e.out, 25));
      e.led15 = !!(bit(e.oe, 15) && bit(e.out, 15));
      if (!o && v) e.oubli = true;
      c.querySelector('[data-reg="oe"] b').textContent = o;
      c.querySelector('[data-reg="out"] b').textContent = v;
      c.querySelector('[data-reg="oe"]').classList.toggle("actif", !!o);
      c.querySelector('[data-reg="out"]').classList.toggle("actif", !!v);
      c.querySelector('[data-reg="oe"] span').textContent = `GPIO_OE bit ${k}`;
      c.querySelector('[data-reg="out"] span').textContent = `GPIO_OUT bit ${k}`;
      dessiner();
      const nomB = `GP${k}`;
      if (!o && v) msg.textContent = `Le bit ${k} de GPIO_OUT vaut 1… mais celui de GPIO_OE vaut 0 : ${nomB} n'est pas une sortie. Ses deux transistors (module 6) restent bloqués : rien ne sort !`;
      else if (o && v) msg.textContent = `${nomB} est une sortie à 1 : 3,3 V.${k === 25 ? " La LED de la carte s'allume !" : k === 15 ? " Notre LED s'allume !" : " Rien n'y est branché, mais un multimètre y lirait 3,3 V."} Le registre GPIO_OUT vaut ${hex8(e.out)}.`;
      else if (o) msg.textContent = `${nomB} est une sortie à 0 : 0 V. Le transistor du bas relie la broche au GND.`;
      else msg.textContent = `${nomB} est une entrée : elle écoute, elle ne commande rien. Pour en faire une sortie, mets à 1 son bit dans GPIO_OE.`;
    }
    deleguer(scene, Array.from({ length: 29 }, (_, k) => [`oe-${k}`, `out-${k}`]).flat(), (r) => {
      const [reg, k] = r.split("-");
      e[reg] = (e[reg] ^ (1 << +k)) >>> 0;
      e.broche = +k;
      cmd.querySelector('[data-role="broche"]').value = e.broche;
      maj();
    });
    cmd.querySelector('[data-role="broche"]').addEventListener("change", (ev) => { e.broche = +ev.target.value; maj(); });
    cmd.querySelectorAll("[data-reg]").forEach((b) => b.addEventListener("click", () => {
      const reg = b.dataset.reg;
      e[reg] = (e[reg] ^ (1 << e.broche)) >>> 0;
      maj();
    }));
    cmd.querySelector('[data-role="zero"]').addEventListener("click", () => { e.oe = 0; e.out = 0; maj(); });
    maj();
  }

  DEFIS["gpio-oubli"] = (d) => d.sim === "gpio-registres" && d.oubli;
  DEFIS["gpio-led25"] = (d) => d.sim === "gpio-registres" && d.led25;
  DEFIS["gpio-deux"] = (d) => d.sim === "gpio-registres" && d.led25 && d.led15;

  /* ---------- 11.3 Le Blink en langage machine du Cortex-M0+ ---------- */

  const F_PICO = 125e6;
  const CODE_BLINK = [
    { e: "", a: "ldr  r0, =0xd0000000", c: "r0 ← l'adresse du bloc SIO, qui commande les broches", t: 2 },
    { e: "", a: "movs r1, #1", c: "r1 ← 1", t: 1 },
    { e: "", a: "lsls r1, r1, #25", c: "décaler ce 1 de 25 crans vers la gauche : r1 = le bit 25", t: 1 },
    { e: "", a: "str  r1, [r0, #0x24]", c: "écrire r1 dans GPIO_OE_SET : GP25 devient une sortie", t: 2 },
    { e: "boucle:", a: "str  r1, [r0, #0x1c]", c: "écrire r1 dans GPIO_OUT_XOR : la LED change d'état", t: 2 },
    { e: "", a: "ldr  r2, =N", c: "r2 ← N, le nombre de tours d'attente", t: 2 },
    { e: "attente:", a: "subs r2, r2, #1", c: "r2 ← r2 − 1 (et Z = 1 si on arrive à 0)", t: 1 },
    { e: "", a: "bne  attente", c: "si Z = 0 (r2 n'est pas nul), sauter à attente", t: 2 },
    { e: "", a: "b    boucle", c: "sauter à boucle, sans fin", t: 2 },
  ];
  const ATTENTES = [3, 1000, 20000000];

  function simPicoAsm(hote) {
    const c = cadre(
      "Le Blink du Cortex-M0+",
      "Voici le Blink écrit dans le langage machine du processeur de la Pico (en assembleur). Avance instruction par instruction, ou lance-le à la vraie vitesse : 125 millions de tops par seconde."
    );
    const scene = c.querySelector(".sim-scene");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix(ATTENTES.map((v) => ({ v, t: nombreFr(v) })), "attente", "N, tours d'attente :")}
      <div class="sim-choix">
        <button type="button" data-role="pas">⏭ Instruction suivante</button>
        <button type="button" data-role="finir">⏩ Finir l'attente</button>
        <button type="button" data-role="run">▶ Lancer</button>
        <button type="button" data-role="reset">↺ Redémarrer</button>
      </div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { attente: 3, pc: 0, r0: 0, r1: 0, r2: 0, z: 0, oe: 0, out: 0, tops: 0, basculements: 0, basculementsLances: 0, joue: false, flou: false, pas: 0 };
    c.etat = e;
    let enCours = -1;

    const periode = () => 3 * e.attente + 5; // tops entre deux passages à « boucle »
    function redemarrer() {
      Object.assign(e, { pc: 0, r0: 0, r1: 0, r2: 0, z: 0, oe: 0, out: 0, tops: 0, basculements: 0, basculementsLances: 0, joue: false, flou: false, pas: 0 });
      enCours = -1;
    }
    function executer() {
      const k = e.pc;
      const ins = CODE_BLINK[k];
      let t = ins.t;
      e.pc = k + 1;
      switch (k) {
        case 0: e.r0 = 0xd0000000; break;
        case 1: e.r1 = 1; e.z = 0; break;
        case 2: e.r1 = 1 << 25; break;
        case 3: e.oe = (e.oe | e.r1) >>> 0; break;
        case 4: e.out = (e.out ^ e.r1) >>> 0; e.basculements++; if (e.joue) e.basculementsLances++; break;
        case 5: e.r2 = e.attente; break;
        case 6: e.r2 -= 1; e.z = +(e.r2 === 0); break;
        case 7: if (!e.z) { e.pc = 6; } else t = 1; break;
        case 8: e.pc = 4; break;
      }
      e.tops += t;
      enCours = k;
      return k;
    }
    /* Saute la boucle d'attente d'un coup, en comptant les bons tops. budget : tops disponibles (ou Infinity) */
    function avancerAttente(budget) {
      if (e.pc === 7 && e.r2 > 0) { e.pc = 6; e.tops += 2; budget -= 2; }
      if (e.pc !== 6) return budget;
      const cout = 3 * e.r2 - 1;
      if (cout <= budget) {
        e.tops += cout; e.r2 = 0; e.z = 1; e.pc = 8; enCours = 7;
        return budget - cout;
      }
      const tours = Math.max(0, Math.min(e.r2 - 1, Math.floor(budget / 3)));
      e.r2 -= tours; e.tops += 3 * tours; enCours = 7;
      return 0;
    }
    const ledAllumee = () => !!((e.oe >>> 25) & 1 && (e.out >>> 25) & 1);

    function afficher() {
      const lignes = CODE_BLINK.map((l, k) => `
        <tr class="${k === e.pc ? "pc" : ""} ${k === enCours ? "lue" : ""}">
          <td class="adr">${hex8(0x10000300 + 2 * k).slice(6)}</td>
          <td class="code">${l.e ? `<span class="etiq">${l.e}</span> ` : ""}${l.a.replace("=N", "=" + nombreFr(e.attente))}</td>
        </tr>`).join("");
      const allume = ledAllumee();
      scene.innerHTML = `
        <div class="cpu asm">
          <div class="cpu-memoire">
            <div class="cpu-titre">Le programme</div>
            <table><thead><tr><th>Adr.</th><th>Instruction</th></tr></thead><tbody>${lignes}</tbody></table>
            <p class="asm-com">${enCours >= 0 ? `<b>${CODE_BLINK[enCours].a.replace("=N", "=" + nombreFr(e.attente))}</b> : ${CODE_BLINK[enCours].c}` : "Le processeur attend ta première instruction."}</p>
          </div>
          <div class="cpu-coeur">
            <div class="cpu-bloc"><span>r0</span><b>${hex8(e.r0)}</b><small>${e.r0 ? "adresse du SIO" : "—"}</small></div>
            <div class="cpu-bloc"><span>r1</span><b>${hex8(e.r1)}</b><small>${e.r1 === 1 << 25 ? "le bit 25" : "= " + e.r1}</small></div>
            <div class="cpu-bloc"><span>r2 (attente)</span><b>${hex8(e.r2)}</b><small>= ${nombreFr(e.r2)}</small></div>
            <div class="cpu-bloc"><span>Drapeau Z</span><b>${e.z}</b><small>${e.z ? "le dernier calcul a donné 0" : "pas zéro"}</small></div>
            <div class="cpu-bloc"><span>GPIO_OE</span><b>${hex8(e.oe)}</b><small>${(e.oe >>> 25) & 1 ? "GP25 est une sortie" : "GP25 est une entrée"}</small></div>
            <div class="cpu-bloc"><span>GPIO_OUT</span><b>${hex8(e.out)}</b><small>bit 25 = ${(e.out >>> 25) & 1}</small></div>
            <div class="cpu-bloc"><span>Tops d'horloge</span><b>${nombreFr(e.tops, 0)}</b><small>soit ${duree(e.tops / F_PICO)} à 125 MHz</small></div>
            <div class="cpu-bloc sortie"><span>LED de la carte (GP25)</span>
              <svg viewBox="0 0 80 60" role="img" aria-label="La LED est ${e.flou ? "à moitié allumée" : allume ? "allumée" : "éteinte"}">
                <circle cx="40" cy="30" r="20" class="gp-led ${e.flou ? "floue" : allume ? "allume verte" : ""}" />
              </svg>
            </div>
          </div>
        </div>`;
    }
    function decrireLance() {
      const p = periode() / F_PICO;
      if (e.flou) return `La LED change d'état toutes les ${duree(p)}, soit ${nombreFr(Math.round(1 / p), 0)} fois par seconde. Bien trop vite pour tes yeux : elle a l'air à moitié allumée !`;
      return `La LED change d'état toutes les ${duree(p)} (${nombreFr(periode(), 0)} tops d'horloge). Temps écoulé : ${duree(e.tops / F_PICO)}.`;
    }
    function pas() {
      const k = executer();
      afficher();
      let t = `${CODE_BLINK[k].a.replace("=N", "=" + nombreFr(e.attente))} : ${CODE_BLINK[k].c}.`;
      if (k === 3) t += " La broche est prête.";
      if (k === 4) t += ledAllumee() ? " La LED s'allume !" : " La LED s'éteint.";
      if (k === 7 && !e.z && e.r2 > 3) t += ` Encore ${nombreFr(e.r2)} tours : le bouton « Finir l'attente » les fait d'un coup.`;
      if (k === 7 && e.z) t += " r2 vaut 0 : on ne saute pas, l'attente est finie.";
      msg.textContent = t;
    }
    function majBoutons() {
      activer(cmd, "attente", e.attente);
      cmd.querySelector('[data-role="run"]').textContent = e.joue ? "⏸ Pause" : "▶ Lancer";
    }

    let dernierMsg = 0;
    boucle((dt) => {
      if (!e.joue) return;
      let budget = Math.min(dt, 0.1) * F_PICO;
      // l'installation (avant la boucle) se fait à la main
      while (e.pc < 4 && budget > 0) budget -= CODE_BLINK[executer()].t;
      if (periode() / F_PICO < 0.02) {
        // trop rapide pour être dessiné : on compte les changements sans tout exécuter
        const n = Math.floor(budget / periode());
        e.tops += n * periode();
        e.basculements += n; e.basculementsLances += n;
        if (n % 2) e.out = (e.out ^ e.r1) >>> 0;
        e.flou = true;
      } else {
        e.flou = false;
        let garde = 1000;
        while (budget > 0 && garde-- > 0) {
          if (e.pc === 6 || (e.pc === 7 && e.r2 > 0)) budget = avancerAttente(budget);
          else budget -= CODE_BLINK[executer()].t;
        }
      }
      afficher();
      dernierMsg += dt;
      if (dernierMsg > 0.25) { dernierMsg = 0; msg.textContent = decrireLance(); }
    });

    cmd.querySelector('[data-role="pas"]').addEventListener("click", () => { e.joue = false; e.flou = false; majBoutons(); pas(); });
    cmd.querySelector('[data-role="finir"]').addEventListener("click", () => {
      e.joue = false; e.flou = false; majBoutons();
      if (e.pc === 6 || (e.pc === 7 && e.r2 > 0)) {
        const avant = e.tops;
        avancerAttente(Infinity);
        afficher();
        msg.textContent = `Attente finie : r2 est descendu jusqu'à 0, en ${nombreFr(e.tops - avant, 0)} tops d'horloge, soit ${duree((e.tops - avant) / F_PICO)} à 125 MHz.`;
      } else msg.textContent = "Ce bouton sert pendant la boucle d'attente (les lignes subs et bne). Avance jusque-là d'abord.";
    });
    cmd.querySelector('[data-role="run"]').addEventListener("click", () => {
      e.joue = !e.joue; e.basculementsLances = 0; dernierMsg = 1; majBoutons();
      if (!e.joue) { e.flou = false; afficher(); msg.textContent = "Pause. " + decrireLance().replace(/ Bien trop.*$/, ""); }
    });
    cmd.querySelector('[data-role="reset"]').addEventListener("click", () => {
      redemarrer(); majBoutons(); afficher();
      msg.textContent = "Redémarrage : les registres sont remis à 0, le processeur repart de la première instruction.";
    });
    cmd.querySelectorAll("[data-attente]").forEach((b) => b.addEventListener("click", () => {
      e.attente = +b.dataset.attente; redemarrer(); majBoutons(); afficher();
      msg.textContent = `N = ${nombreFr(e.attente)} : chaque attente durera ${nombreFr(periode(), 0)} tops d'horloge, soit ${duree(periode() / F_PICO)}. Le programme repart du début.`;
    }));
    redemarrer(); majBoutons(); afficher();
    msg.textContent = "Le processeur est prêt. Clique sur « Instruction suivante » pour exécuter la première ligne.";
  }

  DEFIS["asm-sortie"] = (d) => d.sim === "pico-asm" && ((d.oe >>> 25) & 1) === 1;
  DEFIS["asm-led"] = (d) => d.sim === "pico-asm" && d.basculements >= 1;
  DEFIS["asm-tour"] = (d) => d.sim === "pico-asm" && d.attente === 3 && d.basculements >= 2;
  DEFIS["asm-flou"] = (d) => d.sim === "pico-asm" && d.attente === 1000 && d.flou;
  DEFIS["asm-demi"] = (d) => d.sim === "pico-asm" && d.attente === 20000000 && d.basculementsLances >= 2;

  /* ---------- 11.4 Du Blink au transistor : le zoom ---------- */

  function zoomNiveaux() {
    const cadreZoom = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="zoom-cible" />`;
    return [
      { t: "La carte Pico", taille: "5 cm", mod: "module 6",
        d: "La Pico entière : 5 cm de long. Le programme Blink tourne dans le carré noir du milieu, la puce RP2040.",
        svg: `<rect x="40" y="50" width="320" height="130" rx="8" class="gp-carte" />
          <rect x="22" y="95" width="30" height="40" rx="3" class="gp-usb" />
          ${Array.from({ length: 20 }, (_, k) => `<circle cx="${58 + k * 15.5}" cy="62" r="3.5" class="gp-trou" /><circle cx="${58 + k * 15.5}" cy="168" r="3.5" class="gp-trou" />`).join("")}
          <circle cx="78" cy="100" r="7" class="gp-led allume verte" />
          <rect x="250" y="98" width="30" height="30" rx="3" class="gp-rp" />
          <rect x="170" y="88" width="52" height="52" rx="4" class="gp-rp" />
          <text x="196" y="118" text-anchor="middle" class="gp-rp-nom">RP2040</text>
          ${cadreZoom(164, 82, 64, 64)}` },
      { t: "La puce RP2040", taille: "7 mm", mod: "fiche 11.1",
        d: "La puce mesure 7 mm de côté. Dans son boîtier noir, un carré de silicium d'environ 1,5 mm porte deux cœurs, la mémoire et tous les périphériques.",
        svg: `<rect x="110" y="20" width="180" height="180" rx="8" class="zoom-boitier" />
          ${Array.from({ length: 14 }, (_, k) => `<rect x="${121 + k * 11.5}" y="12" width="6" height="10" class="zoom-patte" /><rect x="${121 + k * 11.5}" y="198" width="6" height="10" class="zoom-patte" /><rect x="102" y="${31 + k * 11.5}" width="10" height="6" class="zoom-patte" /><rect x="288" y="${31 + k * 11.5}" width="10" height="6" class="zoom-patte" />`).join("")}
          <rect x="140" y="50" width="120" height="120" rx="3" class="zoom-silicium" />
          <rect x="146" y="56" width="40" height="34" class="zoom-coeur" /><rect x="190" y="56" width="40" height="34" class="zoom-coeur" />
          <rect x="146" y="96" width="108" height="30" class="zoom-sram" /><rect x="146" y="132" width="108" height="32" class="zoom-peri" />
          ${cadreZoom(143, 53, 46, 40)}` },
      { t: "Un cœur Cortex-M0+", taille: "0,3 mm", mod: "module 10",
        d: "Un cœur de processeur : comme Renard-1, avec un compteur de programme, un décodeur d'instructions, 16 registres de 32 bits et une UAL. Le Blink passe par là, instruction après instruction.",
        svg: `<rect x="40" y="20" width="320" height="180" rx="8" class="zoom-silicium" />
          <rect x="60" y="36" width="120" height="50" rx="4" class="zoom-coeur" /><text x="120" y="66" text-anchor="middle" class="zoom-texte">Décodeur</text>
          <rect x="200" y="36" width="140" height="50" rx="4" class="zoom-coeur" /><text x="270" y="58" text-anchor="middle" class="zoom-texte">Compteur de</text><text x="270" y="74" text-anchor="middle" class="zoom-texte">programme</text>
          <rect x="60" y="104" width="160" height="80" rx="4" class="zoom-sram" /><text x="140" y="140" text-anchor="middle" class="zoom-texte">Registres</text><text x="140" y="158" text-anchor="middle" class="zoom-texte petit">r0 à r15, 32 bits</text>
          <rect x="240" y="104" width="100" height="80" rx="4" class="zoom-peri" /><text x="290" y="148" text-anchor="middle" class="zoom-texte">UAL</text>
          ${cadreZoom(236, 100, 108, 88)}` },
      { t: "L'UAL", taille: "50 µm", mod: "module 8",
        d: "Dans l'UAL, l'additionneur : 32 additionneurs complets en chaîne, la retenue de l'un allant au suivant. Exactement comme notre additionneur 4 bits, en 8 fois plus long.",
        svg: `${Array.from({ length: 7 }, (_, k) => `<rect x="${30 + k * 50}" y="80" width="38" height="50" rx="4" class="zoom-peri" /><text x="${49 + k * 50}" y="112" text-anchor="middle" class="zoom-texte">${k === 3 ? "…" : "+"}</text>${k < 6 ? `<path d="M${68 + k * 50} 120 H${80 + k * 50}" class="zoom-fleche" />` : ""}`).join("")}
          <text x="200" y="60" text-anchor="middle" class="zoom-texte">32 additionneurs complets</text>
          <text x="200" y="160" text-anchor="middle" class="zoom-texte petit">la retenue passe de l'un à l'autre</text>
          ${cadreZoom(326, 76, 46, 58)}` },
      { t: "Un additionneur complet", taille: "5 µm", mod: "module 8",
        d: "Un additionneur complet : deux OU exclusif, deux ET et un OU. Cinq portes logiques, comme au module 8.",
        svg: `${symbolePorte("oux", 110, 70, [1, 0, 1])}${symbolePorte("oux", 250, 70, [1, 1, 0])}
          ${symbolePorte("et", 110, 160, [1, 0, 0])}${symbolePorte("et", 250, 150, [1, 1, 1])}${symbolePorte("ou", 340, 175, [1, 0, 1])}
          <text x="40" y="60" class="zoom-texte petit">A, B</text><text x="200" y="35" class="zoom-texte petit">retenue</text>
          ${cadreZoom(200, 112, 100, 76)}` },
      { t: "Une porte, en transistors", taille: "0,5 µm", mod: "module 7",
        d: "Dans la puce, une porte ET, c'est une porte NON-ET suivie d'une porte NON. La NON-ET, en CMOS : 2 transistors en parallèle vers le +, 2 transistors en série vers le −. Comme au module 7.",
        svg: `<text x="200" y="20" text-anchor="middle" class="zoom-texte petit">+ (VDD)</text>
          <path d="M140 28 H260 M140 28 V50 M260 28 V50 M140 90 V110 H260 V90 M200 110 V130 M200 170 V180 M200 210 V214" class="zoom-fil" />
          ${[[140, 70, "P"], [260, 70, "P"], [200, 150, "N"], [200, 195, "N"]].map(([x, y, t]) => `<rect x="${x - 14}" y="${y - 20}" width="28" height="40" rx="4" class="zoom-mos ${t === "N" ? "n" : "p"}" /><text x="${x}" y="${y + 5}" text-anchor="middle" class="zoom-texte petit">${t}</text>`).join("")}
          <path d="M200 110 H330" class="zoom-fil" /><text x="335" y="114" class="zoom-texte petit">sortie</text>
          <text x="200" y="232" text-anchor="middle" class="zoom-texte petit">− (GND)</text>
          ${cadreZoom(182, 172, 36, 46)}` },
      { t: "Un transistor MOS", taille: "40 nm", mod: "modules 5 et 7",
        d: "Tout au fond : un transistor MOS. La grille commande le passage entre la source et le drain, comme la base de ton transistor du module 5. Sa grille fait 40 nanomètres : on en aligne plus de 1 500 dans l'épaisseur d'un cheveu !",
        svg: `<rect x="40" y="120" width="320" height="90" class="zoom-substrat" />
          <rect x="70" y="120" width="90" height="40" rx="6" class="zoom-dope" /><rect x="240" y="120" width="90" height="40" rx="6" class="zoom-dope" />
          <rect x="155" y="108" width="90" height="10" class="zoom-oxyde" /><rect x="160" y="60" width="80" height="48" rx="3" class="zoom-grille" />
          <path d="M160 135 H240" class="zoom-canal" />
          <text x="115" y="145" text-anchor="middle" class="zoom-texte petit">source</text><text x="285" y="145" text-anchor="middle" class="zoom-texte petit">drain</text>
          <text x="200" y="90" text-anchor="middle" class="zoom-texte">grille</text>
          <text x="200" y="40" text-anchor="middle" class="zoom-texte petit">40 nm</text><path d="M160 48 H240" class="zoom-fleche double" />
          <text x="200" y="200" text-anchor="middle" class="zoom-texte petit">silicium</text>` },
    ];
  }

  function simZoom(hote) {
    const N = zoomNiveaux();
    const c = cadre(
      "Le grand zoom",
      "Du Blink jusqu'au transistor : zoome dans la Pico, étage par étage."
    );
    const scene = c.querySelector(".sim-scene");
    scene.classList.add("sim-logique");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `<div class="sim-choix">
      <button type="button" data-role="moins">🔍 − Dézoomer</button>
      <button type="button" data-role="plus">🔍 + Zoomer</button></div>`;
    hote.replaceWith(c);
    const msg = c.querySelector(".sim-message");
    const e = { niveau: 0, max: 0, fond: N.length - 1 };
    c.etat = e;
    function maj() {
      const n = N[e.niveau];
      e.max = Math.max(e.max, e.niveau);
      scene.innerHTML = `
        <div class="zoom-entete"><b>${e.niveau + 1}/${N.length} · ${n.t}</b><span>taille : ${n.taille} · tu connais : ${n.mod}</span></div>
        <svg viewBox="0 0 400 240" role="img" aria-label="${n.t}">${n.svg}</svg>
        <ol class="zoom-echelle">${N.map((x, k) => `<li class="${k === e.niveau ? "actif" : ""} ${k <= e.max ? "vu" : ""}">${x.taille}</li>`).join("")}</ol>`;
      cmd.querySelector('[data-role="moins"]').disabled = e.niveau === 0;
      cmd.querySelector('[data-role="plus"]').disabled = e.niveau === N.length - 1;
      msg.textContent = n.d + (e.niveau === N.length - 1 ? " Fin du voyage : c'est le transistor du début du parcours." : "");
    }
    cmd.querySelector('[data-role="plus"]').addEventListener("click", () => { if (e.niveau < N.length - 1) { e.niveau++; maj(); } });
    cmd.querySelector('[data-role="moins"]').addEventListener("click", () => { if (e.niveau > 0) { e.niveau--; maj(); } });
    maj();
  }

  DEFIS["zoom-fond"] = (d) => d.sim === "zoom" && d.niveau === d.fond;

  /* ---------- Déclaration des simulateurs ---------- */

  S.ajouter("inter-logique", simInterLogique);
  S.ajouter("porte-transistor", simPorteTransistor);
  S.ajouter("puce", simPuce);
  S.ajouter("portes", simPortes);
  S.ajouter("coffre", simCoffre);
  S.ajouter("binaire", simBinaire);
  S.ajouter("demi-add", simDemiAdd);
  S.ajouter("add-complet", simAddComplet);
  S.ajouter("additionneur", simAdditionneur);
  S.ajouter("sept-segments", simSeptSegments);
  S.ajouter("calculatrice", simCalculatrice);
  S.ajouter("bascule-rs", simBasculeRS);
  S.ajouter("horloge", simHorloge);
  S.ajouter("bascule-d", simBasculeD);
  S.ajouter("compteur", simCompteur);
  S.ajouter("cpu", simCpu);
  S.ajouter("rp2040", simRp2040);
  S.ajouter("gpio-registres", simGpioRegistres);
  S.ajouter("pico-asm", simPicoAsm);
  S.ajouter("zoom", simZoom);

  /* Pour les modules suivants */
  window.CircuitsLogique = { PORTES, symbolePorte, tableVerite, poussoir, boutonEntree, majBoutonEntree, deleguer, rangeeBits, majRangee, brancherRangee, enBinaire, afficheur7, CHIFFRES, CHIFFRES_4511, chronogramme, noter, impulsion, INSTR };
})();
