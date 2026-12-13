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
 *   - chaque composant écrit ses équations dans une matrice (conductances et
 *     sources de courant, modèle de Norton) ;
 *   - les diodes, les LED et les transistors suivent la loi exponentielle de
 *     Shockley (Ebers-Moll pour le transistor), résolue par la méthode de Newton,
 *     avec limitation des pas comme SPICE ;
 *   - les condensateurs avancent pas à pas dans le temps (Euler implicite).
 *
 * Ici, contrairement aux vraies expériences, on a le droit de griller des
 * composants : le renard et la hase en font des petits gags.
 *
 * ---------------------------------------------------------------------------
 * AJOUTER UN COMPOSANT (portes logiques, puces…)
 *
 * Tout ce qui concerne un type de composant est rangé dans TYPES[type] :
 *   nom, cat           nom affiché, catégorie de la boîte à outils (CATEGORIES)
 *   corps              longueur du dessin au milieu (le reste, ce sont les pattes)
 *   points             ["a", "b"] (2 pattes) ou ["a", "b", "w"] (3e patte sur le côté)
 *   p                  réglages par défaut (des nombres, ou des chaînes connues)
 *   astuce, reglages   texte d'aide et réglages proposés dans le panneau
 *   dessin(e)          SVG du corps, dans un repère local (x le long du composant)
 *   trace(e, g, f)     (facultatif) chemins des billes, zone de toucher, dessin en plus
 *   g(e)               conductance, pour un composant linéaire à 2 pattes
 *   tamponner(e, m)    sinon : écrit ses équations avec m.cond, m.cour, m.ligne
 *   nonLineaire(e, x)  (facultatif) met à jour le modèle, renvoie true si c'est stable
 *   resultat(e, x, m)  (facultatif) calcule e.v, e.i, e.pw et e.courants (billes)
 *   etiquette, mesure  textes affichés sur le plan et dans le panneau
 *   contrainte(e)      rapport de surcharge (> 1 : il souffre) ; rapidite ; gag(e)
 * Une porte logique sera une source de tension commandée (sortie) et une grande
 * résistance (entrées) ; une puce, un composant à N pattes dont les points sont
 * calculés à partir de a (position) et b (orientation).
 * ---------------------------------------------------------------------------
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
  const VT = 0.02585;       // tension thermique à 25 °C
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
  const hasard = (l) => l[Math.floor(Math.random() * l.length)];

  /* ================= Données des composants ================= */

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

  /* Deux transistors courants des kits d'électronique */
  const TRANSISTORS = [
    { nom: "BC547", beta: 200, icmax: 0.1, ibmax: 0.02, pmax: 0.5, info: "petit, gain ≈ 200, 100 mA max" },
    { nom: "2N2222", beta: 100, icmax: 0.6, ibmax: 0.05, pmax: 0.5, info: "plus costaud, gain ≈ 100, 600 mA max" },
  ];
  const IS_T = 1e-14;                               // courant de saturation du transistor
  const BR = 1;                                     // gain « à l'envers » (presque rien)
  const VCRIT_T = VT * Math.log(VT / (Math.SQRT2 * IS_T));

  function rPile(v) { return 0.1 + 0.12 * v; }     // résistance interne de la pile

  const DIODES = {};
  function paramDiode(e) {
    const cle = e.t === "led" ? e.p.couleur : "diode";
    if (!DIODES[cle]) {
      let nvt, is;
      if (e.t === "led") {
        nvt = 2 * VT;
        is = 0.02 / Math.exp(LED_COULEURS[cle].vf / nvt);     // vf atteint à 20 mA
      } else {
        nvt = 1.9 * VT;
        is = 0.01 / Math.exp(0.7 / nvt);                      // 0,7 V à 10 mA
      }
      DIODES[cle] = { nvt, is, vcrit: nvt * Math.log(nvt / (Math.SQRT2 * is)) };
    }
    return DIODES[cle];
  }

  /* Limitation des pas de Newton pour une jonction (pnjlim de SPICE) */
  function limiter(vn, vo, nvt, vcrit) {
    if (vn > vcrit && Math.abs(vn - vo) > 2 * nvt) {
      if (vo > 0) {
        const arg = 1 + (vn - vo) / nvt;
        return arg > 0 ? vo + nvt * Math.log(arg) : vcrit;
      }
      return nvt * Math.log(vn / nvt);
    }
    return vn;
  }
  const proche = (a, b) => Math.abs(a - b) < 1e-7 + 1e-6 * Math.abs(a);

  /* ================= Dessins communs ================= */

  const BANDES = ["#111", "#7b3f00", "#d62828", "#f77f00", "#fcbf49", "#2a9d3f", "#1e6fd9", "#7b2cbf", "#8d8d8d", "#fafafa"];

  function anneaux(r) {
    if (!(r > 0)) return [0, 0, 0];
    let exp = Math.floor(Math.log10(r)) - 1;
    let dd = Math.round(r / Math.pow(10, exp));
    if (dd >= 100) { dd = Math.round(dd / 10); exp += 1; }
    const coul = (k) => k === -1 ? "#d4a017" : k === -2 ? "#c0c0c0" : BANDES[Math.max(0, Math.min(9, k))];
    return [BANDES[Math.floor(dd / 10)], BANDES[dd % 10], coul(exp)];
  }

  /* ================= Les gags ================= */

  function gagDiode(e, I) {
    if (e.t === "diode") {
      return { img: "renard-etonne", bruit: "PSCHITT !", titre: "La diode a lâché",
        texte: `${I} dans une petite diode faite pour 0,3 A au maximum : elle a chauffé et s'est coupée. Un sens unique, oui, mais pas une autoroute !` };
    }
    return hasard([
      { img: "renard-suie", bruit: "PSCHITT !", titre: "Le renard a grillé sa LED",
        texte: `Pfffiout ! Ma LED a fait « pschitt » et ça sent le cramé. Elle a reçu ${I}, alors qu'elle est faite pour 20 mA (30 mA grand maximum). Il lui manquait une résistance pour freiner le courant !` },
      { img: "hase-etonnee", bruit: "PSCHITT !", titre: "Adieu, petite LED",
        texte: `Euh… renard ? Ta LED vient de rendre l'âme. ${I} dedans, c'est beaucoup trop. Une LED, ça se protège toujours avec une résistance : on la calcule avec la loi d'Ohm (module 3).` },
    ]);
  }

  /* ================= Catalogue des composants ================= */

  const CATEGORIES = [
    { id: "sources", nom: "Sources" },
    { id: "commandes", nom: "Commandes" },
    { id: "freiner", nom: "Freiner, stocker" },
    { id: "lumiere", nom: "Lumière" },
    { id: "semi", nom: "Semi-conducteurs" },
    { id: "mesure", nom: "Mesurer" },
  ];

  /* Partagé par les LED et les diodes */
  const DIODE = {
    tamponner(e, m) {
      const [a, b] = e.n;
      if (e.grille) { m.cond(a, b, GOFF); return; }
      const d = paramDiode(e);
      const ex = Math.exp(Math.min(e.vd / d.nvt, 90));
      const id = d.is * (ex - 1);
      const gd = d.is * ex / d.nvt + 1e-12;
      m.cond(a, b, gd);
      m.cour(a, b, id - gd * e.vd);
    },
    nonLineaire(e, x) {
      if (e.grille) return true;
      const d = paramDiode(e);
      const vo = e.vd;
      e.vd = limiter(x[e.n[0]] - x[e.n[1]], vo, d.nvt, d.vcrit);
      return proche(e.vd, vo);
    },
    resultat(e, x) {
      e.v = x[e.n[0]] - x[e.n[1]];
      if (e.grille) { e.i = 0; e.pw = 0; return; }
      const d = paramDiode(e);
      e.i = d.is * (Math.exp(Math.min(e.vd / d.nvt, 90)) - 1);
      e.pw = e.v * e.i;
    },
    gag(e) { return gagDiode(e, unite(Math.abs(e.i), "A")); },
  };

  const TYPES = {
    fil: {
      nom: "Fil", corps: 0, p: {},
      astuce: "Un fil laisse passer le courant presque sans le freiner.",
      g: () => GFIL,
      mesure: (e) => `Courant : ${unite(propre(Math.abs(e.i)), "A")}`,
    },

    pile: {
      nom: "Pile", cat: "sources", corps: 56, p: { v: 4.5 },
      astuce: "Elle pousse le courant : il sort par le + et revient par le −. Sa tension se mesure en volts (V).",
      reglages: [{ cle: "v", nom: "Tension", u: "V", choix: [1.5, 3, 4.5, 9, 12], min: 0, max: 30 }],
      dessin: () => `<rect x="-28" y="-12" width="56" height="24" rx="4" fill="#2d2d2d"/>
        <rect x="-2" y="-12" width="30" height="24" rx="4" fill="#e67e22"/>
        <rect x="-2" y="-12" width="6" height="24" fill="#e67e22"/>
        <rect x="28" y="-5" width="4" height="10" rx="1" fill="#b8b8b8"/>
        <rect x="-24" y="-9" width="48" height="4" rx="2" fill="#fff" opacity=".18"/>`,
      signes: { b: "+", a: "−" },
      tamponner(e, m) {
        const r = rPile(e.p.v);
        m.cond(e.n[0], e.n[1], 1 / r);
        m.cour(e.n[0], e.n[1], (e.grille ? 0 : e.p.v) / r);
      },
      resultat(e, x) {
        e.v = x[e.n[1]] - x[e.n[0]];                // tension entre + et −
        e.i = ((e.grille ? 0 : e.p.v) - e.v) / rPile(e.p.v);
        e.pw = e.v * e.i;
      },
      etiquette: (e) => e.grille ? "à plat" : unite(e.p.v, "V"),
      mesure(e) {
        if (e.grille) return "Pile à plat : elle a tout donné dans le court-circuit.";
        return `Tension entre + et − : ${unite(propre(e.v), "V")} · elle débite ${unite(propre(e.i), "A")}`;
      },
      contrainte: (e) => Math.abs(e.i) / 2, rapidite: 0.6,
      gag: (e) => ({ img: "renard-doigts", bruit: "AÏE !", titre: "Court-circuit !",
        texte: `Aïe aïe, ça brûle les doigts ! Rien ne freinait le courant entre le + et le − de la pile : c'est un court-circuit. ${unite(Math.abs(e.i), "A")} sont sortis d'un coup, la pile a chauffé et la voilà à plat. Il faut toujours quelque chose qui freine dans la boucle.` }),
    },

    source: {
      nom: "Source de courant", cat: "sources", corps: 40, p: { i: 0.02 },
      astuce: "Une source spéciale qui impose son courant, quoi qu'on branche (jusqu'à 30 V au maximum).",
      reglages: [{ cle: "i", nom: "Courant", u: "A", choix: [0.001, 0.01, 0.02, 0.05, 0.1, 1], min: 0, max: 10 }],
      dessin: () => `<circle r="18" fill="#fff" stroke="#555" stroke-width="2"/>
        <path d="M-10 0H8M2 -6L9 0L2 6" stroke="#c0392b" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      tamponner(e, m) {
        const [a, b] = e.n;
        if (e.limite) { m.cond(a, b, 1); m.cour(a, b, VCOMP * e.limite); } else m.cour(a, b, e.p.i);
      },
      nonLineaire(e, x) {
        const v = x[e.n[1]] - x[e.n[0]];
        if (!e.limite && Math.abs(v) > VCOMP) { e.limite = Math.sign(e.p.i) || 1; return false; }
        if (e.limite) {
          const i = VCOMP * e.limite - v;
          if (Math.abs(i) > Math.abs(e.p.i) || Math.sign(i) !== e.limite) { e.limite = 0; return false; }
        }
        return true;
      },
      resultat(e, x) {
        e.v = x[e.n[1]] - x[e.n[0]];
        e.i = e.limite ? VCOMP * e.limite - e.v : e.p.i;
        e.pw = e.v * e.i;
      },
      etiquette: (e) => unite(e.p.i, "A"),
      mesure: (e) => `Elle impose ${unite(e.p.i, "A")} · tension à ses bornes ${unite(propre(e.v), "V")}` + (e.limite ? " (elle est au maximum : 30 V !)" : ""),
    },

    inter: {
      nom: "Interrupteur", cat: "commandes", corps: 44, p: { ferme: 0 }, basculer: true,
      astuce: "Touche-le dans le montage pour l'ouvrir ou le fermer.",
      reglages: [{ cle: "ferme", nom: "État", liste: [[0, "ouvert"], [1, "fermé"]] }],
      dessin: (e) => `<rect x="-22" y="-20" width="44" height="28" fill="transparent"/>
        <path d="M-22 0H-17M17 0H22" class="bas-patte"/>
        <circle cx="-17" r="4" class="bas-borne"/><circle cx="17" r="4" class="bas-borne"/>
        <line x1="-17" y1="0" x2="16" y2="${e.p.ferme ? 0 : -15}" class="bas-levier"/>`,
      g: (e) => e.p.ferme ? GFIL : GOFF,
      mesure: (e) => e.p.ferme ? `Fermé : le courant passe (${unite(propre(e.i), "A")}).` : `Ouvert : le courant ne passe pas (${unite(propre(e.v), "V")} entre ses bornes).`,
    },

    bouton: {
      nom: "Bouton poussoir", cat: "commandes", corps: 44, p: {}, appui: true,
      astuce: "Il ne laisse passer le courant que tant que tu appuies dessus. Garde le doigt (ou le clic) dessus.",
      dessin(e) {
        const y = e.appuye ? -1 : -10;
        return `<rect x="-22" y="-28" width="44" height="34" fill="transparent"/>
          <path d="M-22 0H-16M16 0H22" class="bas-patte"/>
          <circle cx="-16" r="3.5" class="bas-borne"/><circle cx="16" r="3.5" class="bas-borne"/>
          <line x1="-17" y1="${y}" x2="17" y2="${y}" class="bas-levier"/>
          <line x1="0" y1="${y}" x2="0" y2="${y - 9}" class="bas-levier"/>
          <rect x="-8" y="${y - 15}" width="16" height="7" rx="3" fill="#e74c3c"/>`;
      },
      g: (e) => e.appuye ? GFIL : GOFF,
      mesure: (e) => e.appuye ? `Appuyé : le courant passe (${unite(propre(e.i), "A")}).` : "Relâché : appuie dessus dans le montage !",
    },

    resistance: {
      nom: "Résistance", cat: "freiner", corps: 52, p: { r: 220, pmax: 0.25 },
      astuce: "Elle freine le courant. Plus elle a d'ohms (Ω), plus elle freine. Si elle chauffe trop, elle fume !",
      reglages: [
        { cle: "r", nom: "Valeur", u: "Ω", choix: [10, 100, 220, 330, 470, 1000, 4700, 10000, 100000, 1e6], min: 0.1, max: 1e9 },
        { cle: "pmax", nom: "Puissance max", u: "W", choix: [0.25, 0.5, 1, 5], fmt: (v) => nombre(v) + " W" },
      ],
      dessin(e) {
        const [c1, c2, c3] = anneaux(e.p.r);
        return `<rect x="-26" y="-9" width="52" height="18" rx="8" fill="#e9d3a6" stroke="#a07c46" stroke-width="1.5"/>
          <rect x="-17" y="-9" width="4" height="18" fill="${c1}"/>
          <rect x="-10" y="-9" width="4" height="18" fill="${c2}"/>
          <rect x="-3" y="-9" width="4" height="18" fill="${c3}"/>
          <rect x="12" y="-9" width="4" height="18" fill="#d4a017"/>`;
      },
      g: (e) => e.grille ? GOFF : 1 / Math.max(e.p.r, 1e-3),
      etiquette: (e) => unite(e.p.r, "Ω"),
      mesure(e) {
        if (e.grille) return "Résistance carbonisée : elle ne conduit plus.";
        return `U = ${unite(propre(e.v), "V")} · I = ${unite(propre(e.i), "A")} · P = ${unite(propre(Math.abs(e.pw)), "W")}` + (Math.abs(e.pw) > e.p.pmax ? " · elle chauffe trop !" : "");
      },
      contrainte: (e) => Math.abs(e.pw) / e.p.pmax, rapidite: 1,
      gag(e) {
        const P = unite(Math.abs(e.pw), "W"), pm = unite(e.p.pmax, "W");
        return hasard([
          { img: "renard-suie", bruit: "FSHHH…", titre: "Ça sent le grillé !",
            texte: `Ça fume ! Ma résistance devait chauffer de ${P}, mais elle est faite pour ${pm} seulement. Elle a cuit comme un grille-pain. Une résistance plus grande (plus d'ohms) ou plus costaud (plus de watts) aurait tenu.` },
          { img: "hase-fumee", bruit: "FSHHH…", titre: "Résistance carbonisée",
            texte: `Kof kof… Ta résistance a dû transformer ${P} en chaleur, et elle supporte ${pm}. La puissance, c'est la tension fois le courant : P = U × I = ${unite(Math.abs(e.v), "V")} × ${unite(Math.abs(e.i), "A")}.` },
        ]);
      },
    },

    pot: {
      nom: "Potentiomètre", cat: "freiner", corps: 52, p: { r: 10000, pos: 0.5 }, points: ["a", "b", "w"],
      astuce: "Une résistance réglable : le curseur (la flèche) glisse sur la piste. Fais glisser le réglage ci-dessous.",
      reglages: [
        { cle: "r", nom: "Valeur totale", u: "Ω", choix: [1000, 10000, 100000], min: 10, max: 1e8 },
        { cle: "pos", nom: "Curseur", glissiere: true },
      ],
      dessin: () => `<rect x="-26" y="-9" width="52" height="18" rx="4" fill="#3d6fb6" stroke="#244b84" stroke-width="1.5"/>
        <rect x="-22" y="-2" width="44" height="4" rx="2" fill="#24344f"/>`,
      trace(e, G, f) {
        const { A, B, P1, ux, uy, nx, ny } = G;
        const W = monde(e.w);
        const T = { x: P1.x + ux * 52 * e.p.pos, y: P1.y + uy * 52 * e.p.pos };
        const Tb = { x: T.x - nx * 10, y: T.y - ny * 10 };          // pointe de la flèche, sur la piste
        const Tq = { x: T.x - nx * 22, y: T.y - ny * 22 };
        const ax = -nx, ay = -ny, bx = ux * 6, by = uy * 6;
        return {
          billes: [`M${f(A.x)} ${f(A.y)}L${f(T.x)} ${f(T.y)}`, `M${f(T.x)} ${f(T.y)}L${f(B.x)} ${f(B.y)}`,
            `M${f(W.x)} ${f(W.y)}L${f(Tq.x)} ${f(Tq.y)}L${f(T.x)} ${f(T.y)}`],
          hit: `M${f(W.x)} ${f(W.y)}L${f(Tq.x)} ${f(Tq.y)}`,
          extra: `<path class="bas-patte" d="M${f(W.x)} ${f(W.y)}L${f(Tq.x)} ${f(Tq.y)}L${f(Tb.x - ax * 6)} ${f(Tb.y - ay * 6)}"/>
            <path d="M${f(Tb.x)} ${f(Tb.y)}L${f(Tb.x - ax * 9 + bx)} ${f(Tb.y - ay * 9 + by)}L${f(Tb.x - ax * 9 - bx)} ${f(Tb.y - ay * 9 - by)}Z" fill="#f2c94c" stroke="#7a5b00" stroke-width="1"/>`,
        };
      },
      gPot(e) {
        if (e.grille) return [GOFF, GOFF];
        const r = e.p.r;
        return [1 / Math.max(r * e.p.pos, 0.5), 1 / Math.max(r * (1 - e.p.pos), 0.5)];
      },
      tamponner(e, m) {
        const [a, b, w] = e.n;
        const [g1, g2] = TYPES.pot.gPot(e);
        m.cond(a, w, g1); m.cond(w, b, g2);
      },
      resultat(e, x) {
        const [a, b, w] = e.n;
        const [g1, g2] = TYPES.pot.gPot(e);
        const ia = (x[a] - x[w]) * g1, ib = (x[w] - x[b]) * g2;
        e.v = x[a] - x[b];
        e.i = ia;
        e.courants = [ia, ib, ib - ia];
        e.pw = (x[a] - x[w]) * ia + (x[w] - x[b]) * ib;
      },
      etiquette: (e) => unite(e.p.r, "Ω"),
      mesure(e) {
        if (e.grille) return "Potentiomètre grillé.";
        const p = e.p;
        return `Curseur à ${Math.round(p.pos * 100)} % : ${unite(p.r * p.pos, "Ω")} d'un côté, ${unite(p.r * (1 - p.pos), "Ω")} de l'autre · P = ${unite(propre(Math.abs(e.pw)), "W")}`;
      },
      contrainte: (e) => Math.abs(e.pw) / 0.25, rapidite: 1,
      gag: (e) => ({ img: "hase-fumee", bruit: "FSHHH…", titre: "Le potentiomètre a fumé",
        texte: `Le curseur était presque au bout : la piste ne freinait plus assez et elle a chauffé de ${unite(Math.abs(e.pw), "W")} (un petit potentiomètre supporte environ 0,25 W). Une résistance fixe en série l'aurait protégé.` }),
    },

    condo: {
      nom: "Condensateur", cat: "freiner", corps: 28, p: { c: 100e-6, vmax: 16, pol: 1 }, dynamique: true,
      astuce: "Un petit réservoir d'électricité : il se remplit, puis se vide. Les chimiques ont un sens (+ vers le +).",
      reglages: [
        { cle: "c", nom: "Capacité", u: "F", choix: [1e-6, 10e-6, 100e-6, 470e-6, 1000e-6], min: 1e-12, max: 10 },
        { cle: "vmax", nom: "Tension max", u: "V", choix: [6.3, 16, 25, 50] },
        { cle: "pol", nom: "Type", liste: [[1, "chimique (il a un sens)"], [0, "céramique (sans sens)"]] },
      ],
      dessin(e) {
        if (e.p.pol) {
          return `<rect x="-14" y="-13" width="28" height="26" rx="5" fill="#2b58a8" stroke="#1b3a73" stroke-width="1.5"/>
            <rect class="bas-niveau" x="-11" y="-9" width="0" height="18" rx="2" fill="#ffd23f" opacity=".75"/>
            <rect x="7" y="-13" width="5" height="26" fill="#cfd8e6"/>`;
        }
        return `<ellipse rx="12" ry="14" fill="#e8a33d" stroke="#a86a12" stroke-width="1.5"/>
          <rect class="bas-niveau" x="-8" y="-6" width="0" height="12" rx="2" fill="#fff3a0" opacity=".8"/>`;
      },
      signes: (e) => e.p.pol ? { a: "+" } : null,
      tamponner(e, m) {
        const [a, b] = e.n;
        if (e.grille) { m.cond(a, b, GOFF); return; }
        const g = e.p.c / m.dt;
        m.cond(a, b, g);
        m.cour(a, b, -g * e.vprev);
      },
      resultat(e, x, m) {
        const v = x[e.n[0]] - x[e.n[1]];
        e.v = v;
        e.i = e.grille || !m.avance ? 0 : e.p.c / m.dt * (v - e.vprev);
        if (m.avance) e.vprev = v;
        e.pw = e.v * e.i;
      },
      etiquette: (e) => unite(e.p.c, "F"),
      mesure(e, ctx) {
        if (e.grille) return "Condensateur éclaté.";
        return `Tension : ${unite(propre(e.v), "V")} · courant : ${unite(propre(e.i), "A")}` + (ctx.enMarche ? "" : " (lance le temps pour le voir se remplir)");
      },
      contrainte(e) {
        if (e.p.pol && e.v < -0.5) { e.raison = "envers"; return 1 + (-e.v); }
        e.raison = "tension";
        return Math.abs(e.v) / e.p.vmax;
      },
      rapidite: 1.5, bruit: "pop",
      gag(e) {
        if (e.raison === "envers") {
          return { img: "duo-pop", bruit: "POP !", titre: "Condensateur à l'envers !",
            texte: `POP ! Ce condensateur chimique était branché à l'envers. Ceux-là ont un sens : le + (la patte longue) vers le + de la pile. Les vrais peuvent gonfler ou éclater : c'est pour ça qu'on met des lunettes !` };
        }
        return { img: "hase-etonnee", bruit: "POP !", titre: "Trop de tension pour lui",
          texte: `POP ! Ce condensateur est écrit ${unite(e.p.vmax, "V")} et il a reçu ${unite(Math.abs(e.v), "V")}. Au-delà de sa tension maximale, l'isolant à l'intérieur cède. On prend toujours un condensateur prévu pour plus que la pile.` };
      },
    },

    ampoule: {
      nom: "Ampoule", cat: "lumiere", corps: 40, p: { vn: 4.5, in: 0.3 },
      astuce: "Le filament chauffe tellement qu'il brille. Trop de tension, et il fond.",
      reglages: [{
        cle: "modele", nom: "Modèle", liste: AMPOULES.map((a, i) => [i, a.nom]),
        lire: (p) => AMPOULES.findIndex((a) => a.vn === p.vn && a.in === p.in),
        ecrire: (p, i) => { p.vn = AMPOULES[i].vn; p.in = AMPOULES[i].in; },
      }],
      dessin: () => `<circle class="bas-halo" r="34" fill="#ffd54a" opacity="0"/>
        <circle class="bas-verre" r="17" fill="#eef2f3" stroke="#7f8c8d" stroke-width="1.5"/>
        <path class="bas-filament" d="M-20 0H-8q8 -13 16 0H20" fill="none" stroke="#7f8c8d" stroke-width="2"/>`,
      g: (e) => e.grille ? GOFF : e.p.in / e.p.vn,
      etiquette: (e) => unite(e.p.vn, "V"),
      mesure(e) {
        if (e.grille) return "Ampoule grillée : le filament est coupé.";
        return `U = ${unite(propre(e.v), "V")} · I = ${unite(propre(e.i), "A")} · P = ${unite(propre(Math.abs(e.pw)), "W")}`;
      },
      contrainte: (e) => Math.abs(e.v) / (1.3 * e.p.vn), rapidite: 2, bruit: "pop",
      gag(e) {
        const V = unite(Math.abs(e.v), "V"), vn = unite(e.p.vn, "V");
        return hasard([
          { img: "hase-etonnee", bruit: "CLAC !", titre: "Le filament a fondu",
            texte: `Clac ! L'ampoule est prévue pour ${vn} et elle a reçu ${V}. Trop de tension, donc trop de courant, donc trop de chaleur : le filament a fondu.` },
          { img: "renard-etonne", bruit: "CLAC !", titre: "Mon ampoule !",
            texte: `Elle a brillé très fort… une seconde. ${V} pour une ampoule de ${vn}, c'était trop. On choisit une pile qui a la tension écrite sur l'ampoule.` },
        ]);
      },
    },

    led: Object.assign({}, DIODE, {
      nom: "LED", cat: "lumiere", corps: 32, p: { couleur: "rouge" },
      astuce: "Elle a un sens : le courant entre par le + (la patte longue). Toujours avec une résistance, sinon… pschitt.",
      reglages: [{ cle: "couleur", nom: "Couleur", liste: Object.keys(LED_COULEURS).map((c) => [c, c]) }],
      dessin(e) {
        const c = LED_COULEURS[e.p.couleur].teinte;
        return `<circle class="bas-halo" r="30" fill="${c}" opacity="0"/>
          <circle class="bas-verre" r="13" fill="${c}" fill-opacity=".3" stroke="${c}" stroke-width="2.5"/>
          <path d="M-6 -7 L6 0 L-6 7Z" fill="#fff" opacity=".95"/>
          <path d="M6.5 -7.5V7.5" stroke="#fff" stroke-width="2.5"/>`;
      },
      signes: { a: "+" },
      etiquette: (e) => "LED " + e.p.couleur,
      mesure(e) {
        const U = unite(propre(e.v), "V");
        if (e.grille) return "LED grillée : le courant ne passe plus.";
        if (e.i < 1e-5) {
          return e.v < 0 ? `Éteinte : elle est à l'envers (${U}), le courant ne passe pas.`
            : `Éteinte : ${U}, pas assez pour passer son seuil (environ ${nombre(LED_COULEURS[e.p.couleur].vf)} V).`;
        }
        const pct = Math.round(Math.min(1, e.i / 0.02) * 100);
        return `U = ${U} · I = ${unite(propre(e.i), "A")} · éclat ${pct} %` + (e.i > 0.025 ? " · attention, elle chauffe !" : "");
      },
      contrainte: (e) => Math.abs(e.i) / 0.03, rapidite: 2,
    }),

    diode: Object.assign({}, DIODE, {
      nom: "Diode", cat: "semi", corps: 36, p: {},
      astuce: "Un sens unique pour le courant : il passe dans le sens de la flèche, pas dans l'autre.",
      dessin: () => `<rect x="-18" y="-6" width="36" height="12" rx="3" fill="#333"/>
        <rect x="9" y="-6" width="4" height="12" fill="#d0d0d0"/>`,
      mesure(e) {
        if (e.grille) return "Diode grillée.";
        const U = unite(propre(e.v), "V");
        return e.v < 0 ? `Bloquée (${U}) : le courant ne passe pas dans ce sens.` : `U = ${U} · I = ${unite(propre(e.i), "A")}`;
      },
      contrainte: (e) => Math.abs(e.i) / 0.3, rapidite: 2,
    }),

    /* Le transistor bipolaire : a = collecteur, b = émetteur, w = base (sur le côté).
       Modèle d'Ebers-Moll (transport), NPN ou PNP. */
    transistor: {
      nom: "Transistor", cat: "semi", corps: 36, p: { modele: 0, pnp: 0 }, points: ["a", "b", "w"], miroir: true,
      astuce: "Un robinet électrique : un petit courant dans la base (B) laisse passer un grand courant du collecteur (C) vers l'émetteur (E). Mets toujours une résistance devant la base !",
      reglages: [
        { cle: "modele", nom: "Modèle", liste: TRANSISTORS.map((t, i) => [i, `${t.nom} (${t.info})`]) },
        { cle: "pnp", nom: "Type", liste: [[0, "NPN (le plus courant)"], [1, "PNP (tout à l'envers)"]] },
      ],
      poseDefaut: (g) => ({ a: [g[0], g[1] - 1], b: [g[0], g[1] + 1], w: [g[0] - 1, g[1]] }),
      dessin(e) {
        const fleche = e.p.pnp
          ? `<path d="M7.5 5.6L14.6 5.1L11.5 -.6Z" class="bas-fleche"/>`
          : `<path d="M15.5 1.3L8.1 1.4L11.4 7.6Z" class="bas-fleche"/>`;
        return `<circle r="19" class="bas-boitier"/>
          <path d="M-18 0L-5 7M18 0L5 7" class="bas-trait"/>
          <path d="M-10 7.5H10" class="bas-trait bas-trait-epais"/>
          ${fleche}`;
      },
      iconeExtra: `<path d="M0 8V22" class="bas-patte"/>`,
      trace(e, G, f) {
        const { A, B, M, nx, ny } = G;
        const W = monde(e.w);
        const Bb = { x: M.x - nx * 7.5, y: M.y - ny * 7.5 };       // le milieu de la barre de base
        const lettre = (P, s) => `<text x="${f(P.x)}" y="${f(P.y + 4)}" text-anchor="middle" class="bas-broche">${s}</text>`;
        const pres = (P, Q, k, d) => ({ x: P.x + (Q.x - P.x) * k + nx * d, y: P.y + (Q.y - P.y) * k + ny * d });
        return {
          billes: [`M${f(A.x)} ${f(A.y)}L${f(M.x)} ${f(M.y)}`, `M${f(M.x)} ${f(M.y)}L${f(B.x)} ${f(B.y)}`,
            `M${f(W.x)} ${f(W.y)}L${f(M.x)} ${f(M.y)}`],
          hit: `M${f(W.x)} ${f(W.y)}L${f(M.x)} ${f(M.y)}`,
          extra: `<path class="bas-patte" d="M${f(W.x)} ${f(W.y)}L${f(Bb.x)} ${f(Bb.y)}"/>
            ${lettre(pres(A, M, 0.28, 11), "C")}${lettre(pres(B, M, 0.28, 11), "E")}
            ${lettre({ x: W.x + (M.x - W.x) * 0.32 + G.ux * 10, y: W.y + (M.y - W.y) * 0.32 + G.uy * 10 }, "B")}`,
        };
      },
      modele: (e) => TRANSISTORS[e.p.modele] || TRANSISTORS[0],
      /* Courants du modèle d'Ebers-Moll (dans le sens NPN) et leurs dérivées */
      ebersMoll(e) {
        const beta = TYPES.transistor.modele(e).beta;
        const ebe = Math.exp(Math.min(e.vbe / VT, 90)), ebc = Math.exp(Math.min(e.vbc / VT, 90));
        const If = IS_T * (ebe - 1), Ir = IS_T * (ebc - 1);
        const gf = IS_T * ebe / VT, gr = IS_T * ebc / VT;
        return {
          ic: If - Ir - Ir / BR, ib: If / beta + Ir / BR,
          dic_be: gf, dic_bc: -gr * (1 + 1 / BR),
          dib_be: gf / beta, dib_bc: gr / BR,
        };
      },
      tamponner(e, m) {
        const [c, em, b] = e.n;
        if (e.grille) { m.cond(c, em, GOFF); m.cond(b, em, GOFF); return; }
        const s = e.p.pnp ? -1 : 1;
        const k = TYPES.transistor.ebersMoll(e);
        // i_T = s·(I0 − a·vbe0 − c·vbc0) + a·(vB − vE) + c·(vB − vC)
        const ligne = (T, I0, a, cc) => m.ligne(T, [[b, a + cc], [em, -a], [c, -cc]], s * (I0 - a * e.vbe - cc * e.vbc));
        ligne(c, k.ic, k.dic_be, k.dic_bc);
        ligne(b, k.ib, k.dib_be, k.dib_bc);
        ligne(em, -(k.ic + k.ib), -(k.dic_be + k.dib_be), -(k.dic_bc + k.dib_bc));
        m.cond(b, em, 1e-12); m.cond(b, c, 1e-12);
      },
      nonLineaire(e, x) {
        if (e.grille) return true;
        const [c, em, b] = e.n;
        const s = e.p.pnp ? -1 : 1;
        const o1 = e.vbe, o2 = e.vbc;
        e.vbe = limiter(s * (x[b] - x[em]), o1, VT, VCRIT_T);
        e.vbc = limiter(s * (x[b] - x[c]), o2, VT, VCRIT_T);
        return proche(e.vbe, o1) && proche(e.vbc, o2);
      },
      resultat(e, x) {
        const [c, em, b] = e.n;
        e.v = x[c] - x[em];
        if (e.grille) { e.ic = e.ib = e.i = e.pw = 0; e.courants = [0, 0, 0]; return; }
        const s = e.p.pnp ? -1 : 1;
        const k = TYPES.transistor.ebersMoll(e);
        e.ic = s * k.ic; e.ib = s * k.ib;
        e.i = e.ic;
        e.courants = [e.ic, e.ic + e.ib, e.ib];
        e.pw = (x[c] - x[em]) * e.ic + (x[b] - x[em]) * e.ib;
      },
      etiquette: (e) => (e.p.pnp ? "PNP " : "") + TYPES.transistor.modele(e).nom,
      mesure(e) {
        if (e.grille) return "Transistor grillé : il ne laisse plus rien passer.";
        const ib = Math.abs(e.ib || 0), ic = Math.abs(e.ic || 0);
        const Ib = unite(ib, "A"), Ic = unite(ic, "A");
        if (ib < 1e-6) return `Bloqué : presque pas de courant dans la base (${Ib}), donc presque rien entre le collecteur et l'émetteur. Le robinet est fermé.`;
        const vce = (e.p.pnp ? -1 : 1) * e.v;
        if (vce < 0.3) return `Saturé, grand ouvert : base ${Ib}, collecteur ${Ic}. Il ne peut pas laisser passer plus : c'est le reste du circuit qui limite le courant.`;
        return `Il amplifie : base ${Ib} → collecteur ${Ic}, soit ${Math.round(ic / ib)} fois plus. Tension C-E : ${unite(Math.abs(e.v), "V")}.`;
      },
      contrainte(e) {
        const t = TYPES.transistor.modele(e);
        const r = { base: Math.abs(e.ib || 0) / t.ibmax, collecteur: Math.abs(e.ic || 0) / t.icmax, chaleur: Math.abs(e.pw) / t.pmax };
        e.raison = Object.keys(r).reduce((x, y) => (r[x] >= r[y] ? x : y));
        return r[e.raison];
      },
      rapidite: 1.5,
      gag(e) {
        const t = TYPES.transistor.modele(e);
        if (e.raison === "base") {
          return { img: "gag-transistor", bruit: "PSCHITT !", titre: "La base a cramé",
            texte: `Fiou, il est brûlant ! La base a reçu ${unite(Math.abs(e.ib), "A")}, alors qu'elle n'a besoin que de quelques milliampères. La base, c'est la poignée du robinet : on la commande toujours à travers une résistance (1 kΩ à 10 kΩ).` };
        }
        if (e.raison === "collecteur") {
          return { img: "renard-suie", bruit: "PSCHITT !", titre: "Trop de courant pour lui",
            texte: `${unite(Math.abs(e.ic), "A")} entre le collecteur et l'émetteur, alors que mon ${t.nom} supporte ${unite(t.icmax, "A")}. Le transistor ne freine pas le courant tout seul quand il est grand ouvert : il faut une résistance (ou une ampoule) côté collecteur.` };
        }
        return { img: "hase-fumee", bruit: "FSHHH…", titre: "Le transistor a surchauffé",
          texte: `Kof kof… Le transistor a dû transformer ${unite(Math.abs(e.pw), "W")} en chaleur, et un ${t.nom} supporte ${unite(t.pmax, "W")}. À moitié ouvert, il chauffe : il a beaucoup de tension ET beaucoup de courant à la fois.` };
      },
    },

    voltmetre: {
      nom: "Voltmètre", cat: "mesure", corps: 34, p: {}, lettre: "V",
      astuce: "Il mesure la tension entre ses deux bornes. On le branche à côté du composant (en parallèle).",
      dessin: () => `<circle r="17" fill="#fff" stroke="#8e44ad" stroke-width="2.5"/>`,
      g: () => 1e-7,
      etiquette: (e) => unite(propre(e.v), "V"), lecture: true,
      mesure: (e) => `Le voltmètre mesure ${unite(propre(e.v), "V")}`,
    },

    amperemetre: {
      nom: "Ampèremètre", cat: "mesure", corps: 34, p: {}, lettre: "A",
      astuce: "Il mesure le courant qui le traverse. On le place dans le circuit (en série).",
      dessin: () => `<circle r="17" fill="#fff" stroke="#16a085" stroke-width="2.5"/>`,
      g: () => GFIL,
      etiquette: (e) => unite(propre(e.i), "A"), lecture: true,
      mesure: (e) => `L'ampèremètre mesure ${unite(propre(e.i), "A")}`,
    },
  };

  for (const t of Object.keys(TYPES)) {
    const d = TYPES[t];
    d.points = d.points || ["a", "b"];
    d.reglages = d.reglages || [];
  }

  function corps(e) { return TYPES[e.t].dessin ? TYPES[e.t].dessin(e) : ""; }

  /* Mini dessin pour les boutons de la boîte à outils */
  function icone(t) {
    if (t === "main") {
      return `<svg viewBox="-30 -18 60 36" aria-hidden="true"><path d="M-6 -13 L-6 9 L-1 4 L3 13 L7 11 L3 2 L10 2 Z" fill="currentColor"/></svg>`;
    }
    const d = TYPES[t];
    const e = { t, p: Object.assign({}, d.p) };
    const h = d.corps / 2;
    const pattes = h ? `M-30 0H${-h}M${h} 0H30` : "M-26 0H26";
    return `<svg viewBox="-34 -22 68 44" aria-hidden="true"><path d="${pattes}" class="bas-patte"/>${d.iconeExtra || ""}
      ${t === "fil" ? `<circle cx="-26" r="4" fill="currentColor"/><circle cx="26" r="4" fill="currentColor"/>` : ""}
      ${corps(e)}${d.lettre ? `<text y="6" text-anchor="middle" class="bas-lettre">${d.lettre}</text>` : ""}</svg>`;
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
    { nom: "Le transistor interrupteur", e: [
      ex("pile", [2, 9], [2, 2], { v: 9 }), ex("fil", [2, 2], [5, 2]), ex("fil", [5, 2], [9, 2]),
      ex("resistance", [9, 2], [9, 4], { r: 470 }), ex("led", [9, 4], [9, 6]),
      ex("transistor", [9, 6], [9, 8], {}, [8, 7]), ex("fil", [9, 8], [9, 9]), ex("fil", [9, 9], [2, 9]),
      ex("bouton", [5, 2], [5, 4]), ex("resistance", [5, 4], [5, 7], { r: 10000 }), ex("fil", [5, 7], [8, 7])] },
    { nom: "Le transistor amplifie", e: [
      ex("pile", [2, 10], [2, 2], { v: 9 }), ex("fil", [2, 2], [5, 2]), ex("fil", [5, 2], [10, 2]),
      ex("amperemetre", [10, 2], [10, 4]), ex("resistance", [10, 4], [10, 6], { r: 330 }),
      ex("led", [10, 6], [10, 8], { couleur: "verte" }), ex("transistor", [10, 8], [10, 10], {}, [9, 9]),
      ex("fil", [10, 10], [5, 10]), ex("fil", [5, 10], [2, 10]),
      ex("pot", [5, 2], [5, 6], { r: 10000, pos: 0.5 }, [6, 4]), ex("fil", [5, 6], [5, 10]),
      ex("fil", [6, 4], [7, 4]), ex("resistance", [7, 4], [7, 7], { r: 100000 }),
      ex("amperemetre", [7, 7], [7, 9]), ex("fil", [7, 9], [9, 9])] },
    { nom: "Un transistor sans résistance de base (gag !)", e: [
      ex("pile", [2, 8], [2, 2], { v: 9 }), ex("fil", [2, 2], [4, 2]), ex("fil", [4, 2], [8, 2]),
      ex("resistance", [8, 2], [8, 4], { r: 470 }), ex("led", [8, 4], [8, 6], { couleur: "jaune" }),
      ex("transistor", [8, 6], [8, 8], {}, [7, 7]), ex("fil", [8, 8], [2, 8]),
      ex("fil", [4, 2], [4, 7]), ex("fil", [4, 7], [7, 7])] },
  ];

  /* ================= Le simulateur ================= */

  let compteur = 0;
  const TACTILE = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  function monde(p) { return { x: p[0] * CELL, y: p[1] * CELL }; }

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

    const boutonOutil = (t) => `<button type="button" data-outil="${t}" title="${t === "main" ? "Choisir et déplacer" : TYPES[t].nom}">
      ${icone(t)}<span>${t === "main" ? "Choisir" : TYPES[t].nom}</span></button>`;

    const racine = document.createElement("div");
    racine.className = "bas";
    racine.innerHTML = `
      <div class="bas-barre">
        <button type="button" class="bas-play" data-action="play">▶ Lancer</button>
        <div class="bas-outils-base" role="toolbar" aria-label="Outils">
          ${boutonOutil("main")}${boutonOutil("fil")}
          <button type="button" class="bas-ouvrir-palette" data-action="palette" aria-expanded="false">
            <span class="bas-palette-icone"><svg viewBox="-34 -22 68 44" aria-hidden="true"><path d="M0 -14V14M-14 0H14" class="bas-patte"/></svg></span><span class="bas-palette-nom">Composants</span></button>
        </div>
        <div class="bas-barre-droite">
          <button type="button" data-action="annuler" title="Annuler (Ctrl+Z)" aria-label="Annuler">↶<span class="bas-txt"> Annuler</span></button>
          <button type="button" data-action="plein" title="Plein écran" aria-label="Plein écran">⛶<span class="bas-txt"> Plein écran</span></button>
          <button type="button" data-action="plus" class="bas-btn-plus" aria-expanded="false" title="Plus de commandes">⋯<span class="bas-txt"> Plus</span></button>
        </div>
      </div>
      <div class="bas-plus">
        <label>Exemples
          <select data-reglage="exemple">
            <option value="">choisir…</option>
            ${EXEMPLES.map((x, i) => `<option value="${i}">${x.nom}</option>`).join("")}
          </select>
        </label>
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
        <button type="button" data-action="zero" title="Remettre le temps à zéro et vider les condensateurs">⟲ Remise à zéro</button>
        <button type="button" data-action="reparer-tout">🔧 Tout réparer</button>
        <button type="button" data-action="effacer">🗑 Tout effacer</button>
        <button type="button" data-action="partager">🔗 Partager</button>
      </div>
      <div class="bas-atelier">
        <div class="bas-palette" role="toolbar" aria-label="Composants">
          <div class="bas-palette-tete"><strong>Composants</strong>
            <button type="button" data-action="fermer-palette" aria-label="Fermer">✕</button></div>
          ${CATEGORIES.map((c) => {
            const liste = Object.keys(TYPES).filter((t) => TYPES[t].cat === c.id);
            return liste.length ? `<div class="bas-categorie"><span class="bas-categorie-nom">${c.nom}</span>
              <div class="bas-categorie-outils">${liste.map(boutonOutil).join("")}</div></div>` : "";
          }).join("")}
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
          <div class="bas-haut">
            <div class="bas-aide"><span class="bas-aide-texte"></span>
              <button type="button" data-action="fin-fil" hidden>✓ Fin du fil</button></div>
            <div class="bas-choix" hidden>
              <strong class="bas-choix-nom"></strong>
              <div class="bas-choix-actions">
                <button type="button" data-action="tourner" title="Tourner (R)" aria-label="Tourner">↻</button>
                <button type="button" data-action="inverser" title="Retourner" aria-label="Retourner">⇄</button>
                <button type="button" data-action="reglages" class="bas-btn-reglages" title="Réglages" aria-label="Réglages">⚙</button>
                <button type="button" data-action="supprimer" title="Supprimer (Suppr)" aria-label="Supprimer">🗑</button>
                <button type="button" data-action="deselectionner" title="Fermer" aria-label="Fermer">✕</button>
              </div>
              <span class="bas-choix-mesure"></span>
            </div>
          </div>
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
        <div class="bas-panneau"></div>
      </div>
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
    const aide = $(".bas-aide-texte");
    const finFil = $('[data-action="fin-fil"]');
    const choix = $(".bas-choix");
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
        v: 0, i: 0, pw: 0, vprev: 0, vd: 0, vbe: 0, vbc: 0, stress: 0, grille: false, surcharge: false,
        phases: [0, 0, 0], limite: 0, appuye: false,
      };
      if (TYPES[t].points.includes("w")) e.w = w ? [w[0], w[1]] : wiperAuto(a, b);
      return e;
    }

    function pins(e) { return TYPES[e.t].points.map((k) => e[k]); }
    function longueur(a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); }
    function cle(p) { return p[0] + "," + p[1]; }
    const trouver = (id) => elements.find((x) => String(x.id) === String(id));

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

    /* Ce que les composants utilisent pour écrire leurs équations */
    const M = {
      dt: 1e-9,
      avance: false,
      /* conductance g entre les nœuds a et b */
      cond(a, b, g) {
        const n = nbNoeuds;
        G[a * n + a] += g; G[b * n + b] += g;
        G[a * n + b] -= g; G[b * n + a] -= g;
      },
      /* courant i qui traverse le composant de a vers b */
      cour(a, b, i) { Iv[a] -= i; Iv[b] += i; },
      /* courant qui quitte le nœud k vers le composant : i0 + Σ g·V(nœud) */
      ligne(k, termes, i0) {
        const n = nbNoeuds;
        for (const [j, g] of termes) G[k * n + j] += g;
        Iv[k] -= i0;
      },
    };

    function tamponner(e) {
      const d = TYPES[e.t];
      if (d.tamponner) d.tamponner(e, M);
      else M.cond(e.n[0], e.n[1], d.g(e));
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
      M.dt = dt; M.avance = avance;
      const nonLin = elements.filter((e) => TYPES[e.t].nonLineaire);
      for (let it = 0; it < 150; it++) {
        G.fill(0); Iv.fill(0);
        for (let i = 0; i < n; i++) G[i * n + i] = GMIN;
        for (const e of elements) tamponner(e);
        X.set(Iv);
        gauss(n, G, X);
        let stable = true;
        for (const e of nonLin) stable = TYPES[e.t].nonLineaire(e, X) && stable;
        if (stable) break;
      }
      if (!X.every(isFinite)) {
        // calcul impossible (cas extrême) : on repart de zéro plutôt que d'afficher n'importe quoi
        for (const e of elements) { e.vprev = 0; e.vd = 0; e.vbe = 0; e.vbc = 0; e.limite = 0; }
        X.fill(0);
      }
      for (const e of elements) resultat(e);
    }

    function resultat(e) {
      const d = TYPES[e.t];
      if (d.resultat) d.resultat(e, X, M);
      else {
        e.v = X[e.n[0]] - X[e.n[1]];
        e.i = e.v * d.g(e);
        e.pw = e.v * e.i;
      }
    }

    function apercu() {
      calculer(1e-9, false);
      majVisuels(0);
    }

    /* ---------- Dessin ---------- */

    function geometrie(e) {
      const A = monde(e.a), B = monde(e.b);
      const dx = B.x - A.x, dy = B.y - A.y;
      const L = Math.hypot(dx, dy) || 1;
      const ux = dx / L, uy = dy / L;
      const Mi = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
      const h = TYPES[e.t].corps / 2;
      let nx = uy, ny = -ux;                          // perpendiculaire (vers le haut pour un composant horizontal)
      if (e.w) {                                      // la 3e patte est du côté opposé à n
        const W = monde(e.w);
        if ((W.x - Mi.x) * nx + (W.y - Mi.y) * ny > 0) { nx = -nx; ny = -ny; }
      }
      return { A, B, M: Mi, ux, uy, nx, ny, h, ang: Math.atan2(dy, dx) * 180 / Math.PI,
        cote: nx * uy - ny * ux,                      // +1 : la 3e patte est du côté +y du repère local
        P1: { x: Mi.x - ux * h, y: Mi.y - uy * h }, P2: { x: Mi.x + ux * h, y: Mi.y + uy * h } };
    }

    function posEtiquette(e, g) {
      const dd = e.t === "led" || e.t === "ampoule" ? 30 : e.t === "transistor" ? 34 : 24;
      return { tx: g.M.x + g.nx * dd, ty: g.M.y + g.ny * dd + 4,
        ancre: g.nx > 0.5 ? "start" : g.nx < -0.5 ? "end" : "middle" };
    }

    function etiquette(e) { return TYPES[e.t].etiquette ? TYPES[e.t].etiquette(e) : ""; }

    function svgElement(e, fantome) {
      const d = TYPES[e.t];
      const g = geometrie(e);
      const { A, B, M: Mi, P1, P2, nx, ny, h } = g;
      const f = (n) => n.toFixed(1);
      const pattes = h
        ? `M${f(A.x)} ${f(A.y)}L${f(P1.x)} ${f(P1.y)}M${f(P2.x)} ${f(P2.y)}L${f(B.x)} ${f(B.y)}`
        : `M${f(A.x)} ${f(A.y)}L${f(B.x)} ${f(B.y)}`;
      let billes = [`M${f(A.x)} ${f(A.y)}L${f(B.x)} ${f(B.y)}`];
      let hit = billes[0];
      let extra = "";
      if (d.trace) {
        const t = d.trace(e, g, f);
        billes = t.billes || billes;
        hit += t.hit || "";
        extra = t.extra || "";
      }
      // signes + et − (non tournés, pour rester lisibles)
      let signes = "";
      const sg = typeof d.signes === "function" ? d.signes(e) : d.signes;
      if (sg) {
        const pos = { a: P1, b: P2 };
        for (const k of Object.keys(sg)) {
          const P = pos[k];
          signes += `<text x="${f(P.x - nx * 17)}" y="${f(P.y - ny * 17 + 5)}" text-anchor="middle" class="bas-signe">${sg[k]}</text>`;
        }
      }
      // étiquette
      const lab = etiquette(e);
      let texte = "";
      if (lab) {
        const { tx, ty, ancre } = posEtiquette(e, g);
        texte = `<text x="${f(tx)}" y="${f(ty)}" text-anchor="${ancre}" class="${d.lecture ? "bas-val bas-lecture" : "bas-val"}">${lab}</text>`;
      }
      const classes = ["bas-el", "bas-" + e.t];
      if (fantome) classes.push("fantome");
      if (!fantome && selection === e) classes.push("choisi");
      if (e.grille) classes.push("grille");
      const miroir = d.miroir && g.cote < 0 ? " scale(1,-1)" : "";
      return `<g class="${classes.join(" ")}" data-id="${e.id}">
        <path class="bas-hit" d="${hit}"/>
        <path class="bas-patte" d="${pattes}"/>
        ${extra}
        ${billes.map((p) => `<path class="bas-billes" d="${p}"/>`).join("")}
        <g class="bas-corps" transform="translate(${f(Mi.x)},${f(Mi.y)}) rotate(${g.ang.toFixed(2)})${miroir}">${corps(e)}</g>
        ${d.lettre ? `<text x="${f(Mi.x)}" y="${f(Mi.y + 6)}" text-anchor="middle" class="bas-lettre">${d.lettre}</text>` : ""}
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
      const r = TACTILE ? 15 : 11;
      couchePoignees.innerHTML = TYPES[selection.t].points.map((k) => {
        const P = monde(selection[k]);
        return `<circle cx="${P.x}" cy="${P.y}" r="${r}" class="bas-poignee" data-pin="${k}"/>`;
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
        const courants = e.courants && TYPES[e.t].points.length > 2 ? e.courants : [e.i];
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
        if (TYPES[e.t].lecture && d.val) d.val.textContent = etiquette(e);
        d.g.classList.toggle("surcharge", e.surcharge && !e.grille);
      }
      horloge.textContent = `t = ${temps < 100 ? temps.toFixed(2).replace(".", ",") : Math.round(temps)} s`;
      majMesures();
    }

    /* ---------- Surcharges et gags ---------- */

    function verifierSurcharges(dtReel) {
      for (const e of elements) {
        const d = TYPES[e.t];
        if (e.grille || !d.contrainte) { e.surcharge = false; continue; }
        const r = d.contrainte(e);
        e.surcharge = r > 1;
        if (r > 1) e.stress += Math.min(r - 1, 4) * d.rapidite * dtReel;
        else e.stress = Math.max(0, e.stress - 0.3 * dtReel);
        if (e.stress >= 1) griller(e);
      }
    }

    function griller(e) {
      const d = TYPES[e.t];
      const gag = d.gag ? d.gag(e) : { img: "renard-perplexe", bruit: "OUPS", titre: "Oups", texte: "Quelque chose a grillé." };
      e.grille = true;
      e.surcharge = false;
      e.stress = 0;
      dessinerTout();
      fumee(e, gag.bruit);
      son(d.bruit || "pschitt");
      filesGags.push({ e, gag });
      if (!gagCourant) gagSuivant();
      if (selection === e) afficherPanneau();
      racine.dispatchEvent(new CustomEvent("sim:etat", { bubbles: true, detail: { sim: "bac-a-sable", grille: e.t } }));
    }

    function fumee(e, bruit) {
      const { M: Mi } = geometrie(e);
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("transform", `translate(${Mi.x},${Mi.y})`);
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
      const scene = gag.img.startsWith("duo") || gag.img.startsWith("gag");
      img.src = window.CircuitsDuo ? window.CircuitsDuo.image(gag.img) : MASCOTTES + gag.img + ".webp";
      img.alt = perso(gag.img.startsWith("hase") ? "La hase" : gag.img.startsWith("duo") ? "Le renard et la hase" : "Le renard");
      gagBoite.classList.toggle("bas-gag-scene", scene);
      gagBoite.querySelector('[data-gag="reparer"]').hidden = !gagCourant.e;
      gagBoite.querySelector(".bas-gag-titre").textContent = perso(gag.titre);
      gagBoite.querySelector(".bas-gag-texte").textContent = perso(gag.texte);
      gagBoite.hidden = false;
    }

    function reparer(e) {
      e.grille = false; e.stress = 0; e.surcharge = false; e.vd = 0; e.vbe = 0; e.vbc = 0;
      if (e.t === "condo") e.vprev = 0;
    }

    /* ---------- Mesures (survol, bandeau et panneau) ---------- */

    function mesures(e) {
      const d = TYPES[e.t];
      if (d.mesure) return d.mesure(e, { enMarche });
      return `U = ${unite(propre(e.v), "V")} · I = ${unite(propre(e.i), "A")}`;
    }

    let survol = null, survolPos = null;
    function majMesures() {
      if (selection) {
        const txt = mesures(selection);
        const m = panneau.querySelector(".bas-mesure");
        if (m) m.textContent = txt;
        choix.querySelector(".bas-choix-mesure").textContent = txt;
      }
      if (survol && survolPos && elements.includes(survol) && survol !== selection) {
        infobulle.innerHTML = `<strong>${TYPES[survol.t].nom}</strong><br>${mesures(survol)}`;
        infobulle.hidden = false;
        const zw = zone.clientWidth;
        infobulle.style.left = Math.max(6, Math.min(survolPos.x + 14, zw - infobulle.offsetWidth - 6)) + "px";
        infobulle.style.top = (survolPos.y + 16) + "px";
      } else {
        infobulle.hidden = true;
      }
    }

    /* ---------- Panneau de réglages ---------- */

    function afficherPanneau() {
      const e = selection;
      choix.hidden = !e;
      zone.classList.toggle("bas-avec-choix", !!e);
      if (!e) {
        panneau.innerHTML = elements.length
          ? `<p class="bas-astuce">Touche un composant pour le régler et lire ses mesures.</p>`
          : `<p class="bas-astuce">Le plan de travail est vide : choisis un composant, puis touche la grille pour le poser. Ou charge un exemple !</p>`;
        return;
      }
      const T = TYPES[e.t];
      choix.querySelector(".bas-choix-nom").textContent = T.nom;
      choix.querySelector(".bas-btn-reglages").hidden = !T.reglages.length && !T.appui;
      let h = `<div class="bas-panneau-tete"><span class="bas-panneau-icone">${icone(e.t)}</span>
        <strong>${T.nom}</strong></div><p class="bas-astuce">${T.astuce || ""}</p>`;
      for (const r of T.reglages) {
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
      if (T.appui) {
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
      const r = TYPES[e.t].reglages.find((x) => x.cle === cleR);
      if (!r) return;
      if (r.ecrire) r.ecrire(e.p, Number(valeur));
      else if (r.liste && typeof r.liste[0][0] === "string") e.p[cleR] = valeur;
      else e.p[cleR] = Number(valeur);
      apresModif(true);
      afficherPanneau();
    }

    /* Actions sur le composant choisi (panneau et bandeau du plan de travail) */
    function actionSelection(action) {
      const e = selection;
      if (!e) return false;
      switch (action) {
        case "tourner": {
          const rot = (p) => [e.a[0] - (p[1] - e.a[1]), e.a[1] + (p[0] - e.a[0])];
          for (const k of TYPES[e.t].points) if (k !== "a") e[k] = rot(e[k]);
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
        case "deselectionner": choisir(null); break;
        case "reglages":
          panneau.scrollIntoView({ behavior: "smooth", block: "nearest" });
          panneau.classList.remove("bas-clin");
          void panneau.offsetWidth;
          panneau.classList.add("bas-clin");
          break;
        default: return false;
      }
      return true;
    }

    choix.addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-action]");
      if (b) actionSelection(b.dataset.action);
    });

    panneau.addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      const reg = b.closest(".bas-reglage[data-cle]");
      if (reg && b.dataset.val !== undefined) { changerReglage(reg.dataset.cle, b.dataset.val); return; }
      if (b.dataset.action) actionSelection(b.dataset.action);
    });
    panneau.addEventListener("change", (ev) => {
      const inp = ev.target;
      if (inp.dataset.saisie && selection) {
        const r = TYPES[selection.t].reglages.find((x) => x.cle === inp.dataset.saisie);
        const v = lireValeur(inp.value);
        if (!isFinite(v) || v < r.min || v > r.max) {
          dire(`Je n'ai pas compris « ${inp.value} ». Essaie par exemple ${unite(r.choix[1], r.u)} (entre ${unite(r.min, r.u)} et ${unite(r.max, r.u)}).`);
          afficherPanneau();
          return;
        }
        changerReglage(inp.dataset.saisie, v);
      }
      if (inp.dataset.glissiere) memoriser();
    });
    panneau.addEventListener("input", (ev) => {
      const inp = ev.target;
      if (inp.dataset.glissiere && selection) {
        selection.p[inp.dataset.glissiere] = Number(inp.value) / 100;
        apresModif(false);
      }
    });
    // bouton poussoir depuis le panneau
    panneau.addEventListener("pointerdown", (ev) => {
      if (ev.target.closest('[data-action="appui"]') && selection && TYPES[selection.t].appui) {
        const e = selection;
        appuyer(e, true);
        const lacher = () => { appuyer(e, false); window.removeEventListener("pointerup", lacher); window.removeEventListener("pointercancel", lacher); };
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
        if (!o || !Object.prototype.hasOwnProperty.call(TYPES, o.t) || !pointValide(o.a) || !pointValide(o.b)) continue;
        if (o.a[0] === o.b[0] && o.a[1] === o.b[1]) continue;
        const p = {};
        const def = TYPES[o.t].p;
        if (o.p && typeof o.p === "object") {
          for (const k of Object.keys(def)) {
            const v = o.p[k];
            if (typeof def[k] === "number" && typeof v === "number" && isFinite(v)) p[k] = v;
            if (k === "couleur" && Object.prototype.hasOwnProperty.call(LED_COULEURS, v)) p[k] = v;
          }
        }
        if (p.pos !== undefined) p.pos = Math.max(0, Math.min(1, p.pos));
        if (o.t === "ampoule" && (p.vn <= 0 || p.in <= 0)) { delete p.vn; delete p.in; }
        if (o.t === "transistor" && !TRANSISTORS[p.modele]) delete p.modele;
        let w = o.w;
        if (TYPES[o.t].points.includes("w") && (!pointValide(w) || cle(w) === cle(o.a) || cle(w) === cle(o.b))) w = null;
        liste.push(nouvelElement(o.t, o.a, o.b, p, w));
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

    function annuler() {
      if (historique.length > 1) {
        historique.pop();
        charger(historique[historique.length - 1]);
        try { localStorage.setItem(CLE_STOCKAGE, historique[historique.length - 1]); } catch (e) { /* rien */ }
        topologie(); dessinerTout(); afficherPanneau();
        if (!enMarche) apercu();
      } else dire("Rien à annuler.");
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
      const w = Math.max(5 * CELL, Math.min(120 * CELL, vue.w * facteur));
      vue.w = w; vue.h = w * taille.h / taille.w;
      vue.x = P.x - sx / taille.w * vue.w;
      vue.y = P.y - sy / taille.h * vue.h;
      appliquerVue();
    }

    function recentrer() {
      // sur un petit écran, on garde des cases assez grandes pour le doigt
      const minCases = taille.w < 500 ? 7 : 10;
      if (!elements.length) {
        vue.w = Math.max(minCases, Math.min(16, taille.w / 36)) * CELL; vue.h = vue.w * taille.h / taille.w;
        vue.x = -CELL; vue.y = -CELL;
        appliquerVue();
        return;
      }
      // le cadre de tout le montage, étiquettes comprises (en unités du dessin)
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      const prendre = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
      for (const e of elements) {
        for (const p of pins(e)) prendre(p[0] * CELL, p[1] * CELL);
        const lab = etiquette(e);
        if (lab) {
          const { tx, ty, ancre } = posEtiquette(e, geometrie(e));
          const L = lab.length * 7.5;
          const xa = ancre === "start" ? tx : ancre === "end" ? tx - L : tx - L / 2;
          prendre(xa, ty - 12); prendre(xa + L, ty + 4);
        }
      }
      // de la place en haut pour le bandeau d'aide
      const mx = 0.6 * CELL, mh = 1.9 * CELL, mb = 0.8 * CELL;
      const bh = y1 - y0 + mh + mb;
      // à droite, de la place pour les boutons de zoom (≈ 50 pixels d'écran), sauf sur un téléphone
      const reserve = taille.w < 500 ? 0 : 50;
      let w = 0;
      for (let k = 0; k < 2; k++) {
        const droite = reserve * (w || (x1 - x0 + 2 * mx)) / taille.w;
        w = Math.max(minCases * CELL, x1 - x0 + 2 * mx + droite, bh * taille.w / taille.h);
      }
      vue.w = w;
      vue.h = vue.w * taille.h / taille.w;
      const droite = reserve * vue.w / taille.w;
      vue.x = (x0 - mx + x1 + mx + droite) / 2 - vue.w / 2;
      vue.y = ((y0 - mh) + (y1 + mb)) / 2 - vue.h / 2;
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
    const SEUIL = TACTILE ? 10 : 4;            // on ne bouge qu'après quelques pixels : un doigt tremble

    /* Pour un composant (pas un fil), la longueur minimale est de 2 cases */
    function finAjustee(t, a, b) {
      if (t === "fil" || longueur(a, b) >= 2) return b;
      let dx = b[0] - a[0], dy = b[1] - a[1];
      if (!dx && !dy) dx = 1;
      if (Math.abs(dx) >= Math.abs(dy)) return [a[0] + 2 * Math.sign(dx), a[1]];
      return [a[0], a[1] + 2 * Math.sign(dy)];
    }

    /* Où poser un composant : un simple toucher le centre sur le point touché */
    function pose(t, depart, fin) {
      if (memePoint(depart, fin)) {
        if (TYPES[t].poseDefaut) return TYPES[t].poseDefaut(depart);
        return { a: [depart[0] - 1, depart[1]], b: [depart[0] + 1, depart[1]] };
      }
      return { a: depart, b: finAjustee(t, depart, fin) };
    }

    function dessinerFantome(t, a, b, tap) {
      if (!a || !b || (memePoint(a, b) && !tap)) {
        coucheFantome.innerHTML = a ? `<circle cx="${a[0] * CELL}" cy="${a[1] * CELL}" r="8" class="bas-depart"/>` : "";
        return;
      }
      const P = pose(t, a, b);
      const e = nouvelElement(t, P.a, P.b, null, P.w);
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
      fermerPalette();
      doigts.set(ev.pointerId, posEcran(ev));
      try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* rien */ }
      if (doigts.size === 2) {
        // deux doigts : zoom et déplacement
        if (geste && geste.bouton) appuyer(geste.bouton, false);
        if (geste && geste.mode === "deplacer" && geste.bouge) annulerDeplacement(geste);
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
          geste = { mode: "pin", e: selection, pin: poignee.dataset.pin, depart: g, s0: s, bouge: false };
        } else if (groupe) {
          const e = trouver(groupe.dataset.id);
          if (selection !== e) choisir(e);
          geste = { mode: "deplacer", e, depart: g, s0: s, orig: TYPES[e.t].points.map((k) => e[k].slice()), bouge: false };
          if (TYPES[e.t].appui) { geste.bouton = e; appuyer(e, true); }
        } else {
          geste = { mode: "panoramique", s0: s, v0: { x: vue.x, y: vue.y }, bouge: false };
        }
      } else {
        geste = { mode: "tracer", depart: g, fin: g, s0: s };
        const a = filEnAttente && outil === "fil" ? filEnAttente : g;
        dessinerFantome(outil, a, g, outil !== "fil");
      }
    });

    function annulerDeplacement(g) {
      TYPES[g.e.t].points.forEach((k, i) => { g.e[k] = g.orig[i].slice(); });
      topologie(); dessinerTout();
    }

    svg.addEventListener("pointermove", (ev) => {
      const s = posEcran(ev);
      if (doigts.has(ev.pointerId)) doigts.set(ev.pointerId, s);
      if (!geste) {
        // survol à la souris : les mesures
        if (ev.pointerType === "mouse") {
          const groupe = ev.target.closest && ev.target.closest(".bas-el:not(.fantome)");
          survol = groupe ? trouver(groupe.dataset.id) : null;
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
        vue.w = Math.max(5 * CELL, Math.min(120 * CELL, geste.w0 * geste.d0 / d));
        vue.h = vue.w * taille.h / taille.w;
        vue.x = geste.P0.x - m.x / taille.w * vue.w;
        vue.y = geste.P0.y - m.y / taille.h * vue.h;
        appliquerVue();
        return;
      }
      if (geste.mode === "pince") return;
      const loin = Math.hypot(s.x - geste.s0.x, s.y - geste.s0.y) > SEUIL;
      const g = grilleDe(ev);
      if (geste.mode === "panoramique") {
        if (!loin && !geste.bouge) return;
        geste.bouge = true;
        const dx = s.x - geste.s0.x, dy = s.y - geste.s0.y;
        vue.x = geste.v0.x - dx / taille.w * vue.w;
        vue.y = geste.v0.y - dy / taille.h * vue.h;
        appliquerVue();
      } else if (geste.mode === "tracer") {
        if (!loin && !geste.glisse) return;
        geste.glisse = true;
        geste.fin = g;
        const a = outil === "fil" && filEnAttente ? filEnAttente : geste.depart;
        dessinerFantome(outil, a, g);
      } else if (geste.mode === "deplacer") {
        if (!loin && !geste.bouge) return;
        const dx = g[0] - geste.depart[0], dy = g[1] - geste.depart[1];
        geste.bouge = true;
        const e = geste.e;
        TYPES[e.t].points.forEach((k, i) => { e[k] = [geste.orig[i][0] + dx, geste.orig[i][1] + dy]; });
        topologie();
        dessinerTout();
      } else if (geste.mode === "pin") {
        if (!loin && !geste.bouge) return;
        const e = geste.e;
        if (memePoint(g, e[geste.pin])) return;
        const autres = TYPES[e.t].points.filter((k) => k !== geste.pin).map((k) => e[k]);
        if (autres.some((p) => memePoint(p, g))) return;
        if (geste.pin !== "w" && e.t !== "fil" && longueur(g, geste.pin === "a" ? e.b : e.a) < 2) return;
        e[geste.pin] = g;
        if (e.w && geste.pin !== "w") e.w = wiperAuto(e.a, e.b);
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
      if (g.mode === "panoramique") {
        if (!g.bouge && selection) choisir(null);     // toucher le fond : on lâche le composant
      } else if (g.mode === "tracer") {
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
          const P = pose(outil, g.depart, fin);
          const e = nouvelElement(outil, P.a, P.b, null, P.w);
          elements.push(e);
          coucheFantome.innerHTML = "";
          changerOutil("main");
          selection = e;
          apresModif(true);
          afficherPanneau();
        }
      } else if (g.mode === "deplacer") {
        if (!g.bouge && TYPES[g.e.t].basculer) {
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
      if (!ev.ctrlKey && !racine.classList.contains("bas-plein")) return;   // la molette seule fait défiler la page
      ev.preventDefault();
      const s = posEcran(ev);
      zoomer(Math.exp(ev.deltaY * 0.01), s.x, s.y);
    }, { passive: false });
    svg.addEventListener("keydown", (ev) => {
      if ((ev.key === "Delete" || ev.key === "Backspace") && selection) { ev.preventDefault(); supprimer(selection); }
      if ((ev.key === "r" || ev.key === "R") && selection && !ev.ctrlKey && !ev.metaKey) { ev.preventDefault(); actionSelection("tourner"); }
      if (ev.key === "z" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); annuler(); }
      if (ev.key === "Escape") {
        filEnAttente = null; coucheFantome.innerHTML = ""; majAide();
        if (racine.classList.contains("bas-plein")) pleinEcran(false);
        else choisir(null);
      }
      if (ev.key === " ") { ev.preventDefault(); basculer(); }
    });

    /* ---------- Outils et commandes ---------- */

    function majAide() {
      let t;
      if (outil === "main") t = TACTILE ? "Touche un composant pour le régler, glisse-le pour le déplacer. Deux doigts pour zoomer."
        : "Clique sur un composant pour le régler, glisse-le pour le déplacer, glisse le fond pour te promener.";
      else if (outil === "fil") t = filEnAttente ? "Touche le point suivant pour continuer le fil." : "Trace un fil d'un point à un autre, ou touche les points l'un après l'autre.";
      else t = `Touche la grille pour poser : ${TYPES[outil].nom.toLowerCase()}. Ou fais glisser pour choisir sa direction et sa longueur.`;
      aide.textContent = t;
      finFil.hidden = !(outil === "fil" && filEnAttente);
    }

    function changerOutil(t) {
      outil = t;
      filEnAttente = null;
      coucheFantome.innerHTML = "";
      racine.querySelectorAll("[data-outil]").forEach((b) => b.classList.toggle("actif", b.dataset.outil === t));
      // le bouton « Composants » montre le composant en cours de pose
      const bp = $(".bas-ouvrir-palette");
      const composant = t !== "main" && t !== "fil";
      bp.classList.toggle("actif", composant);
      bp.querySelector(".bas-palette-icone").innerHTML = composant ? icone(t) : `<svg viewBox="-34 -22 68 44" aria-hidden="true"><path d="M0 -14V14M-14 0H14" class="bas-patte"/></svg>`;
      bp.querySelector(".bas-palette-nom").textContent = composant ? TYPES[t].nom : "Composants";
      zone.dataset.outil = t;
      majAide();
    }

    function ouvrirPalette(oui) {
      racine.classList.toggle("bas-palette-ouverte", oui);
      $(".bas-ouvrir-palette").setAttribute("aria-expanded", String(oui));
    }
    function fermerPalette() { if (racine.classList.contains("bas-palette-ouverte")) ouvrirPalette(false); }

    racine.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-outil]");
      if (!b || !racine.contains(b)) return;
      changerOutil(b.dataset.outil);
      if (outil !== "main" && selection) choisir(null);
      fermerPalette();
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
      const nPas = elements.some((e) => TYPES[e.t].dynamique && !e.grille) ? 8 : 1;
      for (let k = 0; k < nPas; k++) calculer(avance / nPas, true);
      temps += avance;
      verifierSurcharges(dtReel);
      majVisuels(dtReel);
    }

    function pleinEcran(oui) {
      racine.classList.toggle("bas-plein", oui);
      document.documentElement.classList.toggle("bas-sans-defilement", oui);
      const b = $('[data-action="plein"]');
      b.innerHTML = oui ? "✕<span class=\"bas-txt\"> Quitter</span>" : "⛶<span class=\"bas-txt\"> Plein écran</span>";
      b.setAttribute("aria-label", oui ? "Quitter le plein écran" : "Plein écran");
      requestAnimationFrame(() => { mesurer(); recentrer(); });
    }

    function copier(texte) {
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texte);
      return Promise.reject(new Error("pas de presse-papiers"));
    }

    function commande(action) {
      switch (action) {
        case "play": basculer(); break;
        case "palette": ouvrirPalette(!racine.classList.contains("bas-palette-ouverte")); break;
        case "fermer-palette": ouvrirPalette(false); break;
        case "plus": {
          const oui = !racine.classList.contains("bas-plus-ouvert");
          racine.classList.toggle("bas-plus-ouvert", oui);
          $(".bas-btn-plus").setAttribute("aria-expanded", String(oui));
          requestAnimationFrame(mesurer);
          break;
        }
        case "fin-fil": filEnAttente = null; coucheFantome.innerHTML = ""; majAide(); break;
        case "zero":
          temps = 0;
          for (const e of elements) { e.vprev = 0; e.stress = 0; e.phases = [0, 0, 0]; }
          if (!enMarche) apercu();
          dire("Temps remis à zéro, condensateurs vidés.");
          break;
        case "annuler": annuler(); break;
        case "reparer-tout": {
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
          break;
        }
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
        case "zoom+": zoomer(1 / 1.25); break;
        case "zoom-": zoomer(1.25); break;
        case "recentrer": recentrer(); break;
      }
    }

    for (const s of [".bas-barre", ".bas-plus", ".bas-zoom", ".bas-palette-tete", ".bas-aide"]) {
      $(s).addEventListener("click", (ev) => {
        const b = ev.target.closest("button[data-action]");
        if (b) commande(b.dataset.action);
      });
    }

    $(".bas-plus").addEventListener("change", (ev) => {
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
        if (racine.classList.contains("bas-plus-ouvert")) commande("plus");
      }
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
    racine.basApi = { get elements() { return elements; }, calculer, topologie, apercu, basculer, encoder, exporter, importer, griller, verifierSurcharges, EXEMPLES };
  }

  function demarrer() {
    document.querySelectorAll("div.bac-a-sable").forEach((hote) => BacASable(hote));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
