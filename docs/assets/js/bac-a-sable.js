/*
 * Le bac à sable de Circuits : un simulateur de circuits libre.
 *
 * Dans une page Markdown :
 *   <div class="bac-a-sable"></div>
 *
 * On pose des composants sur une grille, on les relie par des fils, on règle
 * leurs valeurs et on lance la simulation pour voir le courant circuler.
 *
 * Le moteur fait une analyse nodale, comme les vrais simulateurs :
 *   - chaque composant est une conductance, éventuellement avec une source de
 *     courant en parallèle (modèle de Norton) ;
 *   - les diodes et les LED suivent la loi exponentielle de Shockley, résolue
 *     par la méthode de Newton (avec limitation des pas, comme SPICE) ;
 *   - les condensateurs avancent pas à pas dans le temps (Euler implicite).
 *
 * Ici, contrairement aux vraies expériences, on a le droit de griller des
 * composants : le renard et la hase en font des petits gags.
 */
(function () {
  "use strict";

  const SCRIPT = document.currentScript;
  const MASCOTTES = SCRIPT && SCRIPT.src
    ? new URL("../mascottes/", SCRIPT.src).href
    : "assets/mascottes/";

  const CELL = 40;          // taille d'une case de la grille (unités SVG)
  const GMIN = 1e-9;        // fuite minuscule vers la masse : jamais de nœud « flottant »
  const GFIL = 100;         // un fil = 0,01 Ω
  const GOFF = 1e-9;        // un circuit ouvert = 1 GΩ
  const VCOMP = 30;         // tension maximale d'une source de courant
  const CLE_STOCKAGE = "circuits-bac-a-sable";

  /* ================= Formats ================= */

  function nombre(x) {
    const a = Math.abs(x);
    const d = a >= 100 ? 0 : a >= 10 ? 1 : 2;
    return String(parseFloat(x.toFixed(d))).replace(".", ",");
  }

  function unite(x, u) {
    const a = Math.abs(x);
    if (!isFinite(x)) return "∞ " + u;
    if (a >= 1e6) return nombre(x / 1e6) + " M" + u;
    if (a >= 1e3) return nombre(x / 1e3) + " k" + u;
    if (a >= 1 || a === 0) return nombre(x) + " " + u;
    if (a >= 1e-3) return nombre(x * 1e3) + " m" + u;
    if (a >= 1e-6) return nombre(x * 1e6) + " µ" + u;
    if (a >= 1e-9) return nombre(x * 1e9) + " n" + u;
    return "0 " + u;
  }

  /* Lit « 4,7k », « 220 Ω », « 100µF », « 4k7 », « 20 mA »… */
  function lireValeur(txt) {
    let s = String(txt).trim().replace(",", ".").replace(/\s+/g, "");
    s = s.replace(/(ohms?|Ω|[VvAaFfWw])$/, "");
    const m = s.match(/^(\d*\.?\d+)([pnuµmkKM]?)(\d*)$/);
    if (!m) return NaN;
    let base = m[1];
    if (m[3]) {
      if (base.includes(".")) return NaN;
      base = base + "." + m[3];
    }
    const mult = { "": 1, p: 1e-12, n: 1e-9, u: 1e-6, "µ": 1e-6, m: 1e-3, k: 1e3, K: 1e3, M: 1e6 }[m[2]];
    return parseFloat(base) * mult;
  }

  function propre(x) { return Math.abs(x) < 1e-9 ? 0 : x; }

  /* ================= Catalogue des composants ================= */

  const LED_COULEURS = {
    rouge: { vf: 1.8, teinte: "#ff3b30" },
    jaune: { vf: 2.0, teinte: "#ffc400" },
    verte: { vf: 2.1, teinte: "#2ecc55" },
    bleue: { vf: 3.0, teinte: "#2f80ff" },
    blanche: { vf: 3.1, teinte: "#dfe9ff" },
  };

  const AMPOULES = [
    { vn: 1.5, in: 0.3, nom: "1,5 V · 0,3 A" },
    { vn: 3.5, in: 0.2, nom: "3,5 V · 0,2 A" },
    { vn: 4.5, in: 0.3, nom: "4,5 V · 0,3 A" },
    { vn: 6, in: 0.1, nom: "6 V · 0,1 A" },
    { vn: 12, in: 0.1, nom: "12 V · 0,1 A" },
  ];

  /* corps = longueur du dessin au milieu du composant (le reste, ce sont les pattes) */
  const TYPES = {
    fil: { nom: "Fil", corps: 0, p: {} },
    pile: { nom: "Pile", corps: 56, p: { v: 4.5 } },
    resistance: { nom: "Résistance", corps: 52, p: { r: 220, pmax: 0.25 } },
    led: { nom: "LED", corps: 32, p: { couleur: "rouge" } },
    ampoule: { nom: "Ampoule", corps: 40, p: { vn: 4.5, in: 0.3 } },
    inter: { nom: "Interrupteur", corps: 44, p: { ferme: 0 } },
    bouton: { nom: "Bouton poussoir", corps: 44, p: {} },
    pot: { nom: "Potentiomètre", corps: 52, p: { r: 10000, pos: 0.5 } },
    condo: { nom: "Condensateur", corps: 28, p: { c: 100e-6, vmax: 16, pol: 1 } },
    diode: { nom: "Diode", corps: 36, p: {} },
    source: { nom: "Source de courant", corps: 40, p: { i: 0.02 } },
    voltmetre: { nom: "Voltmètre", corps: 34, p: {} },
    amperemetre: { nom: "Ampèremètre", corps: 34, p: {} },
  };

  const OUTILS = ["main", "fil", "pile", "resistance", "led", "ampoule", "inter", "bouton",
    "pot", "condo", "diode", "source", "voltmetre", "amperemetre"];

  const ASTUCES = {
    fil: "Un fil laisse passer le courant presque sans le freiner.",
    pile: "Elle pousse le courant : il sort par le + et revient par le −. Sa tension se mesure en volts (V).",
    resistance: "Elle freine le courant. Plus elle a d'ohms (Ω), plus elle freine. Si elle chauffe trop, elle fume !",
    led: "Elle a un sens : le courant entre par le + (la patte longue). Toujours avec une résistance, sinon… pschitt.",
    ampoule: "Le filament chauffe tellement qu'il brille. Trop de tension, et il fond.",
    inter: "Touche-le dans le montage pour l'ouvrir ou le fermer.",
    bouton: "Il ne laisse passer le courant que tant que tu appuies dessus. Garde le doigt (ou le clic) dessus.",
    pot: "Une résistance réglable : le curseur (la flèche) glisse sur la piste. Fais glisser le réglage ci-dessous.",
    condo: "Un petit réservoir d'électricité : il se remplit, puis se vide. Les chimiques ont un sens (+ vers le +).",
    diode: "Un sens unique pour le courant : il passe dans le sens de la flèche, pas dans l'autre.",
    source: "Une source spéciale qui impose son courant, quoi qu'on branche (jusqu'à 30 V au maximum).",
    voltmetre: "Il mesure la tension entre ses deux bornes. On le branche à côté du composant (en parallèle).",
    amperemetre: "Il mesure le courant qui le traverse. On le place dans le circuit (en série).",
  };

  /* Les réglages proposés dans le panneau, par type */
  const REGLAGES = {
    pile: [{ cle: "v", nom: "Tension", u: "V", choix: [1.5, 3, 4.5, 9, 12], min: 0, max: 30 }],
    resistance: [
      { cle: "r", nom: "Valeur", u: "Ω", choix: [10, 100, 220, 330, 470, 1000, 4700, 10000, 100000, 1e6], min: 0.1, max: 1e9 },
      { cle: "pmax", nom: "Puissance max", u: "W", choix: [0.25, 0.5, 1, 5], fmt: (v) => nombre(v) + " W" },
    ],
    led: [{ cle: "couleur", nom: "Couleur", liste: Object.keys(LED_COULEURS).map((c) => [c, c]) }],
    ampoule: [{
      cle: "modele", nom: "Modèle", liste: AMPOULES.map((a, i) => [i, a.nom]),
      lire: (p) => AMPOULES.findIndex((a) => a.vn === p.vn && a.in === p.in),
      ecrire: (p, i) => { p.vn = AMPOULES[i].vn; p.in = AMPOULES[i].in; },
    }],
    inter: [{ cle: "ferme", nom: "État", liste: [[0, "ouvert"], [1, "fermé"]] }],
    pot: [
      { cle: "r", nom: "Valeur totale", u: "Ω", choix: [1000, 10000, 100000], min: 10, max: 1e8 },
      { cle: "pos", nom: "Curseur", glissiere: true },
    ],
    condo: [
      { cle: "c", nom: "Capacité", u: "F", choix: [1e-6, 10e-6, 100e-6, 470e-6, 1000e-6], min: 1e-12, max: 10 },
      { cle: "vmax", nom: "Tension max", u: "V", choix: [6.3, 16, 25, 50] },
      { cle: "pol", nom: "Type", liste: [[1, "chimique (il a un sens)"], [0, "céramique (sans sens)"]] },
    ],
    source: [{ cle: "i", nom: "Courant", u: "A", choix: [0.001, 0.01, 0.02, 0.05, 0.1, 1], min: 0, max: 10 }],
  };

  function rPile(v) { return 0.1 + 0.12 * v; }   // résistance interne de la pile

  const DIODES = {};
  function paramDiode(e) {
    const cle = e.t === "led" ? e.p.couleur : "diode";
    if (!DIODES[cle]) {
      let nvt, is;
      if (e.t === "led") {
        nvt = 2 * 0.02585;
        is = 0.02 / Math.exp(LED_COULEURS[cle].vf / nvt);     // vf atteint à 20 mA
      } else {
        nvt = 1.9 * 0.02585;
        is = 0.01 / Math.exp(0.7 / nvt);                      // 0,7 V à 10 mA
      }
      DIODES[cle] = { nvt, is, vcrit: nvt * Math.log(nvt / (Math.SQRT2 * is)) };
    }
    return DIODES[cle];
  }

  /* ================= Dessins ================= */

  const BANDES = ["#111", "#7b3f00", "#d62828", "#f77f00", "#fcbf49", "#2a9d3f", "#1e6fd9", "#7b2cbf", "#8d8d8d", "#fafafa"];

  function anneaux(r) {
    if (!(r > 0)) return [0, 0, 0];
    let exp = Math.floor(Math.log10(r)) - 1;
    let dd = Math.round(r / Math.pow(10, exp));
    if (dd >= 100) { dd = Math.round(dd / 10); exp += 1; }
    const coul = (k) => k === -1 ? "#d4a017" : k === -2 ? "#c0c0c0" : BANDES[Math.max(0, Math.min(9, k))];
    return [BANDES[Math.floor(dd / 10)], BANDES[dd % 10], coul(exp)];
  }

  /* Le dessin du corps, dans un repère local : x le long du composant, centré en 0 */
  function corps(e) {
    const p = e.p;
    switch (e.t) {
      case "pile":
        return `<rect x="-28" y="-12" width="56" height="24" rx="4" fill="#2d2d2d"/>
          <rect x="-2" y="-12" width="30" height="24" rx="4" fill="#e67e22"/>
          <rect x="-2" y="-12" width="6" height="24" fill="#e67e22"/>
          <rect x="28" y="-5" width="4" height="10" rx="1" fill="#b8b8b8"/>
          <rect x="-24" y="-9" width="48" height="4" rx="2" fill="#fff" opacity=".18"/>`;
      case "resistance": {
        const [c1, c2, c3] = anneaux(p.r);
        return `<rect x="-26" y="-9" width="52" height="18" rx="8" fill="#e9d3a6" stroke="#a07c46" stroke-width="1.5"/>
          <rect x="-17" y="-9" width="4" height="18" fill="${c1}"/>
          <rect x="-10" y="-9" width="4" height="18" fill="${c2}"/>
          <rect x="-3" y="-9" width="4" height="18" fill="${c3}"/>
          <rect x="12" y="-9" width="4" height="18" fill="#d4a017"/>`;
      }
      case "pot":
        return `<rect x="-26" y="-9" width="52" height="18" rx="4" fill="#3d6fb6" stroke="#244b84" stroke-width="1.5"/>
          <rect x="-22" y="-2" width="44" height="4" rx="2" fill="#24344f"/>`;
      case "led": {
        const c = LED_COULEURS[p.couleur].teinte;
        return `<circle class="bas-halo" r="30" fill="${c}" opacity="0"/>
          <circle class="bas-verre" r="13" fill="${c}" fill-opacity=".3" stroke="${c}" stroke-width="2.5"/>
          <path d="M-6 -7 L6 0 L-6 7Z" fill="#fff" opacity=".95"/>
          <path d="M6.5 -7.5V7.5" stroke="#fff" stroke-width="2.5"/>`;
      }
      case "diode":
        return `<rect x="-18" y="-6" width="36" height="12" rx="3" fill="#333"/>
          <rect x="9" y="-6" width="4" height="12" fill="#d0d0d0"/>`;
      case "condo":
        if (p.pol) {
          return `<rect x="-14" y="-13" width="28" height="26" rx="5" fill="#2b58a8" stroke="#1b3a73" stroke-width="1.5"/>
            <rect class="bas-niveau" x="-11" y="-9" width="0" height="18" rx="2" fill="#ffd23f" opacity=".75"/>
            <rect x="7" y="-13" width="5" height="26" fill="#cfd8e6"/>`;
        }
        return `<ellipse rx="12" ry="14" fill="#e8a33d" stroke="#a86a12" stroke-width="1.5"/>
          <rect class="bas-niveau" x="-8" y="-6" width="0" height="12" rx="2" fill="#fff3a0" opacity=".8"/>`;
      case "inter": {
        const y = p.ferme ? 0 : -15;
        return `<rect x="-22" y="-20" width="44" height="28" fill="transparent"/>
          <path d="M-22 0H-17M17 0H22" class="bas-patte"/>
          <circle cx="-17" r="4" class="bas-borne"/><circle cx="17" r="4" class="bas-borne"/>
          <line x1="-17" y1="0" x2="16" y2="${y}" class="bas-levier"/>`;
      }
      case "bouton": {
        const y = e.appuye ? -1 : -10;
        return `<rect x="-22" y="-28" width="44" height="34" fill="transparent"/>
          <path d="M-22 0H-16M16 0H22" class="bas-patte"/>
          <circle cx="-16" r="3.5" class="bas-borne"/><circle cx="16" r="3.5" class="bas-borne"/>
          <line x1="-17" y1="${y}" x2="17" y2="${y}" class="bas-levier"/>
          <line x1="0" y1="${y}" x2="0" y2="${y - 9}" class="bas-levier"/>
          <rect x="-8" y="${y - 15}" width="16" height="7" rx="3" fill="#e74c3c"/>`;
      }
      case "ampoule":
        return `<circle class="bas-halo" r="34" fill="#ffd54a" opacity="0"/>
          <circle class="bas-verre" r="17" fill="#eef2f3" stroke="#7f8c8d" stroke-width="1.5"/>
          <path class="bas-filament" d="M-20 0H-8q8 -13 16 0H20" fill="none" stroke="#7f8c8d" stroke-width="2"/>`;
      case "source":
        return `<circle r="18" fill="#fff" stroke="#555" stroke-width="2"/>
          <path d="M-10 0H8M2 -6L9 0L2 6" stroke="#c0392b" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      case "voltmetre":
        return `<circle r="17" fill="#fff" stroke="#8e44ad" stroke-width="2.5"/>`;
      case "amperemetre":
        return `<circle r="17" fill="#fff" stroke="#16a085" stroke-width="2.5"/>`;
      default:
        return "";
    }
  }

  /* Mini dessin pour les boutons de la boîte à outils */
  function icone(t) {
    if (t === "main") {
      return `<svg viewBox="-30 -18 60 36" aria-hidden="true"><path d="M-6 -13 L-6 9 L-1 4 L3 13 L7 11 L3 2 L10 2 Z" fill="currentColor"/></svg>`;
    }
    const e = { t, p: Object.assign({}, TYPES[t].p) };
    if (t === "inter") e.p.ferme = 0;
    const h = TYPES[t].corps / 2;
    const pattes = h ? `M-30 0H${-h}M${h} 0H30` : "M-26 0H26";
    const lettre = t === "voltmetre" ? "V" : t === "amperemetre" ? "A" : "";
    return `<svg viewBox="-34 -22 68 44" aria-hidden="true"><path d="${pattes}" class="bas-patte"/>
      ${t === "fil" ? `<circle cx="-26" r="4" fill="currentColor"/><circle cx="26" r="4" fill="currentColor"/>` : ""}
      ${corps(e)}${lettre ? `<text y="6" text-anchor="middle" class="bas-lettre">${lettre}</text>` : ""}</svg>`;
  }

  /* ================= Petits sons (WebAudio) ================= */

  let audio = null;
  function son(type) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const duree = type === "pop" ? 0.25 : 0.7;
      const buf = audio.createBuffer(1, Math.floor(audio.sampleRate * duree), audio.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) {
        const t = i / d.length;
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, type === "pop" ? 6 : 2);
      }
      const src = audio.createBufferSource();
      src.buffer = buf;
      const f = audio.createBiquadFilter();
      f.type = type === "pop" ? "lowpass" : "highpass";
      f.frequency.value = type === "pop" ? 900 : 2500;
      const g = audio.createGain();
      g.gain.value = type === "pop" ? 0.5 : 0.12;
      src.connect(f).connect(g).connect(audio.destination);
      src.start();
    } catch (e) { /* pas de son, tant pis */ }
  }

  /* ================= Les gags ================= */

  function texteGag(e) {
    const p = e.p;
    const I = unite(Math.abs(e.i), "A");
    const V = unite(Math.abs(e.v), "V");
    const P = unite(Math.abs(e.pw || 0), "W");
    const hasard = (l) => l[Math.floor(Math.random() * l.length)];
    switch (e.t) {
      case "led":
        return hasard([
          { img: "renard-suie", bruit: "PSCHITT !", titre: "Le renard a grillé sa LED",
            texte: `Pfffiout ! Ma LED a fait « pschitt » et ça sent le cramé. Elle a reçu ${I}, alors qu'elle est faite pour 20 mA (30 mA grand maximum). Il lui manquait une résistance pour freiner le courant !` },
          { img: "hase-etonnee", bruit: "PSCHITT !", titre: "Adieu, petite LED",
            texte: `Euh… renard ? Ta LED vient de rendre l'âme. ${I} dedans, c'est beaucoup trop. Une LED, ça se protège toujours avec une résistance : on la calcule avec la loi d'Ohm (module 3).` },
        ]);
      case "diode":
        return { img: "renard-etonne", bruit: "PSCHITT !", titre: "La diode a lâché",
          texte: `${I} dans une petite diode faite pour 0,3 A au maximum : elle a chauffé et s'est coupée. Un sens unique, oui, mais pas une autoroute !` };
      case "resistance":
        return hasard([
          { img: "renard-suie", bruit: "FSHHH…", titre: "Ça sent le grillé !",
            texte: `Ça fume ! Ma résistance devait chauffer de ${P}, mais elle est faite pour ${unite(p.pmax, "W")} seulement. Elle a cuit comme un grille-pain. Une résistance plus grande (plus d'ohms) ou plus costaud (plus de watts) aurait tenu.` },
          { img: "hase-fumee", bruit: "FSHHH…", titre: "Résistance carbonisée",
            texte: `Kof kof… Ta résistance a dû transformer ${P} en chaleur, et elle supporte ${unite(p.pmax, "W")}. La puissance, c'est la tension fois le courant : P = U × I = ${V} × ${I}.` },
        ]);
      case "pot":
        return { img: "hase-fumee", bruit: "FSHHH…", titre: "Le potentiomètre a fumé",
          texte: `Le curseur était presque au bout : la piste ne freinait plus assez et elle a chauffé de ${P} (un petit potentiomètre supporte environ 0,25 W). Une résistance fixe en série l'aurait protégé.` };
      case "ampoule":
        return hasard([
          { img: "hase-etonnee", bruit: "CLAC !", titre: "Le filament a fondu",
            texte: `Clac ! L'ampoule est prévue pour ${unite(p.vn, "V")} et elle a reçu ${V}. Trop de tension, donc trop de courant, donc trop de chaleur : le filament a fondu.` },
          { img: "renard-etonne", bruit: "CLAC !", titre: "Mon ampoule !",
            texte: `Elle a brillé très fort… une seconde. ${V} pour une ampoule de ${unite(p.vn, "V")}, c'était trop. On choisit une pile qui a la tension écrite sur l'ampoule.` },
        ]);
      case "condo":
        if (e.raison === "envers") {
          return { img: "duo-pop", bruit: "POP !", titre: "Condensateur à l'envers !",
            texte: `POP ! Ce condensateur chimique était branché à l'envers. Ceux-là ont un sens : le + (la patte longue) vers le + de la pile. Les vrais peuvent gonfler ou éclater : c'est pour ça qu'on met des lunettes !` };
        }
        return { img: "hase-etonnee", bruit: "POP !", titre: "Trop de tension pour lui",
          texte: `POP ! Ce condensateur est écrit ${unite(p.vmax, "V")} et il a reçu ${V}. Au-delà de sa tension maximale, l'isolant à l'intérieur cède. On prend toujours un condensateur prévu pour plus que la pile.` };
      case "pile":
        return { img: "renard-doigts", bruit: "AÏE !", titre: "Court-circuit !",
          texte: `Aïe aïe, ça brûle les doigts ! Rien ne freinait le courant entre le + et le − de la pile : c'est un court-circuit. ${I} sont sortis d'un coup, la pile a chauffé et la voilà à plat. Il faut toujours quelque chose qui freine dans la boucle.` };
      default:
        return { img: "renard-perplexe", bruit: "OUPS", titre: "Oups", texte: "Quelque chose a grillé." };
    }
  }

  /* À partir de quand un composant souffre (rapport > 1 = surcharge) */
  function contrainte(e) {
    switch (e.t) {
      case "resistance": return Math.abs(e.pw) / e.p.pmax;
      case "pot": return Math.abs(e.pw) / 0.25;
      case "led": return Math.abs(e.i) / 0.03;
      case "diode": return Math.abs(e.i) / 0.3;
      case "ampoule": return Math.abs(e.v) / (1.3 * e.p.vn);
      case "condo":
        if (e.p.pol && e.v < -0.5) { e.raison = "envers"; return 1 + (-e.v); }
        e.raison = "tension";
        return Math.abs(e.v) / e.p.vmax;
      case "pile": return Math.abs(e.i) / 2;
      default: return 0;
    }
  }
  const RAPIDITE = { resistance: 1, pot: 1, led: 2, diode: 2, ampoule: 2, condo: 1.5, pile: 0.6 };

  /* ================= Exemples ================= */

  function ex(t, a, b, p, w) { return { t, a, b, p, w }; }
  const EXEMPLES = [
    { nom: "Une pile et une ampoule", e: [
      ex("pile", [2, 6], [2, 3], { v: 4.5 }), ex("fil", [2, 3], [5, 3]), ex("inter", [5, 3], [8, 3], { ferme: 1 }),
      ex("fil", [8, 3], [11, 3]), ex("ampoule", [11, 3], [11, 6]), ex("fil", [11, 6], [2, 6])] },
    { nom: "Une LED et sa résistance", e: [
      ex("pile", [2, 6], [2, 3], { v: 4.5 }), ex("fil", [2, 3], [4, 3]), ex("resistance", [4, 3], [7, 3], { r: 220 }),
      ex("fil", [7, 3], [10, 3]), ex("led", [10, 3], [10, 6]), ex("fil", [10, 6], [2, 6])] },
    { nom: "Une LED sans résistance (gag !)", e: [
      ex("pile", [2, 6], [2, 3], { v: 9 }), ex("fil", [2, 3], [6, 3]), ex("led", [6, 3], [6, 6], { couleur: "verte" }),
      ex("fil", [6, 6], [2, 6])] },
    { nom: "Le potentiomètre règle la LED", e: [
      ex("pile", [2, 6], [2, 3], { v: 9 }), ex("fil", [2, 3], [4, 3]),
      ex("pot", [4, 3], [8, 3], { r: 10000, pos: 0.3 }, [6, 2]), ex("fil", [6, 2], [10, 2]),
      ex("resistance", [10, 2], [13, 2], { r: 330 }), ex("fil", [13, 2], [14, 2]),
      ex("led", [14, 2], [14, 6], { couleur: "bleue" }), ex("fil", [14, 6], [2, 6])] },
    { nom: "Le condensateur se remplit", e: [
      ex("pile", [2, 7], [2, 3], { v: 4.5 }), ex("fil", [2, 3], [3, 3]), ex("inter", [3, 3], [6, 3]),
      ex("resistance", [6, 3], [9, 3], { r: 4700 }), ex("fil", [9, 3], [11, 3]),
      ex("condo", [11, 3], [11, 7], { c: 1000e-6 }), ex("fil", [11, 7], [2, 7]),
      ex("fil", [11, 3], [14, 3]), ex("voltmetre", [14, 3], [14, 7]), ex("fil", [14, 7], [11, 7])] },
    { nom: "La veilleuse qui s'éteint doucement", e: [
      ex("pile", [2, 7], [2, 3], { v: 4.5 }), ex("bouton", [2, 3], [5, 3]), ex("resistance", [5, 3], [8, 3], { r: 100 }),
      ex("condo", [8, 3], [8, 7], { c: 1000e-6 }), ex("fil", [8, 3], [10, 3]),
      ex("resistance", [10, 3], [13, 3], { r: 1000 }), ex("led", [13, 3], [13, 7]),
      ex("fil", [13, 7], [8, 7]), ex("fil", [8, 7], [2, 7])] },
    { nom: "Deux ampoules en parallèle", e: [
      ex("pile", [2, 7], [2, 3], { v: 4.5 }), ex("fil", [2, 3], [7, 3]), ex("ampoule", [7, 3], [7, 7]),
      ex("fil", [7, 3], [11, 3]), ex("ampoule", [11, 3], [11, 7]), ex("fil", [11, 7], [7, 7]),
      ex("amperemetre", [7, 7], [4, 7]), ex("fil", [4, 7], [2, 7])] },
  ];

  /* ================= Le simulateur ================= */

  let compteur = 0;

  function BacASable(hote) {
    const uid = "bas" + (++compteur);
    let elements = [];
    let prochainId = 1;
    let selection = null;
    let outil = "main";
    let enMarche = false;
    let vitesse = 1;
    let electrons = false;
    let temps = 0;
    let dernierTs = 0;
    let vue = { x: -CELL, y: -CELL, w: 18 * CELL, h: 11 * CELL };
    let taille = { w: 1, h: 1 };
    let nbNoeuds = 0, comptes = new Map();
    let G = new Float64Array(0), Iv = new Float64Array(0), X = new Float64Array(0);
    let historique = [];
    let filEnAttente = null;
    let geste = null;
    const doigts = new Map();
    const filesGags = [];
    let gagCourant = null;

    /* ---------- Squelette HTML ---------- */

    const racine = document.createElement("div");
    racine.className = "bas";
    racine.innerHTML = `
      <div class="bas-outils" role="toolbar" aria-label="Composants">
        ${OUTILS.map((t) => `<button type="button" data-outil="${t}" title="${t === "main" ? "Choisir et déplacer" : TYPES[t].nom}">
          ${icone(t)}<span>${t === "main" ? "Choisir" : TYPES[t].nom}</span></button>`).join("")}
      </div>
      <div class="bas-zone">
        <svg class="bas-svg" tabindex="0" role="application" aria-label="Plan de travail du simulateur">
          <defs>
            <pattern id="${uid}-grille" width="${CELL}" height="${CELL}" patternUnits="userSpaceOnUse" x="${-CELL / 2}" y="${-CELL / 2}">
              <circle cx="${CELL / 2}" cy="${CELL / 2}" r="1.8" class="bas-point"/>
            </pattern>
          </defs>
          <rect class="bas-fond" x="-40000" y="-40000" width="80000" height="80000" fill="url(#${uid}-grille)"/>
          <g class="bas-elements"></g>
          <g class="bas-noeuds"></g>
          <g class="bas-fantome"></g>
          <g class="bas-poignees"></g>
          <g class="bas-effets"></g>
        </svg>
        <div class="bas-aide"></div>
        <div class="bas-temps"></div>
        <div class="bas-zoom">
          <button type="button" data-action="zoom+" title="Zoomer" aria-label="Zoomer">+</button>
          <button type="button" data-action="zoom-" title="Dézoomer" aria-label="Dézoomer">−</button>
          <button type="button" data-action="recentrer" title="Tout voir" aria-label="Tout voir">⤢</button>
        </div>
        <div class="bas-infobulle" hidden></div>
        <div class="bas-gag" hidden>
          <img alt="">
          <div class="bas-gag-bulle">
            <strong class="bas-gag-titre"></strong>
            <p class="bas-gag-texte"></p>
            <div class="bas-gag-actions">
              <button type="button" data-gag="reparer">🔧 Réparer</button>
              <button type="button" data-gag="ok">Compris !</button>
            </div>
          </div>
        </div>
      </div>
      <div class="bas-commandes">
        <button type="button" class="bas-play" data-action="play">▶ Lancer</button>
        <button type="button" data-action="zero" title="Remettre le temps à zéro et vider les condensateurs">⟲ Remise à zéro</button>
        <label>Temps
          <select data-reglage="vitesse">
            <option value="1">normal</option>
            <option value="0.1">ralenti ×10</option>
            <option value="0.01">très ralenti ×100</option>
          </select>
        </label>
        <label>Billes
          <select data-reglage="sens">
            <option value="0">sens du courant (+ → −)</option>
            <option value="1">sens des électrons (− → +)</option>
          </select>
        </label>
        <label>Exemples
          <select data-reglage="exemple">
            <option value="">choisir…</option>
            ${EXEMPLES.map((x, i) => `<option value="${i}">${x.nom}</option>`).join("")}
          </select>
        </label>
        <button type="button" data-action="annuler">↶ Annuler</button>
        <button type="button" data-action="reparer-tout">🔧 Tout réparer</button>
        <button type="button" data-action="effacer">🗑 Tout effacer</button>
        <button type="button" data-action="partager">🔗 Partager</button>
        <button type="button" data-action="plein">⛶ Plein écran</button>
      </div>
      <div class="bas-panneau"></div>
      <p class="bas-message" aria-live="polite"></p>`;
    hote.replaceWith(racine);

    const $ = (s) => racine.querySelector(s);
    const svg = $(".bas-svg");
    const zone = $(".bas-zone");
    const coucheEl = $(".bas-elements");
    const coucheNoeuds = $(".bas-noeuds");
    const coucheFantome = $(".bas-fantome");
    const couchePoignees = $(".bas-poignees");
    const coucheEffets = $(".bas-effets");
    const panneau = $(".bas-panneau");
    const message = $(".bas-message");
    const infobulle = $(".bas-infobulle");
    const aide = $(".bas-aide");
    const horloge = $(".bas-temps");
    const boutonPlay = $(".bas-play");
    const gagBoite = $(".bas-gag");

    function dire(txt) { message.textContent = txt; }

    /* ---------- Éléments ---------- */

    function wiperAuto(a, b) {
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const L = Math.hypot(dx, dy) || 1;
      return [Math.round((a[0] + b[0]) / 2 + dy / L), Math.round((a[1] + b[1]) / 2 - dx / L)];
    }

    function nouvelElement(t, a, b, p, w) {
      const e = {
        id: prochainId++, t, a: [a[0], a[1]], b: [b[0], b[1]],
        p: Object.assign({}, TYPES[t].p, p || {}),
        v: 0, i: 0, pw: 0, vprev: 0, vd: 0, stress: 0, grille: false, surcharge: false,
        phases: [0, 0, 0], limite: 0, appuye: false,
      };
      if (t === "pot") e.w = w ? [w[0], w[1]] : wiperAuto(a, b);
      return e;
    }

    function pins(e) { return e.t === "pot" ? [e.a, e.b, e.w] : [e.a, e.b]; }
    function longueur(a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); }
    function cle(p) { return p[0] + "," + p[1]; }

    function topologie() {
      const index = new Map();
      comptes = new Map();
      let n = 0;
      for (const e of elements) {
        e.n = pins(e).map((p) => {
          const k = cle(p);
          if (!index.has(k)) index.set(k, n++);
          comptes.set(k, (comptes.get(k) || 0) + 1);
          return index.get(k);
        });
      }
      if (n !== nbNoeuds) {
        nbNoeuds = n;
        G = new Float64Array(n * n);
        Iv = new Float64Array(n);
        X = new Float64Array(n);
      }
    }

    /* ---------- Le moteur (analyse nodale) ---------- */

    function cond(a, b, g) {
      const n = nbNoeuds;
      G[a * n + a] += g; G[b * n + b] += g;
      G[a * n + b] -= g; G[b * n + a] -= g;
    }
    /* courant i qui traverse l'élément de a vers b */
    function cour(a, b, i) { Iv[a] -= i; Iv[b] += i; }

    function gLineaire(e) {
      const p = e.p;
      switch (e.t) {
        case "fil": case "amperemetre": return GFIL;
        case "voltmetre": return 1e-7;
        case "resistance": return e.grille ? GOFF : 1 / Math.max(p.r, 1e-3);
        case "ampoule": return e.grille ? GOFF : p.in / p.vn;
        case "inter": return p.ferme ? GFIL : GOFF;
        case "bouton": return e.appuye ? GFIL : GOFF;
        default: return 0;
      }
    }

    function gPot(e) {
      if (e.grille) return [GOFF, GOFF];
      const r = e.p.r;
      return [1 / Math.max(r * e.p.pos, 0.5), 1 / Math.max(r * (1 - e.p.pos), 0.5)];
    }

    function tamponner(e, dt) {
      const [a, b, w] = e.n;
      const p = e.p;
      switch (e.t) {
        case "pile": {
          const r = rPile(p.v);
          cond(a, b, 1 / r);
          cour(a, b, (e.grille ? 0 : p.v) / r);
          break;
        }
        case "source":
          if (e.limite) { cond(a, b, 1); cour(a, b, VCOMP * e.limite); } else cour(a, b, p.i);
          break;
        case "condo": {
          if (e.grille) { cond(a, b, GOFF); break; }
          const g = p.c / dt;
          cond(a, b, g);
          cour(a, b, -g * e.vprev);
          break;
        }
        case "led": case "diode": {
          if (e.grille) { cond(a, b, GOFF); break; }
          const d = paramDiode(e);
          const ex = Math.exp(Math.min(e.vd / d.nvt, 90));
          const id = d.is * (ex - 1);
          const gd = d.is * ex / d.nvt + 1e-12;
          cond(a, b, gd);
          cour(a, b, id - gd * e.vd);
          break;
        }
        case "pot": {
          const [g1, g2] = gPot(e);
          cond(a, w, g1); cond(w, b, g2);
          break;
        }
        default:
          cond(a, b, gLineaire(e));
      }
    }

    /* Met à jour les modèles non linéaires ; renvoie true si c'est stable */
    function nonLineaire(e, x) {
      const [a, b] = e.n;
      if (e.t === "led" || e.t === "diode") {
        if (e.grille) return true;
        const d = paramDiode(e);
        let vn = x[a] - x[b];
        const vo = e.vd;
        if (vn > d.vcrit && Math.abs(vn - vo) > 2 * d.nvt) {
          if (vo > 0) {
            const arg = 1 + (vn - vo) / d.nvt;
            vn = arg > 0 ? vo + d.nvt * Math.log(arg) : d.vcrit;
          } else {
            vn = d.nvt * Math.log(vn / d.nvt);
          }
        }
        e.vd = vn;
        return Math.abs(vn - vo) < 1e-7 + 1e-6 * Math.abs(vn);
      }
      if (e.t === "source") {
        const v = x[b] - x[a];
        if (!e.limite && Math.abs(v) > VCOMP) { e.limite = Math.sign(e.p.i) || 1; return false; }
        if (e.limite) {
          const i = VCOMP * e.limite - v;
          if (Math.abs(i) > Math.abs(e.p.i) || Math.sign(i) !== e.limite) { e.limite = 0; return false; }
        }
      }
      return true;
    }

    function gauss(n, A, b) {
      for (let k = 0; k < n; k++) {
        let piv = k, max = Math.abs(A[k * n + k]);
        for (let i = k + 1; i < n; i++) {
          const v = Math.abs(A[i * n + k]);
          if (v > max) { max = v; piv = i; }
        }
        if (max < 1e-300) continue;
        if (piv !== k) {
          for (let j = k; j < n; j++) {
            const t = A[k * n + j]; A[k * n + j] = A[piv * n + j]; A[piv * n + j] = t;
          }
          const t = b[k]; b[k] = b[piv]; b[piv] = t;
        }
        const d = A[k * n + k];
        for (let i = k + 1; i < n; i++) {
          const f = A[i * n + k] / d;
          if (f === 0) continue;
          for (let j = k; j < n; j++) A[i * n + j] -= f * A[k * n + j];
          b[i] -= f * b[k];
        }
      }
      for (let k = n - 1; k >= 0; k--) {
        let s = b[k];
        for (let j = k + 1; j < n; j++) s -= A[k * n + j] * b[j];
        const d = A[k * n + k];
        b[k] = Math.abs(d) < 1e-300 ? 0 : s / d;
      }
      return b;
    }

    /* Calcule l'état du circuit pour un pas de temps dt.
       avance = false : simple « photo » de l'instant présent (pause). */
    function calculer(dt, avance) {
      const n = nbNoeuds;
      if (!n) return;
      for (let it = 0; it < 100; it++) {
        G.fill(0); Iv.fill(0);
        for (let i = 0; i < n; i++) G[i * n + i] = GMIN;
        for (const e of elements) tamponner(e, dt);
        X.set(Iv);
        gauss(n, G, X);
        let stable = true;
        for (const e of elements) {
          if (e.t === "led" || e.t === "diode" || e.t === "source") stable = nonLineaire(e, X) && stable;
        }
        if (stable) break;
      }
      if (!X.every(isFinite)) {
        // calcul impossible (cas extrême) : on repart de zéro plutôt que d'afficher n'importe quoi
        for (const e of elements) { e.vprev = 0; e.vd = 0; e.limite = 0; }
        X.fill(0);
      }
      for (const e of elements) resultat(e, X, dt, avance);
    }

    function resultat(e, x, dt, avance) {
      const [a, b, w] = e.n;
      const p = e.p;
      const v = x[a] - x[b];
      switch (e.t) {
        case "pile": {
          e.v = -v;                                   // tension entre + et −
          e.i = ((e.grille ? 0 : p.v) - e.v) / rPile(p.v);
          e.pw = e.v * e.i;
          break;
        }
        case "source":
          e.v = -v;
          e.i = e.limite ? VCOMP * e.limite - e.v : p.i;
          e.pw = e.v * e.i;
          break;
        case "condo":
          e.v = v;
          e.i = e.grille ? 0 : p.c / dt * (v - e.vprev);
          if (!avance) e.i = 0;
          if (avance) e.vprev = v;
          e.pw = e.v * e.i;
          break;
        case "led": case "diode": {
          e.v = v;
          if (e.grille) { e.i = 0; e.pw = 0; break; }
          const d = paramDiode(e);
          e.i = d.is * (Math.exp(Math.min(e.vd / d.nvt, 90)) - 1);
          e.pw = e.v * e.i;
          break;
        }
        case "pot": {
          const [g1, g2] = gPot(e);
          e.v = v;
          e.ia = (x[a] - x[w]) * g1;
          e.ib = (x[w] - x[b]) * g2;
          e.iw = e.ib - e.ia;
          e.i = e.ia;
          e.pw = (x[a] - x[w]) * e.ia + (x[w] - x[b]) * e.ib;
          break;
        }
        default:
          e.v = v;
          e.i = v * gLineaire(e);
          e.pw = e.v * e.i;
      }
    }

    function apercu() {
      calculer(1e-9, false);
      majVisuels(0);
    }

    /* ---------- Dessin ---------- */

    function monde(p) { return { x: p[0] * CELL, y: p[1] * CELL }; }

    function geometrie(e) {
      const A = monde(e.a), B = monde(e.b);
      const dx = B.x - A.x, dy = B.y - A.y;
      const L = Math.hypot(dx, dy) || 1;
      const ux = dx / L, uy = dy / L;
      const M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
      const h = TYPES[e.t].corps / 2;
      let nx = uy, ny = -ux;                          // perpendiculaire (vers le haut pour un composant horizontal)
      if (e.t === "pot") {
        const W = monde(e.w);
        if ((W.x - M.x) * nx + (W.y - M.y) * ny > 0) { nx = -nx; ny = -ny; }
      }
      return { A, B, M, ux, uy, nx, ny, h, ang: Math.atan2(dy, dx) * 180 / Math.PI,
        P1: { x: M.x - ux * h, y: M.y - uy * h }, P2: { x: M.x + ux * h, y: M.y + uy * h } };
    }

    function etiquette(e) {
      const p = e.p;
      switch (e.t) {
        case "pile": return e.grille ? "à plat" : unite(p.v, "V");
        case "resistance": return unite(p.r, "Ω");
        case "pot": return unite(p.r, "Ω");
        case "led": return "LED " + p.couleur;
        case "ampoule": return unite(p.vn, "V");
        case "condo": return unite(p.c, "F");
        case "source": return unite(p.i, "A");
        case "voltmetre": return unite(propre(e.v), "V");
        case "amperemetre": return unite(propre(e.i), "A");
        default: return "";
      }
    }

    function svgElement(e, fantome) {
      const g = geometrie(e);
      const { A, B, M, P1, P2, ux, uy, nx, ny, h } = g;
      const f = (n) => n.toFixed(1);
      const pattes = h
        ? `M${f(A.x)} ${f(A.y)}L${f(P1.x)} ${f(P1.y)}M${f(P2.x)} ${f(P2.y)}L${f(B.x)} ${f(B.y)}`
        : `M${f(A.x)} ${f(A.y)}L${f(B.x)} ${f(B.y)}`;
      let billes = [`M${f(A.x)} ${f(A.y)}L${f(B.x)} ${f(B.y)}`];
      let hit = billes[0];
      let extra = "";
      if (e.t === "pot") {
        const W = monde(e.w);
        const T = { x: P1.x + ux * 52 * e.p.pos, y: P1.y + uy * 52 * e.p.pos };
        const Tb = { x: T.x - nx * 10, y: T.y - ny * 10 };          // pointe de la flèche, sur la piste
        const Tq = { x: T.x - nx * 22, y: T.y - ny * 22 };
        billes = [`M${f(A.x)} ${f(A.y)}L${f(T.x)} ${f(T.y)}`, `M${f(T.x)} ${f(T.y)}L${f(B.x)} ${f(B.y)}`,
          `M${f(W.x)} ${f(W.y)}L${f(Tq.x)} ${f(Tq.y)}L${f(T.x)} ${f(T.y)}`];
        hit += `M${f(W.x)} ${f(W.y)}L${f(Tq.x)} ${f(Tq.y)}`;
        const ax = -nx, ay = -ny;                                 // direction de la flèche
        const bx = ux * 6, by = uy * 6;
        extra = `<path class="bas-patte" d="M${f(W.x)} ${f(W.y)}L${f(Tq.x)} ${f(Tq.y)}L${f(Tb.x - ax * 6)} ${f(Tb.y - ay * 6)}"/>
          <path d="M${f(Tb.x)} ${f(Tb.y)}L${f(Tb.x - ax * 9 + bx)} ${f(Tb.y - ay * 9 + by)}L${f(Tb.x - ax * 9 - bx)} ${f(Tb.y - ay * 9 - by)}Z" fill="#f2c94c" stroke="#7a5b00" stroke-width="1"/>`;
      }
      // signes + et − (non tournés, pour rester lisibles)
      let signes = "";
      const signe = (P, s) => `<text x="${f(P.x - nx * 17)}" y="${f(P.y - ny * 17 + 5)}" text-anchor="middle" class="bas-signe">${s}</text>`;
      if (e.t === "pile") signes = signe(P2, "+") + signe(P1, "−");
      if (e.t === "led" || (e.t === "condo" && e.p.pol)) signes = signe(P1, "+");
      // étiquette
      const lab = etiquette(e);
      let texte = "";
      if (lab) {
        const d = e.t === "led" || e.t === "ampoule" ? 30 : 24;
        const tx = M.x + nx * d, ty = M.y + ny * d + 4;
        const ancre = nx > 0.5 ? "start" : nx < -0.5 ? "end" : "middle";
        const cls = e.t === "voltmetre" || e.t === "amperemetre" ? "bas-val bas-lecture" : "bas-val";
        texte = `<text x="${f(tx)}" y="${f(ty)}" text-anchor="${ancre}" class="${cls}">${lab}</text>`;
      }
      const lettre = e.t === "voltmetre" ? "V" : e.t === "amperemetre" ? "A" : "";
      const classes = ["bas-el", "bas-" + e.t];
      if (fantome) classes.push("fantome");
      if (!fantome && selection === e) classes.push("choisi");
      if (e.grille) classes.push("grille");
      return `<g class="${classes.join(" ")}" data-id="${e.id}">
        <path class="bas-hit" d="${hit}"/>
        <path class="bas-patte" d="${pattes}"/>
        ${billes.map((d) => `<path class="bas-billes" d="${d}"/>`).join("")}
        <g class="bas-corps" transform="translate(${f(M.x)},${f(M.y)}) rotate(${g.ang.toFixed(2)})">${corps(e)}</g>
        ${extra}
        ${lettre ? `<text x="${f(M.x)}" y="${f(M.y + 6)}" text-anchor="middle" class="bas-lettre">${lettre}</text>` : ""}
        ${signes}${texte}
      </g>`;
    }

    function dessinerTout() {
      coucheEl.innerHTML = elements.map((e) => svgElement(e)).join("");
      for (const e of elements) {
        const g = coucheEl.querySelector(`[data-id="${e.id}"]`);
        e.dom = {
          g,
          billes: Array.from(g.querySelectorAll(".bas-billes")),
          halo: g.querySelector(".bas-halo"),
          verre: g.querySelector(".bas-verre"),
          filament: g.querySelector(".bas-filament"),
          niveau: g.querySelector(".bas-niveau"),
          val: g.querySelector(".bas-val"),
        };
      }
      // les nœuds : points de connexion, pattes libres en rouge
      let s = "";
      comptes.forEach((c, k) => {
        const [x, y] = k.split(",").map(Number);
        if (c === 1) s += `<circle cx="${x * CELL}" cy="${y * CELL}" r="4.5" class="bas-libre"/>`;
        else if (c === 2) s += `<circle cx="${x * CELL}" cy="${y * CELL}" r="3.5" class="bas-relie"/>`;
        else s += `<circle cx="${x * CELL}" cy="${y * CELL}" r="5.5" class="bas-jonction"/>`;
      });
      coucheNoeuds.innerHTML = s;
      dessinerPoignees();
    }

    function dessinerPoignees() {
      if (!selection) { couchePoignees.innerHTML = ""; return; }
      const noms = selection.t === "pot" ? ["a", "b", "w"] : ["a", "b"];
      couchePoignees.innerHTML = noms.map((k) => {
        const P = monde(selection[k]);
        return `<circle cx="${P.x}" cy="${P.y}" r="11" class="bas-poignee" data-pin="${k}"/>`;
      }).join("");
    }

    /* Met à jour ce qui bouge à chaque image : billes, lumières, mesures */
    function majVisuels(dtReel) {
      let vRef = 0;
      for (const e of elements) if (e.t === "pile" && !e.grille) vRef = Math.max(vRef, e.p.v);
      vRef = vRef || 5;
      for (const e of elements) {
        const d = e.dom;
        if (!d) continue;
        const courants = e.t === "pot" ? [e.ia || 0, e.ib || 0, e.iw || 0] : [e.i];
        d.billes.forEach((path, k) => {
          const i = courants[k] || 0;
          if (Math.abs(i) < 1e-6) { path.style.opacity = 0; return; }
          const v = 140 * Math.abs(i) / (Math.abs(i) + 0.01) * Math.sign(i) * (electrons ? -1 : 1);
          e.phases[k] = (e.phases[k] + v * dtReel) % 1e6;
          path.style.opacity = 1;
          path.style.strokeDashoffset = (-e.phases[k]).toFixed(1);
        });
        if (e.t === "led" && d.verre) {
          const b = e.grille ? 0 : Math.min(1, Math.pow(Math.max(0, e.i) / 0.02, 0.6));
          d.verre.setAttribute("fill-opacity", (0.3 + 0.7 * b).toFixed(2));
          d.halo.setAttribute("opacity", (0.85 * b).toFixed(2));
        }
        if (e.t === "ampoule" && d.verre) {
          const pn = e.p.vn * e.p.in;
          const b = e.grille ? 0 : Math.min(1, Math.pow(Math.abs(e.pw) / pn, 0.7));
          const r = Math.round(238 + 17 * b), gg = Math.round(242 - 7 * b), bb = Math.round(243 - 143 * b);
          d.verre.setAttribute("fill", `rgb(${r},${gg},${bb})`);
          d.halo.setAttribute("opacity", (0.8 * b).toFixed(2));
          d.filament.setAttribute("stroke", b > 0.05 ? "#e67e22" : "#7f8c8d");
        }
        if (e.t === "condo" && d.niveau) {
          const frac = Math.max(0, Math.min(1, Math.abs(e.v) / vRef));
          d.niveau.setAttribute("width", ((e.p.pol ? 18 : 16) * frac).toFixed(1));
        }
        if ((e.t === "voltmetre" || e.t === "amperemetre") && d.val) d.val.textContent = etiquette(e);
        d.g.classList.toggle("surcharge", e.surcharge && !e.grille);
      }
      horloge.textContent = `t = ${temps < 100 ? temps.toFixed(2).replace(".", ",") : Math.round(temps)} s`;
      majMesures();
    }

    /* ---------- Surcharges et gags ---------- */

    function verifierSurcharges(dtReel) {
      for (const e of elements) {
        if (e.grille || !RAPIDITE[e.t]) { e.surcharge = false; continue; }
        const r = contrainte(e);
        e.surcharge = r > 1;
        if (r > 1) e.stress += Math.min(r - 1, 4) * RAPIDITE[e.t] * dtReel;
        else e.stress = Math.max(0, e.stress - 0.3 * dtReel);
        if (e.stress >= 1) griller(e);
      }
    }

    function griller(e) {
      const gag = texteGag(e);
      e.grille = true;
      e.surcharge = false;
      e.stress = 0;
      dessinerTout();
      fumee(e, gag.bruit);
      son(e.t === "condo" || e.t === "ampoule" ? "pop" : "pschitt");
      filesGags.push({ e, gag });
      if (!gagCourant) gagSuivant();
      racine.dispatchEvent(new CustomEvent("sim:etat", { bubbles: true, detail: { sim: "bac-a-sable", grille: e.t } }));
    }

    function fumee(e, bruit) {
      const { M } = geometrie(e);
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("transform", `translate(${M.x},${M.y})`);
      g.setAttribute("class", "bas-fumee");
      g.innerHTML = `
        <circle r="9" style="animation-delay:0s"/><circle r="7" cx="6" style="animation-delay:.35s"/>
        <circle r="8" cx="-5" style="animation-delay:.7s"/><circle r="6" cx="3" style="animation-delay:1.05s"/>
        <text class="bas-bruit" y="-28" text-anchor="middle">${bruit}</text>`;
      coucheEffets.appendChild(g);
      setTimeout(() => g.remove(), 4200);
    }

    /* Le duo choisi dans les Réglages (duo.js) : prénoms et images des ados ou des grands. */
    function perso(t) {
      const D = window.CircuitsDuo;
      if (!D || D.jeu() === "kids") return t;
      return t.replace(/\b[Ll]e renard\b/g, D.nom("renard"))
              .replace(/\b[Ll]a hase\b/g, D.nom("hase"))
              .replace(/\brenard\b/g, D.nom("renard"));
    }

    function gagSuivant() {
      gagCourant = filesGags.shift() || null;
      if (!gagCourant) { gagBoite.hidden = true; return; }
      const { gag } = gagCourant;
      const img = gagBoite.querySelector("img");
      img.src = window.CircuitsDuo ? window.CircuitsDuo.image(gag.img) : MASCOTTES + gag.img + ".webp";
      img.alt = perso(gag.img.startsWith("renard") ? "Le renard" : gag.img.startsWith("duo") ? "Le renard et la hase" : "La hase");
      gagBoite.classList.toggle("bas-gag-scene", gag.img.startsWith("duo"));
      gagBoite.querySelector('[data-gag="reparer"]').hidden = !gagCourant.e;
      gagBoite.querySelector(".bas-gag-titre").textContent = perso(gag.titre);
      gagBoite.querySelector(".bas-gag-texte").textContent = perso(gag.texte);
      gagBoite.hidden = false;
    }

    function reparer(e) {
      e.grille = false; e.stress = 0; e.surcharge = false; e.vd = 0;
      if (e.t === "condo") e.vprev = 0;
    }

    /* ---------- Mesures (survol et panneau) ---------- */

    function mesures(e) {
      const p = e.p;
      const U = unite(propre(e.v), "V");
      const I = unite(propre(e.i), "A");
      const P = unite(propre(Math.abs(e.pw)), "W");
      switch (e.t) {
        case "fil": return `Courant : ${unite(propre(Math.abs(e.i)), "A")}`;
        case "amperemetre": return `L'ampèremètre mesure ${I}`;
        case "voltmetre": return `Le voltmètre mesure ${U}`;
        case "pile":
          if (e.grille) return "Pile à plat : elle a tout donné dans le court-circuit.";
          return `Tension entre + et − : ${U} · elle débite ${I}`;
        case "source":
          return `Elle impose ${unite(p.i, "A")} · tension à ses bornes ${U}` + (e.limite ? " (elle est au maximum : 30 V !)" : "");
        case "led": {
          if (e.grille) return "LED grillée : le courant ne passe plus.";
          if (e.i < 1e-5) {
            return e.v < 0 ? `Éteinte : elle est à l'envers (${U}), le courant ne passe pas.`
              : `Éteinte : ${U}, pas assez pour passer son seuil (environ ${nombre(LED_COULEURS[p.couleur].vf)} V).`;
          }
          const pct = Math.round(Math.min(1, e.i / 0.02) * 100);
          return `U = ${U} · I = ${I} · éclat ${pct} %` + (e.i > 0.025 ? " · attention, elle chauffe !" : "");
        }
        case "diode":
          if (e.grille) return "Diode grillée.";
          return e.v < 0 ? `Bloquée (${U}) : le courant ne passe pas dans ce sens.` : `U = ${U} · I = ${I}`;
        case "condo":
          if (e.grille) return "Condensateur éclaté.";
          return `Tension : ${U} · courant : ${I}` + (enMarche ? "" : " (lance le temps pour le voir se remplir)");
        case "inter":
          return p.ferme ? `Fermé : le courant passe (${I}).` : `Ouvert : le courant ne passe pas (${U} entre ses bornes).`;
        case "bouton":
          return e.appuye ? `Appuyé : le courant passe (${I}).` : "Relâché : appuie dessus dans le montage !";
        case "pot":
          if (e.grille) return "Potentiomètre grillé.";
          return `Curseur à ${Math.round(p.pos * 100)} % : ${unite(p.r * p.pos, "Ω")} d'un côté, ${unite(p.r * (1 - p.pos), "Ω")} de l'autre · P = ${P}`;
        case "ampoule":
          if (e.grille) return "Ampoule grillée : le filament est coupé.";
          return `U = ${U} · I = ${I} · P = ${P}`;
        case "resistance":
          if (e.grille) return "Résistance carbonisée : elle ne conduit plus.";
          return `U = ${U} · I = ${I} · P = ${P}` + (Math.abs(e.pw) > p.pmax ? " · elle chauffe trop !" : "");
        default:
          return `U = ${U} · I = ${I}`;
      }
    }

    let survol = null, survolPos = null;
    function majMesures() {
      const m = panneau.querySelector(".bas-mesure");
      if (m && selection) m.textContent = mesures(selection);
      if (survol && survolPos && elements.includes(survol)) {
        infobulle.innerHTML = `<strong>${TYPES[survol.t].nom}</strong><br>${mesures(survol)}`;
        infobulle.hidden = false;
        const zw = zone.clientWidth;
        infobulle.style.left = Math.min(survolPos.x + 14, zw - infobulle.offsetWidth - 6) + "px";
        infobulle.style.top = (survolPos.y + 16) + "px";
      } else {
        infobulle.hidden = true;
      }
    }

    /* ---------- Panneau de réglages ---------- */

    function afficherPanneau() {
      const e = selection;
      if (!e) {
        panneau.innerHTML = elements.length
          ? `<p class="bas-astuce">Touche un composant pour le régler et lire ses mesures.</p>`
          : `<p class="bas-astuce">Le plan de travail est vide : choisis un composant dans la boîte à outils, puis touche la grille pour le poser. Ou charge un exemple !</p>`;
        return;
      }
      const T = TYPES[e.t];
      let h = `<div class="bas-panneau-tete"><span class="bas-panneau-icone">${icone(e.t)}</span>
        <strong>${T.nom}</strong><span class="bas-astuce">${ASTUCES[e.t] || ""}</span></div>`;
      for (const r of REGLAGES[e.t] || []) {
        const val = r.lire ? r.lire(e.p) : e.p[r.cle];
        h += `<div class="bas-reglage" data-cle="${r.cle}"><span class="bas-legende">${r.nom}</span>`;
        if (r.glissiere) {
          h += `<input type="range" min="0" max="100" step="1" value="${Math.round(val * 100)}" data-glissiere="${r.cle}">`;
        } else if (r.liste) {
          h += r.liste.map(([v, nom]) => `<button type="button" data-val="${v}" class="${String(v) === String(val) ? "actif" : ""}">${nom}</button>`).join("");
        } else {
          h += r.choix.map((v) => `<button type="button" data-val="${v}" class="${Math.abs(v - val) < 1e-15 ? "actif" : ""}">${r.fmt ? r.fmt(v) : unite(v, r.u)}</button>`).join("");
          if (r.min !== undefined) {
            h += `<label class="bas-autre">autre : <input type="text" inputmode="decimal" size="7" value="${unite(val, r.u)}" data-saisie="${r.cle}"></label>`;
          }
        }
        h += `</div>`;
      }
      if (e.t === "bouton") {
        h += `<div class="bas-reglage"><button type="button" class="bas-appui" data-action="appui">✋ Appuyer (garde le doigt dessus)</button></div>`;
      }
      h += `<p class="bas-mesure"></p>
        <div class="bas-reglage bas-actions">
          <button type="button" data-action="tourner">↻ Tourner</button>
          <button type="button" data-action="inverser">⇄ Retourner</button>
          ${e.grille ? `<button type="button" data-action="reparer">🔧 Réparer</button>` : ""}
          <button type="button" data-action="supprimer">🗑 Supprimer</button>
        </div>`;
      panneau.innerHTML = h;
      majMesures();
    }

    function changerReglage(cleR, valeur) {
      const e = selection;
      if (!e) return;
      const r = (REGLAGES[e.t] || []).find((x) => x.cle === cleR);
      if (!r) return;
      if (r.ecrire) r.ecrire(e.p, Number(valeur));
      else if (r.liste && typeof r.liste[0][0] === "string") e.p[cleR] = valeur;
      else e.p[cleR] = Number(valeur);
      apresModif(true);
      afficherPanneau();
    }

    panneau.addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      const reg = b.closest(".bas-reglage[data-cle]");
      if (reg && b.dataset.val !== undefined) { changerReglage(reg.dataset.cle, b.dataset.val); return; }
      const e = selection;
      if (!e) return;
      switch (b.dataset.action) {
        case "tourner": {
          const rot = (p) => [e.a[0] - (p[1] - e.a[1]), e.a[1] + (p[0] - e.a[0])];
          e.b = rot(e.b);
          if (e.w) e.w = rot(e.w);
          apresModif(true);
          break;
        }
        case "inverser": {
          const t = e.a; e.a = e.b; e.b = t;
          apresModif(true);
          break;
        }
        case "reparer": reparer(e); apresModif(false); afficherPanneau(); break;
        case "supprimer": supprimer(e); break;
      }
    });
    panneau.addEventListener("change", (ev) => {
      const inp = ev.target;
      if (inp.dataset.saisie) {
        const r = REGLAGES[selection.t].find((x) => x.cle === inp.dataset.saisie);
        const v = lireValeur(inp.value);
        if (!isFinite(v) || v < r.min || v > r.max) {
          dire(`Je n'ai pas compris « ${inp.value} ». Essaie par exemple ${unite(r.choix[1], r.u)} (entre ${unite(r.min, r.u)} et ${unite(r.max, r.u)}).`);
          afficherPanneau();
          return;
        }
        changerReglage(inp.dataset.saisie, v);
      }
    });
    panneau.addEventListener("input", (ev) => {
      const inp = ev.target;
      if (inp.dataset.glissiere && selection) {
        selection.p[inp.dataset.glissiere] = Number(inp.value) / 100;
        apresModif(false);
      }
    });
    panneau.addEventListener("change", (ev) => {
      if (ev.target.dataset.glissiere) memoriser();
    });
    // bouton poussoir depuis le panneau
    panneau.addEventListener("pointerdown", (ev) => {
      if (ev.target.closest('[data-action="appui"]') && selection && selection.t === "bouton") {
        appuyer(selection, true);
        const lacher = () => { appuyer(selection, false); window.removeEventListener("pointerup", lacher); window.removeEventListener("pointercancel", lacher); };
        window.addEventListener("pointerup", lacher);
        window.addEventListener("pointercancel", lacher);
      }
    });

    function appuyer(e, oui) {
      if (!e || e.appuye === oui) return;
      e.appuye = oui;
      dessinerTout();
      if (!enMarche) apercu(); else majVisuels(0);
    }

    function supprimer(e) {
      elements = elements.filter((x) => x !== e);
      if (selection === e) selection = null;
      apresModif(true);
      afficherPanneau();
    }

    /* Après un changement : on recalcule, on redessine, on mémorise */
    function apresModif(structure) {
      topologie();
      dessinerTout();
      if (!enMarche) apercu(); else majVisuels(0);
      if (structure !== false) memoriser();
    }

    /* ---------- Sauvegarde, partage, annulation ---------- */

    function exporter() {
      return {
        v: 1,
        e: elements.map((e) => {
          const o = { t: e.t, a: e.a, b: e.b };
          if (e.w) o.w = e.w;
          const p = {};
          for (const k of Object.keys(TYPES[e.t].p)) if (e.p[k] !== TYPES[e.t].p[k]) p[k] = e.p[k];
          if (Object.keys(p).length) o.p = p;
          return o;
        }),
      };
    }

    function encoder(obj) {
      const s = JSON.stringify(obj);
      return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    function decoder(str) {
      let s = str.replace(/-/g, "+").replace(/_/g, "/");
      while (s.length % 4) s += "=";
      return JSON.parse(decodeURIComponent(escape(atob(s))));
    }

    const pointValide = (p) => Array.isArray(p) && p.length === 2 && p.every((x) => Number.isInteger(x) && Math.abs(x) < 5000);

    function importer(obj) {
      if (!obj || !Array.isArray(obj.e)) throw new Error("format");
      const liste = [];
      for (const o of obj.e) {
        if (!o || !TYPES[o.t] || !pointValide(o.a) || !pointValide(o.b)) continue;
        if (o.a[0] === o.b[0] && o.a[1] === o.b[1]) continue;
        const p = {};
        const def = TYPES[o.t].p;
        if (o.p && typeof o.p === "object") {
          for (const k of Object.keys(def)) {
            const v = o.p[k];
            if (typeof def[k] === "number" && typeof v === "number" && isFinite(v)) p[k] = v;
            if (k === "couleur" && LED_COULEURS[v]) p[k] = v;
          }
        }
        if (p.pos !== undefined) p.pos = Math.max(0, Math.min(1, p.pos));
        if (o.t === "ampoule" && (p.vn <= 0 || p.in <= 0)) { delete p.vn; delete p.in; }
        if (o.t === "pot" && (!pointValide(o.w) || cle(o.w) === cle(o.a) || cle(o.w) === cle(o.b))) o.w = null;
        liste.push(nouvelElement(o.t, o.a, o.b, p, o.w));
      }
      elements = liste;
      selection = null;
    }

    function memoriser() {
      const code = encoder(exporter());
      if (historique[historique.length - 1] !== code) {
        historique.push(code);
        if (historique.length > 60) historique.shift();
      }
      try { localStorage.setItem(CLE_STOCKAGE, code); } catch (e) { /* stockage plein ou interdit */ }
    }

    function charger(code) {
      importer(decoder(code));
    }

    /* ---------- Vue : zoom et déplacement ---------- */

    function appliquerVue() {
      svg.setAttribute("viewBox", `${vue.x.toFixed(1)} ${vue.y.toFixed(1)} ${vue.w.toFixed(1)} ${vue.h.toFixed(1)}`);
    }

    function mesurer() {
      const r = svg.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      const cx = vue.x + vue.w / 2, cy = vue.y + vue.h / 2;
      taille = { w: r.width, h: r.height };
      vue.h = vue.w * taille.h / taille.w;
      vue.x = cx - vue.w / 2; vue.y = cy - vue.h / 2;
      appliquerVue();
    }

    function versMonde(sx, sy) {
      return { x: vue.x + sx / taille.w * vue.w, y: vue.y + sy / taille.h * vue.h };
    }

    function zoomer(facteur, sx, sy) {
      if (sx === undefined) { sx = taille.w / 2; sy = taille.h / 2; }
      const P = versMonde(sx, sy);
      const w = Math.max(6 * CELL, Math.min(120 * CELL, vue.w * facteur));
      vue.w = w; vue.h = w * taille.h / taille.w;
      vue.x = P.x - sx / taille.w * vue.w;
      vue.y = P.y - sy / taille.h * vue.h;
      appliquerVue();
    }

    function recentrer() {
      if (!elements.length) {
        vue.w = 16 * CELL; vue.h = vue.w * taille.h / taille.w;
        vue.x = -CELL; vue.y = -CELL;
        appliquerVue();
        return;
      }
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const e of elements) for (const p of pins(e)) {
        x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]);
      }
      const marge = 1.6;
      const bw = (x1 - x0 + 2 * marge) * CELL, bh = (y1 - y0 + 2 * marge) * CELL;
      vue.w = Math.max(10 * CELL, bw, bh * taille.w / taille.h);
      vue.h = vue.w * taille.h / taille.w;
      vue.x = (x0 + x1) / 2 * CELL - vue.w / 2;
      vue.y = (y0 + y1) / 2 * CELL - vue.h / 2;
      appliquerVue();
    }

    if (window.ResizeObserver) new ResizeObserver(mesurer).observe(svg);
    window.addEventListener("resize", mesurer);

    /* ---------- Gestes : souris et doigts ---------- */

    function posEcran(ev) {
      const r = svg.getBoundingClientRect();
      return { x: ev.clientX - r.left, y: ev.clientY - r.top };
    }
    function grilleDe(ev) {
      const s = posEcran(ev);
      const P = versMonde(s.x, s.y);
      return [Math.round(P.x / CELL), Math.round(P.y / CELL)];
    }
    function memePoint(a, b) { return a && b && a[0] === b[0] && a[1] === b[1]; }

    /* Pour un composant (pas un fil), la longueur minimale est de 2 cases */
    function finAjustee(t, a, b) {
      if (t === "fil" || longueur(a, b) >= 2) return b;
      let dx = b[0] - a[0], dy = b[1] - a[1];
      if (!dx && !dy) dx = 1;
      if (Math.abs(dx) >= Math.abs(dy)) return [a[0] + 2 * Math.sign(dx), a[1]];
      return [a[0], a[1] + 2 * Math.sign(dy)];
    }

    function dessinerFantome(t, a, b) {
      if (!a || !b || memePoint(a, b)) {
        coucheFantome.innerHTML = a ? `<circle cx="${a[0] * CELL}" cy="${a[1] * CELL}" r="8" class="bas-depart"/>` : "";
        return;
      }
      const e = nouvelElement(t, a, finAjustee(t, a, b));
      prochainId--;
      coucheFantome.innerHTML = svgElement(e, true);
    }

    function choisir(e) {
      selection = e;
      dessinerTout();
      afficherPanneau();
    }

    svg.addEventListener("pointerdown", (ev) => {
      if (ev.button !== undefined && ev.button > 0) return;
      svg.focus({ preventScroll: true });
      doigts.set(ev.pointerId, posEcran(ev));
      try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* rien */ }
      if (doigts.size === 2) {
        // deux doigts : zoom et déplacement
        if (geste && geste.bouton) appuyer(geste.bouton, false);
        const [p1, p2] = Array.from(doigts.values());
        const m = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
        geste = { mode: "pince", d0: Math.hypot(p1.x - p2.x, p1.y - p2.y) || 1, w0: vue.w, P0: versMonde(m.x, m.y) };
        coucheFantome.innerHTML = "";
        return;
      }
      if (doigts.size > 2) return;
      const g = grilleDe(ev);
      const s = posEcran(ev);
      if (outil === "main") {
        const poignee = ev.target.closest(".bas-poignee");
        const groupe = ev.target.closest(".bas-el");
        if (poignee && selection) {
          geste = { mode: "pin", e: selection, pin: poignee.dataset.pin, depart: g, bouge: false };
        } else if (groupe) {
          const e = elements.find((x) => String(x.id) === groupe.dataset.id);
          if (selection !== e) choisir(e);
          geste = { mode: "deplacer", e, depart: g, orig: pins(e).map((p) => p.slice()), bouge: false };
          if (e.t === "bouton") { geste.bouton = e; appuyer(e, true); }
        } else {
          if (selection) choisir(null);
          geste = { mode: "panoramique", s0: s, v0: { x: vue.x, y: vue.y }, bouge: false };
        }
      } else {
        geste = { mode: "tracer", depart: g, fin: g };
        dessinerFantome(outil, filEnAttente && outil === "fil" ? filEnAttente : g, g);
      }
    });

    svg.addEventListener("pointermove", (ev) => {
      const s = posEcran(ev);
      if (doigts.has(ev.pointerId)) doigts.set(ev.pointerId, s);
      if (!geste) {
        // survol à la souris : les mesures
        if (ev.pointerType === "mouse") {
          const groupe = ev.target.closest && ev.target.closest(".bas-el:not(.fantome)");
          survol = groupe ? elements.find((x) => String(x.id) === groupe.dataset.id) : null;
          survolPos = s;
          majMesures();
        }
        if (outil === "fil" && filEnAttente) dessinerFantome("fil", filEnAttente, grilleDe(ev));
        return;
      }
      survol = null;
      if (geste.mode === "pince" && doigts.size >= 2) {
        const [p1, p2] = Array.from(doigts.values());
        const d = Math.hypot(p1.x - p2.x, p1.y - p2.y) || 1;
        const m = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
        vue.w = Math.max(6 * CELL, Math.min(120 * CELL, geste.w0 * geste.d0 / d));
        vue.h = vue.w * taille.h / taille.w;
        vue.x = geste.P0.x - m.x / taille.w * vue.w;
        vue.y = geste.P0.y - m.y / taille.h * vue.h;
        appliquerVue();
        return;
      }
      const g = grilleDe(ev);
      if (geste.mode === "panoramique") {
        const dx = s.x - geste.s0.x, dy = s.y - geste.s0.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) geste.bouge = true;
        vue.x = geste.v0.x - dx / taille.w * vue.w;
        vue.y = geste.v0.y - dy / taille.h * vue.h;
        appliquerVue();
      } else if (geste.mode === "tracer") {
        geste.fin = g;
        const a = outil === "fil" && filEnAttente ? filEnAttente : geste.depart;
        dessinerFantome(outil, a, g);
      } else if (geste.mode === "deplacer") {
        const dx = g[0] - geste.depart[0], dy = g[1] - geste.depart[1];
        if (dx || dy) geste.bouge = true;
        const e = geste.e;
        const [a, b, w] = geste.orig;
        e.a = [a[0] + dx, a[1] + dy];
        e.b = [b[0] + dx, b[1] + dy];
        if (w) e.w = [w[0] + dx, w[1] + dy];
        topologie();
        dessinerTout();
      } else if (geste.mode === "pin") {
        const e = geste.e;
        if (memePoint(g, e[geste.pin])) return;
        const autres = (geste.pin === "w" ? [e.a, e.b] : [geste.pin === "a" ? e.b : e.a]);
        if (autres.some((p) => memePoint(p, g))) return;
        if (geste.pin !== "w" && e.t !== "fil" && longueur(g, autres[0]) < 2) return;
        e[geste.pin] = g;
        if (e.t === "pot" && geste.pin !== "w") e.w = wiperAuto(e.a, e.b);
        geste.bouge = true;
        topologie();
        dessinerTout();
      }
    });

    function finGeste(ev) {
      doigts.delete(ev.pointerId);
      if (!geste) return;
      if (geste.mode === "pince") {
        if (doigts.size === 0) geste = null;
        return;
      }
      const g = geste;
      geste = null;
      if (g.bouton) appuyer(g.bouton, false);
      if (g.mode === "tracer") {
        const fin = g.fin;
        if (outil === "fil") {
          const depart = filEnAttente || g.depart;
          if (!memePoint(depart, fin)) {
            elements.push(nouvelElement("fil", depart, fin));
            filEnAttente = fin;               // on enchaîne : le prochain fil part d'ici
            apresModif(true);
          } else if (filEnAttente && memePoint(filEnAttente, fin)) {
            filEnAttente = null;              // toucher deux fois le même point : on arrête
          } else {
            filEnAttente = fin;
          }
          dessinerFantome("fil", filEnAttente, filEnAttente);
          majAide();
        } else {
          const e = nouvelElement(outil, g.depart, finAjustee(outil, g.depart, fin));
          elements.push(e);
          coucheFantome.innerHTML = "";
          changerOutil("main");
          selection = e;
          apresModif(true);
          afficherPanneau();
        }
      } else if (g.mode === "deplacer") {
        if (!g.bouge && g.e.t === "inter") {
          g.e.p.ferme = g.e.p.ferme ? 0 : 1;
          afficherPanneau();
        }
        apresModif(true);
      } else if (g.mode === "pin") {
        if (g.bouge) apresModif(true);
      }
    }
    svg.addEventListener("pointerup", finGeste);
    svg.addEventListener("pointercancel", finGeste);
    svg.addEventListener("pointerleave", (ev) => {
      if (ev.pointerType === "mouse" && !geste) { survol = null; majMesures(); }
    });
    svg.addEventListener("wheel", (ev) => {
      if (!ev.ctrlKey) return;               // la molette seule fait défiler la page
      ev.preventDefault();
      const s = posEcran(ev);
      zoomer(Math.exp(ev.deltaY * 0.01), s.x, s.y);
    }, { passive: false });
    svg.addEventListener("keydown", (ev) => {
      if ((ev.key === "Delete" || ev.key === "Backspace") && selection) { ev.preventDefault(); supprimer(selection); }
      if (ev.key === "Escape") {
        filEnAttente = null; coucheFantome.innerHTML = "";
        if (racine.classList.contains("bas-plein")) pleinEcran(false);
        else choisir(null);
      }
      if (ev.key === " ") { ev.preventDefault(); basculer(); }
    });

    /* ---------- Outils et commandes ---------- */

    function majAide() {
      let t;
      if (outil === "main") t = "Touche un composant pour le régler, fais-le glisser pour le déplacer. Fais glisser le fond pour te promener.";
      else if (outil === "fil") t = filEnAttente ? "Touche le point suivant pour continuer le fil (touche deux fois le même point pour arrêter)." : "Trace un fil d'un point à un autre, ou touche les points l'un après l'autre.";
      else t = `Touche la grille pour poser : ${TYPES[outil].nom.toLowerCase()}. Ou fais glisser pour choisir sa direction.`;
      aide.textContent = t;
    }

    function changerOutil(t) {
      outil = t;
      filEnAttente = null;
      coucheFantome.innerHTML = "";
      racine.querySelectorAll("[data-outil]").forEach((b) => b.classList.toggle("actif", b.dataset.outil === t));
      zone.dataset.outil = t;
      majAide();
    }

    racine.querySelector(".bas-outils").addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-outil]");
      if (!b) return;
      changerOutil(b.dataset.outil);
      if (outil !== "main" && selection) choisir(null);
    });

    function basculer() {
      enMarche = !enMarche;
      boutonPlay.textContent = enMarche ? "⏸ Pause" : "▶ Lancer";
      boutonPlay.classList.toggle("actif", enMarche);
      if (enMarche) {
        dernierTs = 0;
        const j = ++jeton;
        requestAnimationFrame((t) => boucle(t, j));
        dire("");
      } else {
        apercu();
      }
    }

    let jeton = 0;   // une seule boucle d'animation à la fois, même si on clique vite
    function boucle(ts, monJeton) {
      if (!enMarche || monJeton !== jeton) return;
      requestAnimationFrame((t) => boucle(t, monJeton));
      const dtReel = dernierTs ? Math.min(0.05, (ts - dernierTs) / 1000) : 0.016;
      dernierTs = ts;
      if (!(dtReel > 0)) return;
      const avance = dtReel * vitesse;
      const nPas = elements.some((e) => e.t === "condo" && !e.grille) ? 8 : 1;
      for (let k = 0; k < nPas; k++) calculer(avance / nPas, true);
      temps += avance;
      verifierSurcharges(dtReel);
      majVisuels(dtReel);
    }

    function pleinEcran(oui) {
      racine.classList.toggle("bas-plein", oui);
      document.documentElement.classList.toggle("bas-sans-defilement", oui);
      $('[data-action="plein"]').textContent = oui ? "✕ Quitter le plein écran" : "⛶ Plein écran";
      requestAnimationFrame(() => { mesurer(); recentrer(); });
    }

    function copier(texte) {
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texte);
      return Promise.reject(new Error("pas de presse-papiers"));
    }

    racine.querySelector(".bas-commandes").addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-action]");
      if (!b) return;
      switch (b.dataset.action) {
        case "play": basculer(); break;
        case "zero":
          temps = 0;
          for (const e of elements) { e.vprev = 0; e.stress = 0; e.phases = [0, 0, 0]; }
          if (!enMarche) apercu();
          dire("Temps remis à zéro, condensateurs vidés.");
          break;
        case "annuler":
          if (historique.length > 1) {
            historique.pop();
            charger(historique[historique.length - 1]);
            try { localStorage.setItem(CLE_STOCKAGE, historique[historique.length - 1]); } catch (e) { /* rien */ }
            topologie(); dessinerTout(); afficherPanneau();
            if (!enMarche) apercu();
          } else dire("Rien à annuler.");
          break;
        case "reparer-tout":
          {
            const casses = elements.filter((e) => e.grille).length;
            elements.forEach(reparer);
            apresModif(false);
            afficherPanneau();
            dire(perso("Tout est réparé. La hase a ressorti son tournevis !"));
            if (casses) {
              filesGags.length = 0;
              filesGags.push({ e: null, gag: { img: "hase-tournevis", titre: "Tout est réparé !",
                texte: casses > 1 ? `Et hop, ${casses} composants comme neufs ! Dans le simulateur, un tour de tournevis suffit. En vrai, un composant grillé part à la poubelle : on vérifie avant de brancher.`
                                  : "Et hop, comme neuf ! Dans le simulateur, un tour de tournevis suffit. En vrai, un composant grillé part à la poubelle : on vérifie avant de brancher." } });
              gagSuivant();
            }
          }
          break;
        case "effacer":
          if (!elements.length) break;
          elements = []; selection = null;
          apresModif(true); afficherPanneau();
          dire("Plan de travail vidé. (Tu peux faire « Annuler » si c'était une erreur.)");
          break;
        case "partager": {
          const url = location.origin + location.pathname + "#montage=" + encoder(exporter());
          history.replaceState(null, "", url);
          copier(url).then(
            () => dire("Lien copié ! Colle-le dans un message : ton montage s'ouvrira tel quel."),
            () => dire("Copie ce lien pour partager ton montage : " + url));
          break;
        }
        case "plein": pleinEcran(!racine.classList.contains("bas-plein")); break;
      }
    });

    racine.querySelector(".bas-commandes").addEventListener("change", (ev) => {
      const s = ev.target;
      if (s.dataset.reglage === "vitesse") vitesse = Number(s.value);
      if (s.dataset.reglage === "sens") { electrons = s.value === "1"; }
      if (s.dataset.reglage === "exemple" && s.value !== "") {
        const x = EXEMPLES[Number(s.value)];
        importer({ e: x.e });
        temps = 0;
        apresModif(true);
        afficherPanneau();
        recentrer();
        dire(`Exemple chargé : ${x.nom}. Appuie sur ▶ Lancer !`);
        s.value = "";
      }
    });

    $(".bas-zoom").addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      if (b.dataset.action === "zoom+") zoomer(1 / 1.25);
      if (b.dataset.action === "zoom-") zoomer(1.25);
      if (b.dataset.action === "recentrer") recentrer();
    });

    gagBoite.addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-gag]");
      if (!b || !gagCourant) return;
      if (b.dataset.gag === "reparer") {
        reparer(gagCourant.e);
        apresModif(false);
        if (selection === gagCourant.e) afficherPanneau();
      }
      gagSuivant();
    });

    /* ---------- Démarrage ---------- */

    function demarrerAvec() {
      const h = location.hash.match(/montage=([A-Za-z0-9_-]+)/);
      if (h) {
        try { charger(h[1]); dire("Montage partagé chargé. Appuie sur ▶ Lancer !"); return; } catch (e) { dire("Ce lien de montage est abîmé, je charge un exemple à la place."); }
      }
      try {
        const s = localStorage.getItem(CLE_STOCKAGE);
        if (s) { charger(s); dire("J'ai retrouvé ton dernier montage."); return; }
      } catch (e) { /* rien */ }
      importer({ e: EXEMPLES[1].e });
    }

    demarrerAvec();
    changerOutil("main");
    topologie();
    mesurer();
    dessinerTout();
    afficherPanneau();
    recentrer();
    apercu();
    memoriser();

    window.addEventListener("hashchange", () => {
      const h = location.hash.match(/montage=([A-Za-z0-9_-]+)/);
      if (!h) return;
      try { charger(h[1]); apresModif(true); afficherPanneau(); recentrer(); } catch (e) { /* rien */ }
    });

    // pour les tests
    racine.basApi = { get elements() { return elements; }, calculer, topologie, apercu, basculer, encoder, exporter, importer, griller };
  }

  function demarrer() {
    document.querySelectorAll("div.bac-a-sable").forEach((hote) => BacASable(hote));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
