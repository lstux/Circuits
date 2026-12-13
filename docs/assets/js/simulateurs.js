/*
 * Simulateurs interactifs de Circuits.
 *
 * Dans une page Markdown, on place :
 *   <div class="sim" data-sim="circuit"></div>
 * et ce script le remplace par le simulateur correspondant.
 *
 * Aucun composant n'est jamais « grillé » : quand un montage serait dangereux,
 * le simulateur l'explique et coupe avant.
 */
(function () {
  "use strict";

  /* ---------- Petits outils ---------- */

  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function fmt(n, digits) {
    return n.toFixed(digits).replace(".", ",");
  }

  let audioCtx = null;
  function bip(duree) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.frequency.value = 2400;
      g.gain.value = 0.05;
      o.connect(g).connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + (duree || 0.25));
    } catch (e) { /* pas de son, tant pis */ }
  }

  /*
   * Prévient la page qu'un simulateur a changé d'état. Les parcours
   * (parcours.js) écoutent cet évènement pour valider les défis.
   */
  function signaler(cadreSim, detail) {
    cadreSim.dispatchEvent(new CustomEvent("sim:etat", { bubbles: true, detail }));
  }

  function cadre(titre, consigne) {
    return el(`
      <div class="sim-cadre">
        <div class="sim-entete">
          <span class="sim-badge">Simulateur</span>
          <strong>${titre}</strong>
        </div>
        <p class="sim-consigne">${consigne}</p>
        <div class="sim-scene"></div>
        <div class="sim-commandes"></div>
        <p class="sim-message" aria-live="polite"></p>
      </div>`);
  }

  /* Dessins réutilisés */
  const AMPOULE = (x, y) => `
    <g class="sim-ampoule" transform="translate(${x},${y})">
      <circle class="sim-halo" r="58" />
      <circle class="sim-verre" r="30" />
      <path class="sim-filament" d="M-10 6 q10 -18 20 0" />
      <rect class="sim-culot" x="-15" y="28" width="30" height="34" rx="3" />
    </g>`;

  const PILE = (x, y, label) => `
    <g transform="translate(${x},${y})">
      <rect class="sim-pile" x="0" y="0" width="70" height="110" rx="6" />
      <text x="35" y="28" text-anchor="middle" class="sim-signe">+</text>
      <text x="35" y="98" text-anchor="middle" class="sim-signe">−</text>
      <text x="35" y="62" text-anchor="middle" class="sim-pile-label">${label}</text>
    </g>`;

  /* Allume l'ampoule : eclat entre 0 (éteinte) et 1 (pleine lumière) */
  function eclairer(svg, eclat) {
    const e = Math.max(0, Math.min(1, eclat));
    const verre = svg.querySelector(".sim-verre");
    const halo = svg.querySelector(".sim-halo");
    const fil = svg.querySelector(".sim-filament");
    const r = Math.round(236 + (255 - 236) * e);
    const g = Math.round(240 + (235 - 240) * e);
    const b = Math.round(241 + (100 - 241) * e);
    verre.style.fill = `rgb(${r},${g},${b})`;
    halo.style.opacity = (0.75 * e).toFixed(2);
    fil.style.stroke = e > 0.05 ? "#e67e22" : "#7f8c8d";
    fil.style.strokeWidth = e > 0.05 ? 3 : 2;
  }

  /* Anime le courant le long des fils (vitesse 0 = arrêt) */
  function animerCourant(svg, vitesse, sensElectrons) {
    svg.querySelectorAll(".sim-flux").forEach((p) => {
      if (vitesse <= 0) {
        p.style.opacity = 0;
        p.style.animation = "none";
        return;
      }
      p.style.opacity = 1;
      const duree = (2.2 / vitesse).toFixed(2);
      p.style.animation = `sim-flux ${duree}s linear infinite`;
      p.style.animationDirection = sensElectrons ? "reverse" : "normal";
      p.classList.toggle("electrons", !!sensElectrons);
    });
  }

  /* ---------- 1. Le circuit à fermer (fiche 1.1) ---------- */

  function simCircuit(hote) {
    const c = cadre(
      "Ferme le circuit",
      "Clique sur l'interrupteur ou sur la pince pour ouvrir et fermer la boucle."
    );
    const scene = c.querySelector(".sim-scene");
    scene.innerHTML = `
      <svg viewBox="0 0 520 280" role="img" aria-label="Une pile, un interrupteur et une ampoule reliés par des fils">
        ${PILE(40, 90, "4,5 V")}
        <!-- fil du + vers l'interrupteur puis l'ampoule -->
        <path class="sim-fil" d="M110 110 H170 V50 H220" />
        <path class="sim-fil" d="M300 50 H400 V72" />
        <!-- fil du retour, avec la pince -->
        <path class="sim-fil retour" d="M400 160 V240 H260" />
        <path class="sim-fil retour" d="M220 240 H140 V180 H110" />
        <!-- flux animé (même trajet, en pointillés) -->
        <path class="sim-flux" d="M110 110 H170 V50 H400 V72" />
        <path class="sim-flux" d="M400 160 V240 H140 V180 H110" />
        <!-- interrupteur -->
        <g class="sim-cliquable" data-role="inter" tabindex="0" role="button" aria-label="Interrupteur">
          <rect x="210" y="20" width="100" height="60" fill="transparent" />
          <circle cx="220" cy="50" r="6" class="sim-borne" />
          <circle cx="300" cy="50" r="6" class="sim-borne" />
          <line class="sim-levier" x1="220" y1="50" x2="296" y2="50" />
          <text x="260" y="98" text-anchor="middle" class="sim-etiquette">interrupteur</text>
        </g>
        <!-- pince crocodile -->
        <g class="sim-cliquable" data-role="pince" tabindex="0" role="button" aria-label="Pince crocodile">
          <rect x="210" y="215" width="70" height="55" fill="transparent" />
          <circle cx="220" cy="240" r="6" class="sim-borne" />
          <g class="sim-pince">
            <path d="M220 236 L256 233 L260 240 L256 247 L220 244 Z" />
          </g>
          <circle cx="260" cy="240" r="6" class="sim-borne" />
          <text x="240" y="272" text-anchor="middle" class="sim-etiquette">pince</text>
        </g>
        ${AMPOULE(400, 100)}
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <button type="button" data-role="inter">Interrupteur</button>
      <button type="button" data-role="pince">Pince</button>
      <label><input type="checkbox" data-role="electrons"> Montrer le sens des électrons</label>`;
    hote.replaceWith(c);

    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const etat = { inter: false, pince: true, electrons: false };

    function maj() {
      const ferme = etat.inter && etat.pince;
      svg.querySelector(".sim-levier").setAttribute("y2", etat.inter ? 50 : 18);
      svg.querySelector(".sim-levier").setAttribute("x2", etat.inter ? 296 : 290);
      svg.querySelector(".sim-pince").setAttribute(
        "transform", etat.pince ? "translate(18,0)" : "translate(0,0) rotate(-25 220 240)"
      );
      eclairer(svg, ferme ? 1 : 0);
      animerCourant(svg, ferme ? 1 : 0, etat.electrons);
      cmd.querySelector('button[data-role="inter"]').textContent =
        etat.inter ? "Ouvrir l'interrupteur" : "Fermer l'interrupteur";
      cmd.querySelector('button[data-role="pince"]').textContent =
        etat.pince ? "Décrocher la pince" : "Raccrocher la pince";
      if (ferme) {
        msg.textContent = etat.electrons
          ? "Circuit fermé. Les électrons partent du − et reviennent au + (sens opposé au sens conventionnel)."
          : "Circuit fermé : le courant fait le tour, du + de la pile jusqu'au −, et l'ampoule brille !";
      } else if (!etat.pince) {
        msg.textContent = "La pince est décrochée : la boucle est coupée, le courant ne passe nulle part.";
      } else {
        msg.textContent = "Interrupteur ouvert : la boucle est coupée, l'ampoule reste éteinte.";
      }
      signaler(c, { sim: "circuit", inter: etat.inter, pince: etat.pince, ferme, electrons: etat.electrons });
    }

    function basculer(role) {
      if (role === "inter") etat.inter = !etat.inter;
      if (role === "pince") etat.pince = !etat.pince;
      maj();
    }
    c.querySelectorAll('[data-role="inter"], [data-role="pince"]').forEach((n) => {
      n.addEventListener("click", () => basculer(n.dataset.role));
      n.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); basculer(n.dataset.role); }
      });
    });
    cmd.querySelector('[data-role="electrons"]').addEventListener("change", (ev) => {
      etat.electrons = ev.target.checked;
      maj();
    });
    maj();
  }

  /* ---------- 2. Tension, courant et l'analogie de l'eau (fiche 1.2) ---------- */

  /*
   * Modèle simplifié d'une ampoule 3,5 V / 0,3 A : la résistance du filament
   * augmente quand il chauffe, d'où un courant à peu près en U^0,55.
   */
  const AMPOULE_NOM = { u: 3.5, i: 0.3 };
  function courantAmpoule(u) {
    if (u <= 0) return 0;
    return AMPOULE_NOM.i * Math.pow(u / AMPOULE_NOM.u, 0.55);
  }
  function eclatAmpoule(u) {
    // La lumière d'un filament monte beaucoup plus vite que la puissance.
    const p = u * courantAmpoule(u);
    const pNom = AMPOULE_NOM.u * AMPOULE_NOM.i;
    return Math.pow(p / pNom, 1.8);
  }

  function simEau(hote) {
    const c = cadre(
      "Tension et courant",
      "Choisis une pile. Compare la pompe (à gauche) et la pile (à droite) : plus la poussée est forte, plus ça circule."
    );
    const scene = c.querySelector(".sim-scene");
    scene.innerHTML = `
      <svg viewBox="0 0 640 270" role="img" aria-label="À gauche une boucle d'eau avec une pompe et un moulin, à droite une boucle électrique avec une pile et une ampoule">
        <g transform="translate(20,10)">
          <text x="140" y="16" text-anchor="middle" class="sim-titre">Avec de l'eau</text>
          <rect class="sim-tuyau" x="40" y="45" width="200" height="170" rx="12" />
          <rect class="sim-flux eau" x="40" y="45" width="200" height="170" rx="12" />
          <circle cx="40" cy="130" r="30" class="sim-pompe" />
          <text x="40" y="135" text-anchor="middle" class="sim-blanc">pompe</text>
          <g class="sim-moulin" transform="translate(240,130)">
            <circle r="30" class="sim-moulin-fond" />
            <g class="sim-pales"><line x1="-22" y1="0" x2="22" y2="0"/><line x1="0" y1="-22" x2="0" y2="22"/></g>
          </g>
          <text x="140" y="250" text-anchor="middle" class="sim-etiquette" data-role="pression"></text>
        </g>
        <g transform="translate(340,10)">
          <text x="140" y="16" text-anchor="middle" class="sim-titre">Avec l'électricité</text>
          <path class="sim-fil" d="M75 100 V45 H240 V82" />
          <path class="sim-fil" d="M240 172 V215 H75 V160" />
          <path class="sim-flux" d="M75 100 V45 H240 V82" />
          <path class="sim-flux" d="M240 172 V215 H75 V160" />
          <g transform="translate(5,-5) scale(1)">
            <rect class="sim-pile" x="35" y="80" width="70" height="100" rx="6" />
            <text x="70" y="102" text-anchor="middle" class="sim-signe">+</text>
            <text x="70" y="172" text-anchor="middle" class="sim-signe">−</text>
            <text x="70" y="138" text-anchor="middle" class="sim-pile-label" data-role="label">4,5 V</text>
          </g>
          ${AMPOULE(240, 110)}
          <text x="140" y="250" text-anchor="middle" class="sim-etiquette" data-role="mesure"></text>
        </g>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <div class="sim-choix" role="radiogroup" aria-label="Choix de la pile">
        <button type="button" data-u="0">Pas de pile</button>
        <button type="button" data-u="1.5">Pile AA · 1,5 V</button>
        <button type="button" data-u="3">2 piles AA · 3 V</button>
        <button type="button" data-u="4.5">Pile plate · 4,5 V</button>
        <button type="button" data-u="9">Pile carrée · 9 V</button>
      </div>
      <label><input type="checkbox" data-role="ouvert"> Ouvrir le circuit (robinet fermé)</label>`;
    hote.replaceWith(c);

    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const pales = svg.querySelector(".sim-pales");
    const etat = { u: 4.5, ouvert: false };
    let angle = 0, vitesseMoulin = 0, dernier = null;

    function tourner(t) {
      if (dernier !== null) angle = (angle + vitesseMoulin * (t - dernier) * 0.36) % 360;
      dernier = t;
      pales.setAttribute("transform", `rotate(${angle})`);
      requestAnimationFrame(tourner);
    }
    requestAnimationFrame(tourner);

    function maj() {
      cmd.querySelectorAll("[data-u]").forEach((b) => {
        const actif = parseFloat(b.dataset.u) === etat.u;
        b.classList.toggle("actif", actif);
        b.setAttribute("aria-pressed", actif);
      });
      svg.querySelector('[data-role="label"]').textContent = etat.u ? `${fmt(etat.u, 1)} V` : "—";
      const tropFort = etat.u > 5;
      const u = etat.ouvert || tropFort ? 0 : etat.u;
      const i = etat.ouvert || tropFort ? 0 : courantAmpoule(etat.u);
      const relatif = i / AMPOULE_NOM.i;
      eclairer(svg, tropFort || etat.ouvert ? 0 : eclatAmpoule(u));
      animerCourant(svg, relatif, false);
      vitesseMoulin = relatif;
      svg.querySelector('[data-role="pression"]').textContent =
        etat.u ? `Pression de la pompe : ${"▮".repeat(Math.round(etat.u))}` : "La pompe est arrêtée";
      svg.querySelector('[data-role="mesure"]').textContent =
        `Tension U = ${fmt(etat.u, 1)} V · Courant I = ${Math.round(i * 1000)} mA`;

      if (tropFort) {
        msg.innerHTML = "<strong>Stop !</strong> Cette ampoule est prévue pour 3,5 V. À 9 V, le courant serait bien trop fort et son filament fondrait. Le simulateur a coupé le circuit : on ne grille rien, même pour voir.";
      } else if (etat.u === 0) {
        msg.textContent = "Sans pile, rien ne pousse : ni l'eau, ni le courant.";
      } else if (etat.ouvert) {
        msg.textContent = `La pile pousse toujours (${fmt(etat.u, 1)} V), mais le circuit est ouvert : aucun courant ne circule. La tension est là, le courant non.`;
      } else if (etat.u < 2) {
        msg.textContent = "La pile AA pousse faiblement : un petit courant passe, l'ampoule rougeoie à peine.";
      } else if (etat.u < 4) {
        msg.textContent = "Avec 3 V, ça pousse plus fort : plus de courant, l'ampoule brille mieux.";
      } else {
        msg.textContent = "Avec 4,5 V, la pompe pousse fort : le courant est grand et l'ampoule brille bien.";
      }
      signaler(c, { sim: "eau", u: etat.u, ouvert: etat.ouvert, tropFort, i });
    }

    cmd.querySelectorAll("[data-u]").forEach((b) =>
      b.addEventListener("click", () => { etat.u = parseFloat(b.dataset.u); maj(); })
    );
    cmd.querySelector('[data-role="ouvert"]').addEventListener("change", (ev) => {
      etat.ouvert = ev.target.checked;
      maj();
    });
    maj();
  }

  /* ---------- 3. Le multimètre virtuel (fiche 1.3) ---------- */

  const OBJETS_MESURE = [
    { id: "aa-neuve", nom: "Pile AA neuve", type: "pile", u: 1.6 },
    { id: "aa-usee", nom: "Pile AA usée", type: "pile", u: 1.21 },
    { id: "plate", nom: "Pile plate", type: "pile", u: 4.72 },
    { id: "9v", nom: "Pile 9 V", type: "pile", u: 9.38 },
    { id: "fil-bon", nom: "Fil en bon état", type: "fil", ok: true },
    { id: "fil-coupe", nom: "Fil coupé dedans", type: "fil", ok: false },
  ];

  function simMultimetre(hote) {
    const c = cadre(
      "Le multimètre virtuel",
      "Tourne le sélecteur, puis choisis ce que tu touches avec les pointes."
    );
    const scene = c.querySelector(".sim-scene");
    scene.innerHTML = `
      <svg viewBox="0 0 520 340" role="img" aria-label="Un multimètre relié par deux cordons à l'objet mesuré">
        <rect x="20" y="15" width="210" height="270" rx="18" class="sim-mm-corps" />
        <rect x="45" y="35" width="160" height="62" rx="5" class="sim-mm-ecran" />
        <text x="190" y="82" text-anchor="end" class="sim-mm-chiffres" data-role="ecran">OFF</text>
        <text x="52" y="52" class="sim-mm-unite" data-role="unite"></text>
        <g transform="translate(125,170)">
          <circle r="44" class="sim-mm-bouton" />
          <line x1="0" y1="0" x2="0" y2="-38" class="sim-mm-aiguille" data-role="aiguille" />
        </g>
        <text x="65" y="128" class="sim-mm-pos">OFF</text>
        <text x="152" y="128" class="sim-mm-pos">V⎓</text>
        <text x="185" y="215" class="sim-mm-pos">🔊</text>
        <text x="48" y="215" class="sim-mm-pos">A⎓</text>
        <circle cx="75" cy="255" r="10" fill="#222" />
        <circle cx="175" cy="255" r="10" fill="#c0392b" />
        <text x="75" y="240" text-anchor="middle" class="sim-mm-pos petit">COM</text>
        <text x="175" y="240" text-anchor="middle" class="sim-mm-pos petit">VΩmA</text>
        <path data-role="cordon-noir" class="sim-cordon noir" />
        <path data-role="cordon-rouge" class="sim-cordon rouge" />
        <g data-role="objet"></g>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <div class="sim-choix" aria-label="Position du sélecteur">
        <span class="sim-legende">Sélecteur :</span>
        <button type="button" data-mode="off">OFF</button>
        <button type="button" data-mode="v">V⎓ tension</button>
        <button type="button" data-mode="cont">🔊 continuité</button>
        <button type="button" data-mode="a">A⎓ courant</button>
      </div>
      <div class="sim-choix" aria-label="Objet touché par les pointes">
        <span class="sim-legende">Les pointes touchent :</span>
        ${OBJETS_MESURE.map((o) => `<button type="button" data-objet="${o.id}">${o.nom}</button>`).join("")}
      </div>
      <label><input type="checkbox" data-role="inverse"> Inverser les pointes</label>`;
    hote.replaceWith(c);

    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const ecran = svg.querySelector('[data-role="ecran"]');
    const unite = svg.querySelector('[data-role="unite"]');
    const etat = { mode: "off", objet: "aa-neuve", inverse: false };
    const ANGLES = { off: -45, v: 45, cont: 120, a: -120 };

    function dessinerObjet(o) {
      const g = svg.querySelector('[data-role="objet"]');
      let haut, bas;
      if (o.type === "pile") {
        const label = o.id === "9v" ? "9 V" : o.id === "plate" ? "4,5 V" : "AA";
        g.innerHTML = `
          <rect x="350" y="90" width="60" height="130" rx="6" class="sim-pile ${o.id === "aa-usee" ? "usee" : ""}" />
          <text x="380" y="114" text-anchor="middle" class="sim-signe">+</text>
          <text x="380" y="210" text-anchor="middle" class="sim-signe">−</text>
          <text x="380" y="160" text-anchor="middle" class="sim-pile-label">${label}</text>`;
        haut = [380, 90]; bas = [380, 220];
      } else {
        g.innerHTML = `
          <path d="M380 80 C 440 120, 320 180, 380 230" class="sim-fil" />
          ${o.ok ? "" : '<line x1="368" y1="150" x2="392" y2="160" stroke="#fff" stroke-width="8" />'}
          <circle cx="380" cy="80" r="7" class="sim-borne" />
          <circle cx="380" cy="230" r="7" class="sim-borne" />`;
        haut = [380, 80]; bas = [380, 230];
      }
      const [rouge, noir] = etat.inverse ? [bas, haut] : [haut, bas];
      svg.querySelector('[data-role="cordon-rouge"]').setAttribute(
        "d", `M175 255 C 240 300, 280 ${rouge[1] - 40}, ${rouge[0] - 6} ${rouge[1]}`
      );
      svg.querySelector('[data-role="cordon-noir"]').setAttribute(
        "d", `M75 255 C 110 330, 300 ${noir[1] + 70}, ${noir[0] + 6} ${noir[1]}`
      );
    }

    function maj(sonore) {
      majEcran(sonore);
      const o = OBJETS_MESURE.find((x) => x.id === etat.objet);
      signaler(c, { sim: "multimetre", mode: etat.mode, objet: etat.objet, type: o.type, inverse: etat.inverse, ecran: ecran.textContent });
    }

    function majEcran(sonore) {
      const o = OBJETS_MESURE.find((x) => x.id === etat.objet);
      cmd.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("actif", b.dataset.mode === etat.mode));
      cmd.querySelectorAll("[data-objet]").forEach((b) => b.classList.toggle("actif", b.dataset.objet === etat.objet));
      svg.querySelector('[data-role="aiguille"]').setAttribute("transform", `rotate(${ANGLES[etat.mode]})`);
      dessinerObjet(o);
      ecran.classList.remove("alerte");
      unite.textContent = "";

      if (etat.mode === "off") {
        ecran.textContent = "OFF";
        msg.textContent = "Le multimètre est éteint. Tourne le sélecteur sur V⎓ pour mesurer une tension.";
      } else if (etat.mode === "v") {
        unite.textContent = "V⎓";
        if (o.type === "pile") {
          const v = etat.inverse ? -o.u : o.u;
          ecran.textContent = (v < 0 ? "-" : "") + Math.abs(v).toFixed(2);
          if (etat.inverse) {
            msg.textContent = "Un signe moins apparaît : les pointes sont inversées (rouge sur le −). La mesure reste juste, et ça n'abîme rien.";
          } else if (o.id === "aa-usee") {
            msg.textContent = "1,21 V : cette pile est fatiguée. Elle pousse moins fort qu'une neuve.";
          } else if (o.id === "aa-neuve") {
            msg.textContent = "1,60 V : une pile neuve affiche souvent un peu plus que les 1,5 V écrits dessus.";
          } else {
            msg.textContent = `${fmt(o.u, 2)} V : un peu plus que la valeur écrite, cette pile est en forme.`;
          }
        } else {
          ecran.textContent = "0.00";
          msg.textContent = "Un fil seul ne produit pas de tension : il n'y a pas de pile pour pousser. Pour tester un fil, utilise la continuité.";
        }
      } else if (etat.mode === "cont") {
        if (o.type === "fil") {
          ecran.textContent = o.ok ? "0.3" : "1";
          unite.textContent = "Ω";
          if (o.ok) {
            msg.textContent = "Bip ! Le courant peut passer d'un bout à l'autre : le fil est bon.";
            if (sonore) bip();
          } else {
            msg.textContent = "Pas de bip, et l'écran affiche « 1 » (ou OL) : le courant ne passe pas. Le fil est coupé à l'intérieur de sa gaine.";
          }
        } else {
          ecran.textContent = "- - -";
          msg.textContent = "La continuité se teste sur des fils ou des interrupteurs, piles retirées, jamais sur une pile. Pour une pile, on mesure sa tension en V⎓.";
        }
      } else if (etat.mode === "a") {
        if (o.type === "pile") {
          ecran.textContent = "STOP";
          ecran.classList.add("alerte");
          msg.innerHTML = "<strong>Danger !</strong> En position A, le multimètre se comporte comme un simple fil. Le poser sur une pile, c'est faire un <strong>court-circuit</strong> : dans la vraie vie, son fusible grillerait. Le simulateur a coupé. Pour mesurer un courant, on insère le multimètre <em>dans</em> la boucle, en série.";
        } else {
          ecran.textContent = "0.00";
          unite.textContent = "A";
          msg.textContent = "Aucun courant : ce fil n'est relié à aucune pile. Le courant se mesure dans un circuit fermé, multimètre en série.";
        }
      }
    }

    cmd.querySelectorAll("[data-mode]").forEach((b) =>
      b.addEventListener("click", () => { etat.mode = b.dataset.mode; maj(true); })
    );
    cmd.querySelectorAll("[data-objet]").forEach((b) =>
      b.addEventListener("click", () => { etat.objet = b.dataset.objet; maj(true); })
    );
    cmd.querySelector('[data-role="inverse"]').addEventListener("change", (ev) => {
      etat.inverse = ev.target.checked;
      maj(false);
    });
    maj(false);
  }

  /* ---------- 4. Le testeur de conducteurs (fiche 1.4) ---------- */

  const MATIERES = [
    { id: "cuillere", nom: "Cuillère", emoji: "🥄", conduit: 1, matiere: "métal" },
    { id: "trombone", nom: "Trombone", emoji: "📎", conduit: 1, matiere: "acier" },
    { id: "piece", nom: "Pièce", emoji: "🪙", conduit: 1, matiere: "métal" },
    { id: "cle", nom: "Clé", emoji: "🔑", conduit: 1, matiere: "métal" },
    { id: "gomme", nom: "Gomme", emoji: "🧽", conduit: 0, matiere: "caoutchouc" },
    { id: "regle", nom: "Règle en plastique", emoji: "📏", conduit: 0, matiere: "plastique" },
    { id: "bois", nom: "Bout de bois", emoji: "🪵", conduit: 0, matiere: "bois" },
    { id: "papier", nom: "Papier", emoji: "📄", conduit: 0, matiere: "papier" },
    { id: "verre", nom: "Verre", emoji: "🥛", conduit: 0, matiere: "verre" },
    { id: "crayon", nom: "Mine de crayon", emoji: "✏️", conduit: 0.08, matiere: "graphite" },
  ];

  function simTesteur(hote) {
    const c = cadre(
      "Le testeur de conducteurs",
      "Choisis un objet : il se place entre les deux pinces. L'ampoule s'allume-t-elle ?"
    );
    const scene = c.querySelector(".sim-scene");
    scene.innerHTML = `
      <svg viewBox="0 0 520 250" role="img" aria-label="Une pile et une ampoule, avec deux pinces libres qui tiennent un objet">
        ${PILE(30, 70, "4,5 V")}
        <path class="sim-fil" d="M100 90 H330 V57" />
        <path class="sim-fil" d="M330 147 V215 H310" />
        <path class="sim-fil" d="M100 160 H140 V215 H170" />
        <path class="sim-flux" d="M100 90 H330 V57" />
        <path class="sim-flux" d="M330 147 V215 H310" />
        <path class="sim-flux" d="M100 160 H140 V215 H170" />
        <circle cx="178" cy="215" r="7" class="sim-borne" />
        <circle cx="302" cy="215" r="7" class="sim-borne" />
        <text x="178" y="245" text-anchor="middle" class="sim-etiquette">pince A</text>
        <text x="302" y="245" text-anchor="middle" class="sim-etiquette">pince B</text>
        <text x="240" y="226" text-anchor="middle" class="sim-objet" data-role="objet">?</text>
        ${AMPOULE(330, 85)}
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <div class="sim-choix sim-objets">
        ${MATIERES.map((m) => `<button type="button" data-id="${m.id}"><span aria-hidden="true">${m.emoji}</span> ${m.nom}</button>`).join("")}
      </div>
      <div class="sim-tableau">
        <div><strong>💡 L'ampoule s'allume</strong><ul data-role="oui"></ul></div>
        <div><strong>⚫ Elle reste éteinte</strong><ul data-role="non"></ul></div>
      </div>`;
    hote.replaceWith(c);

    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const testes = new Set();

    function tester(m) {
      svg.querySelector('[data-role="objet"]').textContent = m.emoji;
      cmd.querySelectorAll("[data-id]").forEach((b) => b.classList.toggle("actif", b.dataset.id === m.id));
      eclairer(svg, m.conduit);
      animerCourant(svg, m.conduit >= 1 ? 1 : m.conduit > 0 ? 0.15 : 0, false);
      if (m.conduit >= 1) {
        msg.textContent = `${m.nom} : l'ampoule s'allume ! Le ${m.matiere} est un conducteur, il ferme la boucle comme un morceau de fil.`;
      } else if (m.conduit > 0) {
        msg.textContent = "Mine de crayon : l'ampoule rougeoie à peine (souvent, on ne voit rien). Le graphite conduit, mais mal : il freine beaucoup le courant. C'est une résistance, on en reparle au module 2 !";
      } else {
        msg.textContent = `${m.nom} : rien ne se passe. Le ${m.matiere} est un isolant, la boucle reste ouverte.`;
      }
      if (!testes.has(m.id)) {
        testes.add(m.id);
        const li = document.createElement("li");
        li.textContent = `${m.emoji} ${m.nom}${m.conduit > 0 && m.conduit < 1 ? " (à peine)" : ""}`;
        cmd.querySelector(m.conduit > 0 ? '[data-role="oui"]' : '[data-role="non"]').appendChild(li);
      }
      signaler(c, { sim: "testeur", objet: m.id, conduit: m.conduit, testes: Array.from(testes) });
    }

    cmd.querySelectorAll("[data-id]").forEach((b) =>
      b.addEventListener("click", () => tester(MATIERES.find((m) => m.id === b.dataset.id)))
    );
    eclairer(svg, 0);
    animerCourant(svg, 0, false);
    msg.textContent = "Les pinces A et B ne se touchent pas : le circuit est ouvert.";
  }

  /* =====================================================================
   *  Outils pour les modules 2 et 3 : résistances, LED, calculs
   * ===================================================================== */

  const COULEURS_CODE = [
    { nom: "noir", hex: "#1b1b1b" },
    { nom: "marron", hex: "#7b4a1e" },
    { nom: "rouge", hex: "#d62828" },
    { nom: "orange", hex: "#f77f00" },
    { nom: "jaune", hex: "#ffd60a" },
    { nom: "vert", hex: "#2a9d3f" },
    { nom: "bleu", hex: "#1d64c8" },
    { nom: "violet", hex: "#8e44ad" },
    { nom: "gris", hex: "#8d99ae" },
    { nom: "blanc", hex: "#f8f8f8" },
  ];
  const OR = "#c9a227";

  /* Écrit une résistance en Ω, kΩ ou MΩ, à la française */
  function ohms(r) {
    if (r >= 1e6) return `${fmtCourt(r / 1e6)} MΩ`;
    if (r >= 1e3) return `${fmtCourt(r / 1e3)} kΩ`;
    return `${fmtCourt(r)} Ω`;
  }
  function fmtCourt(x) {
    let s = Math.abs(x) >= 100 ? x.toFixed(0) : Math.abs(x) >= 10 ? x.toFixed(1) : x.toFixed(2);
    if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
    return s.replace(".", ",");
  }
  function mA(i) {
    const v = i * 1000;
    return `${v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2)} mA`.replace(".", ",");
  }

  /* Valeurs normalisées E12 */
  const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
  function e12AuDessus(r) {
    if (r <= 0) return 0;
    let dec = Math.pow(10, Math.floor(Math.log10(r)));
    for (let k = 0; k < 3; k++) {
      for (const v of E12) {
        const c = Math.round(v * dec * 1000) / 1000;
        if (c >= r - 1e-9) return c;
      }
      dec *= 10;
    }
    return r;
  }

  /* Dessin d'une résistance horizontale avec ses anneaux */
  function dessinResistance(x, y, anneaux, attrs) {
    const a = anneaux || ["#d62828", "#d62828", "#7b4a1e", OR];
    return `
      <g transform="translate(${x},${y})" ${attrs || ""}>
        <line x1="-45" y1="0" x2="-28" y2="0" class="sim-patte" />
        <line x1="28" y1="0" x2="45" y2="0" class="sim-patte" />
        <rect x="-30" y="-11" width="60" height="22" rx="9" class="sim-res-corps" />
        <rect x="-19" y="-11" width="6" height="22" fill="${a[0]}" data-anneau="0" />
        <rect x="-9" y="-11" width="6" height="22" fill="${a[1]}" data-anneau="1" />
        <rect x="1" y="-11" width="6" height="22" fill="${a[2]}" data-anneau="2" />
        <rect x="15" y="-11" width="6" height="22" fill="${a[3]}" data-anneau="3" />
      </g>`;
  }

  /* Anneaux d'une valeur E12 à 2 chiffres significatifs */
  function anneauxDe(r) {
    let exp = Math.floor(Math.log10(r)) - 1;
    let deux = Math.round(r / Math.pow(10, exp));
    if (deux >= 100) { deux = Math.round(deux / 10); exp += 1; }
    const d1 = Math.floor(deux / 10), d2 = deux % 10;
    const mult = exp >= 0 ? COULEURS_CODE[exp].hex : exp === -1 ? OR : "#c0c0c0";
    return [COULEURS_CODE[d1].hex, COULEURS_CODE[d2].hex, mult, OR];
  }

  /* LED : dessin, couleurs et modèle électrique simplifié */
  const LEDS = {
    rouge: { nom: "rouge", hex: "#ff2a2a", seuil: 1.8 },
    jaune: { nom: "jaune", hex: "#ffd000", seuil: 1.9 },
    verte: { nom: "verte", hex: "#22dd55", seuil: 2.9 },
    bleue: { nom: "bleue", hex: "#3388ff", seuil: 2.9 },
    blanche: { nom: "blanche", hex: "#f4f8ff", seuil: 2.9 },
  };
  const LED_RS = 10;        // petite résistance interne (Ω) du modèle
  const LED_NOMINAL = 0.02; // 20 mA : courant normal d'une LED de 5 mm
  const LED_MAX = 0.03;     // au-delà, elle ne tient pas longtemps

  function courantLed(u, r, led) {
    const i = (u - led.seuil) / (r + LED_RS);
    return i > 0 ? i : 0;
  }

  function dessinLed(x, y, couleur, attrs) {
    return `
      <g class="sim-led" transform="translate(${x},${y})" ${attrs || ""}>
        <circle class="sim-led-halo" r="34" fill="${couleur}" />
        <line x1="-7" y1="22" x2="-7" y2="52" class="sim-patte" />
        <line x1="7" y1="22" x2="7" y2="44" class="sim-patte" />
        <path class="sim-led-dome" d="M-15 22 V-2 a15 15 0 0 1 30 0 V22 Z" fill="${couleur}" />
        <rect x="-18" y="18" width="36" height="6" rx="2" class="sim-led-bord" fill="${couleur}" />
      </g>`;
  }

  function eclairerLed(g, eclat) {
    const e = Math.max(0, Math.min(1, eclat));
    g.querySelector(".sim-led-halo").style.opacity = (0.8 * e).toFixed(2);
    g.querySelector(".sim-led-dome").style.opacity = (0.35 + 0.65 * e).toFixed(2);
    g.querySelector(".sim-led-dome").style.filter = e > 0.05 ? `brightness(${1 + e * 0.6})` : "saturate(.5)";
  }

  function boutonsChoix(liste, attr, legende) {
    return `<div class="sim-choix">${legende ? `<span class="sim-legende">${legende}</span>` : ""}${liste
      .map((o) => `<button type="button" data-${attr}="${o.v}">${o.t}</button>`).join("")}</div>`;
  }
  function activer(cmd, attr, valeur) {
    cmd.querySelectorAll(`[data-${attr}]`).forEach((b) => {
      const ok = b.dataset[attr] === String(valeur);
      b.classList.toggle("actif", ok);
      b.setAttribute("aria-pressed", ok);
    });
  }

  /* ---------- 2.1 Le code couleur ---------- */

  function simCodeCouleur(hote) {
    const c = cadre(
      "Le code couleur des résistances",
      "Choisis la couleur de chaque anneau et lis la valeur. Puis relève le défi !"
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 150" role="img" aria-label="Une résistance agrandie avec quatre anneaux de couleur">
        <g transform="translate(260,60) scale(3)">${dessinResistance(0, 0, null, 'data-role="res"')}</g>
        <text x="260" y="135" text-anchor="middle" class="sim-grand" data-role="valeur"></text>
      </svg>`;
    const options = (debut, fin) => COULEURS_CODE.slice(debut, fin)
      .map((k, i) => `<option value="${i + debut}">${k.nom}</option>`).join("");
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <label>1<sup>er</sup> anneau <select data-a="0">${options(1, 10)}</select></label>
      <label>2<sup>e</sup> anneau <select data-a="1">${options(0, 10)}</select></label>
      <label>Multiplicateur <select data-a="2">
        ${COULEURS_CODE.slice(0, 7).map((k, i) => `<option value="${i}">${k.nom} (×${Math.pow(10, i).toLocaleString("fr-FR")})</option>`).join("")}
      </select></label>
      <span>4<sup>e</sup> anneau : or (± 5 %)</span>
      <button type="button" data-role="defi">🎯 Nouveau défi</button>`;
    hote.replaceWith(c);

    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const sel = [...cmd.querySelectorAll("select")];
    sel[0].value = "2"; sel[1].value = "2"; sel[2].value = "1";
    let cible = null;

    function valeur() {
      return (parseInt(sel[0].value) * 10 + parseInt(sel[1].value)) * Math.pow(10, parseInt(sel[2].value));
    }
    function maj() {
      sel.forEach((s, i) => svg.querySelector(`[data-anneau="${i}"]`).setAttribute("fill", COULEURS_CODE[s.value].hex));
      const r = valeur();
      svg.querySelector('[data-role="valeur"]').textContent = ohms(r);
      const lecture = `${COULEURS_CODE[sel[0].value].nom} (${sel[0].value}), ${COULEURS_CODE[sel[1].value].nom} (${sel[1].value}), puis ${COULEURS_CODE[sel[2].value].nom} : on ajoute ${sel[2].value} zéro${sel[2].value > 1 ? "s" : ""}. Ça fait ${ohms(r)}.`;
      if (cible === null) {
        msg.textContent = lecture;
      } else if (Math.abs(r - cible) < 1e-6) {
        msg.textContent = `🎉 Bravo ! ${ohms(cible)}, c'est bien ${COULEURS_CODE[sel[0].value].nom}, ${COULEURS_CODE[sel[1].value].nom}, ${COULEURS_CODE[sel[2].value].nom}.`;
        cible = null;
      } else {
        msg.textContent = `Défi : trouve les couleurs de ${ohms(cible)}. Pour l'instant, tu as ${ohms(r)}.`;
      }
    }
    sel.forEach((s) => s.addEventListener("change", maj));
    cmd.querySelector('[data-role="defi"]').addEventListener("click", () => {
      const choix = [10, 47, 100, 220, 330, 470, 680, 1000, 2200, 4700, 10000, 47000, 100000];
      cible = choix[Math.floor(Math.random() * choix.length)];
      maj();
    });
    maj();
  }

  /* ---------- 2.2 La loi d'Ohm ---------- */

  const VALEURS_R = [100, 220, 470, 1000, 2200, 4700, 10000];

  function simOhm(hote) {
    const c = cadre(
      "La loi d'Ohm",
      "Change la tension de la pile et la résistance. Regarde le courant : I = U ÷ R."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 560 260" role="img" aria-label="Une pile, une résistance et un ampèremètre en boucle, et un tuyau plus ou moins étroit">
        ${PILE(30, 70, "")}
        <path class="sim-fil" d="M100 90 H190" />
        <path class="sim-fil" d="M280 90 H330 V170 H100" />
        <path class="sim-flux" d="M100 90 H190" />
        <path class="sim-flux" d="M280 90 H330 V170 H100" />
        ${dessinResistance(235, 90, null, 'data-role="res"')}
        <text x="235" y="130" text-anchor="middle" class="sim-etiquette" data-role="r"></text>
        <g transform="translate(330,130)">
          <circle r="26" fill="#fff" stroke="#333" stroke-width="2" />
          <text y="6" text-anchor="middle" class="sim-signe">A</text>
        </g>
        <text x="65" y="128" text-anchor="middle" class="sim-pile-label" data-role="u"></text>
        <!-- le tuyau -->
        <text x="470" y="40" text-anchor="middle" class="sim-titre">Le tuyau</text>
        <rect x="390" y="110" width="160" height="40" fill="#cfe8ff" />
        <rect x="440" y="110" width="60" height="40" fill="#3498db" data-role="etroit" />
        <rect x="390" y="110" width="160" height="40" fill="none" stroke="#333" stroke-width="2" />
        <text x="470" y="180" text-anchor="middle" class="sim-etiquette">plus la résistance est grande,</text>
        <text x="470" y="197" text-anchor="middle" class="sim-etiquette">plus le passage est étroit</text>
        <text x="280" y="240" text-anchor="middle" class="sim-grand" data-role="calcul"></text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <label class="sim-curseur">Tension U : <strong data-role="uval"></strong>
        <input type="range" min="0" max="9" step="0.5" value="4.5" data-role="ucur"></label>
      ${boutonsChoix(VALEURS_R.map((r) => ({ v: r, t: ohms(r) })), "r", "Résistance R :")}`;
    hote.replaceWith(c);

    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const etat = { u: 4.5, r: 220 };
    c.etat = etat;

    function maj() {
      activer(cmd, "r", etat.r);
      const i = etat.u / etat.r;
      cmd.querySelector('[data-role="uval"]').textContent = `${fmt(etat.u, 1)} V`;
      svg.querySelector('[data-role="u"]').textContent = `${fmt(etat.u, 1)} V`;
      svg.querySelector('[data-role="r"]').textContent = ohms(etat.r);
      anneauxDe(etat.r).forEach((h, k) => svg.querySelector(`[data-anneau="${k}"]`).setAttribute("fill", h));
      const ouverture = 34 - 30 * (Math.log10(etat.r) - 2) / 2;
      const et = svg.querySelector('[data-role="etroit"]');
      et.setAttribute("y", 130 - ouverture / 2);
      et.setAttribute("height", ouverture);
      svg.querySelector('[data-role="calcul"]').textContent =
        `I = ${fmt(etat.u, 1)} V ÷ ${etat.r} Ω = ${mA(i)}`;
      animerCourant(svg, Math.min(2, i / 0.01), false);
      if (etat.u === 0) msg.textContent = "Sans tension, rien ne pousse : le courant est nul, quelle que soit la résistance.";
      else msg.textContent = `Avec ${fmt(etat.u, 1)} V et ${ohms(etat.r)}, le courant vaut ${mA(i)}. Double la tension : le courant double. Double la résistance : il est divisé par deux.`;
    }
    cmd.querySelector('[data-role="ucur"]').addEventListener("input", (ev) => { etat.u = parseFloat(ev.target.value); maj(); });
    cmd.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => { etat.r = parseFloat(b.dataset.r); maj(); }));
    maj();
  }

  /* ---------- 2.3 La LED et sa résistance ---------- */

  function simLedResistance(hote) {
    const c = cadre(
      "Une LED a besoin d'une résistance",
      "Choisis la pile et la résistance. Essaie même « sans résistance » : ici, on peut, rien ne grille."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 250" role="img" aria-label="Une pile, une résistance et une LED rouge en boucle">
        ${PILE(30, 60, "")}
        <path class="sim-fil" d="M100 80 H175" />
        <path class="sim-fil" d="M265 80 H320 V170 H343 V152" />
        <path class="sim-fil" d="M357 144 V200 H100 V150" />
        <path class="sim-flux" d="M100 80 H175" />
        <path class="sim-flux" d="M265 80 H320 V170 H343 V152" />
        <path class="sim-flux" d="M357 144 V200 H100 V150" />
        <g data-role="res">${dessinResistance(220, 80)}</g>
        <path class="sim-fil" d="M175 80 H265" data-role="strap" />
        <text x="220" y="118" text-anchor="middle" class="sim-etiquette" data-role="rtxt"></text>
        <g data-role="led">${dessinLed(350, 100, LEDS.rouge.hex)}</g>
        <text x="65" y="118" text-anchor="middle" class="sim-pile-label" data-role="u"></text>
        <text x="440" y="90" text-anchor="middle" class="sim-grand" data-role="i"></text>
        <text x="440" y="112" text-anchor="middle" class="sim-etiquette">courant dans la LED</text>
        <rect x="390" y="130" width="100" height="14" rx="7" fill="#eee" stroke="#999" />
        <rect x="390" y="130" width="0" height="14" rx="7" data-role="jauge" />
        <line x1="${390 + 100 * 20 / 40}" y1="126" x2="${390 + 100 * 20 / 40}" y2="148" stroke="#333" stroke-width="2" />
        <text x="${390 + 100 * 20 / 40}" y="162" text-anchor="middle" class="sim-etiquette">20 mA</text>
        <text x="260" y="238" text-anchor="middle" class="sim-etiquette" data-role="calcul"></text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: 3, t: "3 V" }, { v: 4.5, t: "4,5 V" }, { v: 9, t: "9 V" }], "u", "Pile :")}
      ${boutonsChoix([{ v: 0, t: "sans résistance" }, { v: 47, t: "47 Ω" }, { v: 100, t: "100 Ω" }, { v: 220, t: "220 Ω" }, { v: 470, t: "470 Ω" }, { v: 1000, t: "1 kΩ" }, { v: 10000, t: "10 kΩ" }], "r", "Résistance :")}`;
    hote.replaceWith(c);

    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const led = svg.querySelector(".sim-led");
    const etat = { u: 4.5, r: 220 };
    c.etat = etat;

    function maj() {
      activer(cmd, "u", etat.u);
      activer(cmd, "r", etat.r);
      svg.querySelector('[data-role="u"]').textContent = `${fmt(etat.u, 1)} V`;
      svg.querySelector('[data-role="res"]').style.display = etat.r ? "" : "none";
      svg.querySelector('[data-role="strap"]').style.display = etat.r ? "none" : "";
      svg.querySelector('[data-role="rtxt"]').textContent = etat.r ? ohms(etat.r) : "un simple fil !";
      if (etat.r) anneauxDe(etat.r).forEach((h, k) => svg.querySelector(`[data-anneau="${k}"]`).setAttribute("fill", h));
      const i = courantLed(etat.u, etat.r, LEDS.rouge);
      const jauge = svg.querySelector('[data-role="jauge"]');
      jauge.setAttribute("width", Math.min(100, (100 * i) / 0.04));
      jauge.setAttribute("fill", i > LED_MAX ? "#c0392b" : i > LED_NOMINAL ? "#f39c12" : "#2ecc71");
      svg.querySelector('[data-role="i"]').textContent = i > 0.2 ? "> 200 mA" : mA(i);
      svg.querySelector('[data-role="calcul"]').textContent = etat.r
        ? `I = (${fmt(etat.u, 1)} V − 1,8 V) ÷ ${etat.r} Ω ≈ ${mA((etat.u - 1.8) / etat.r)}`
        : "Sans résistance, seule la LED freine le courant… et elle ne freine presque rien.";
      if (i > LED_MAX) {
        eclairerLed(led, 0);
        animerCourant(svg, 0, false);
        msg.innerHTML = `<strong>Stop, le simulateur coupe !</strong> Le courant monterait à ${i > 0.2 ? "plus de 200 mA" : mA(i)}, alors qu'une LED supporte environ 20 mA. En vrai, elle chaufferait et grillerait en un instant (et la pile chaufferait aussi). C'est exactement pour ça qu'on ne branche <strong>jamais</strong> une LED sans résistance.`;
      } else if (i > LED_NOMINAL) {
        eclairerLed(led, 1);
        animerCourant(svg, 1.5, false);
        msg.textContent = `${mA(i)} : c'est un peu plus que les 20 mA conseillés. La LED brille fort, mais elle s'use vite et chauffe. Prends une résistance un peu plus grande.`;
      } else if (i > 0.0005) {
        eclairerLed(led, Math.pow(i / LED_NOMINAL, 0.6));
        animerCourant(svg, Math.max(0.2, i / LED_NOMINAL), false);
        msg.textContent = `${mA(i)} : la LED est protégée. ${i < 0.003 ? "Elle brille faiblement, mais elle brille !" : "Elle brille bien, sans danger."}`;
      } else {
        eclairerLed(led, 0);
        animerCourant(svg, 0, false);
        msg.textContent = "Presque aucun courant : la résistance est trop grande, ou la pile ne pousse pas assez pour la LED.";
      }
    }
    cmd.querySelectorAll("[data-u]").forEach((b) => b.addEventListener("click", () => { etat.u = parseFloat(b.dataset.u); maj(); }));
    cmd.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => { etat.r = parseFloat(b.dataset.r); maj(); }));
    maj();
  }

  /* ---------- 2.4 Série et parallèle ---------- */

  function simSerieParallele(hote) {
    const c = cadre(
      "Série ou parallèle ?",
      "Choisis deux résistances et leur branchement. L'ohmmètre affiche la résistance totale."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 220" role="img" aria-label="Deux résistances reliées à un ohmmètre, en série ou en parallèle">
        <g data-role="serie">
          <path class="sim-fil retour" d="M60 110 H115" />
          <path class="sim-fil retour" d="M205 110 H255" />
          <path class="sim-fil retour" d="M345 110 H400" />
          <g data-role="r1s">${dessinResistance(160, 110)}</g>
          <g data-role="r2s">${dessinResistance(300, 110)}</g>
        </g>
        <g data-role="parallele">
          <path class="sim-fil retour" d="M60 110 H130 M130 70 V150 M130 70 H185 M130 150 H185 M275 70 H330 M275 150 H330 M330 70 V150 M330 110 H400" />
          <g data-role="r1p">${dessinResistance(230, 70)}</g>
          <g data-role="r2p">${dessinResistance(230, 150)}</g>
        </g>
        <circle cx="60" cy="110" r="7" class="sim-borne" />
        <circle cx="400" cy="110" r="7" class="sim-borne" />
        <rect x="420" y="70" width="90" height="80" rx="10" class="sim-mm-corps" />
        <rect x="428" y="82" width="74" height="34" rx="3" class="sim-mm-ecran" />
        <text x="498" y="107" text-anchor="end" class="sim-mm-petit" data-role="ecran"></text>
        <text x="465" y="138" text-anchor="middle" class="sim-mm-pos">Ω</text>
        <text x="260" y="205" text-anchor="middle" class="sim-grand" data-role="calcul"></text>
      </svg>`;
    const choixR = [100, 220, 470, 1000].map((r) => ({ v: r, t: ohms(r) }));
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: "serie", t: "En série" }, { v: "parallele", t: "En parallèle" }], "mode", "Branchement :")}
      ${boutonsChoix(choixR, "r1", "R1 :")}
      ${boutonsChoix(choixR, "r2", "R2 :")}`;
    hote.replaceWith(c);

    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const etat = { mode: "serie", r1: 220, r2: 220 };
    c.etat = etat;

    function peindre(groupe, r) {
      anneauxDe(r).forEach((h, k) => groupe.querySelector(`[data-anneau="${k}"]`).setAttribute("fill", h));
    }
    function maj() {
      activer(cmd, "mode", etat.mode);
      activer(cmd, "r1", etat.r1);
      activer(cmd, "r2", etat.r2);
      svg.querySelector('[data-role="serie"]').style.display = etat.mode === "serie" ? "" : "none";
      svg.querySelector('[data-role="parallele"]').style.display = etat.mode === "serie" ? "none" : "";
      peindre(svg.querySelector('[data-role="r1s"]'), etat.r1);
      peindre(svg.querySelector('[data-role="r2s"]'), etat.r2);
      peindre(svg.querySelector('[data-role="r1p"]'), etat.r1);
      peindre(svg.querySelector('[data-role="r2p"]'), etat.r2);
      let rt, calcul;
      if (etat.mode === "serie") {
        rt = etat.r1 + etat.r2;
        calcul = `R = ${etat.r1} + ${etat.r2} = ${ohms(rt)}`;
        msg.textContent = "En série, le courant doit traverser les deux résistances l'une après l'autre : les freins s'additionnent. La résistance totale est plus grande que chacune.";
      } else {
        rt = (etat.r1 * etat.r2) / (etat.r1 + etat.r2);
        calcul = `R = (${etat.r1} × ${etat.r2}) ÷ (${etat.r1} + ${etat.r2}) ≈ ${ohms(rt)}`;
        msg.textContent = "En parallèle, le courant a deux chemins au choix : c'est plus facile de passer. La résistance totale est plus petite que la plus petite des deux.";
      }
      svg.querySelector('[data-role="ecran"]').textContent = rt >= 1000 ? `${(rt / 1000).toFixed(2)}k` : rt.toFixed(1);
      svg.querySelector('[data-role="calcul"]').textContent = calcul;
    }
    cmd.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { etat.mode = b.dataset.mode; maj(); }));
    cmd.querySelectorAll("[data-r1]").forEach((b) => b.addEventListener("click", () => { etat.r1 = parseFloat(b.dataset.r1); maj(); }));
    cmd.querySelectorAll("[data-r2]").forEach((b) => b.addEventListener("click", () => { etat.r2 = parseFloat(b.dataset.r2); maj(); }));
    maj();
  }

  /* ---------- 2.5 Le potentiomètre ---------- */

  function simPotentiometre(hote) {
    const c = cadre(
      "Le potentiomètre",
      "Tourne le bouton. En mode « variateur », il règle la LED. En mode « diviseur », il partage la tension de la pile."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 250" role="img" aria-label="Un potentiomètre relié à une pile, et une LED ou un voltmètre">
        ${PILE(30, 60, "4,5 V")}
        <g transform="translate(220,95)">
          <circle r="46" fill="#2c3e50" stroke="#333" stroke-width="2" />
          <circle r="30" fill="#566573" />
          <line x1="0" y1="0" x2="0" y2="-28" stroke="#fff" stroke-width="6" stroke-linecap="round" data-role="bouton" />
          <path d="M-36 36 A50 50 0 1 1 36 36" fill="none" stroke="#f39c12" stroke-width="3" stroke-dasharray="2 5" />
        </g>
        <text x="244" y="160" text-anchor="end" class="sim-etiquette">potentiomètre 10 kΩ</text>
        <g data-role="var">
          <path class="sim-fil" d="M100 80 H130 V30 H220 V49" />
          <path class="sim-fil" d="M266 95 H300" />
          <g>${dessinResistance(345, 95)}</g>
          <path class="sim-fil" d="M390 95 H413 V113" />
          <path class="sim-fil retour" d="M427 157 V215 H100 V150" />
          <text x="345" y="130" text-anchor="middle" class="sim-etiquette">220 Ω de sécurité</text>
          <g data-role="led">${dessinLed(420, 105, LEDS.rouge.hex)}</g>
        </g>
        <g data-role="div">
          <path class="sim-fil" d="M100 80 H130 V30 H190 V54" />
          <path class="sim-fil retour" d="M250 136 V215 H100 V150" />
          <path class="sim-fil retour" d="M250 215 H440 V170" />
          <path class="sim-fil" d="M266 95 H440 V110" />
          <rect x="400" y="110" width="80" height="60" rx="8" class="sim-mm-corps" />
          <rect x="408" y="118" width="64" height="28" rx="3" class="sim-mm-ecran" />
          <text x="466" y="139" text-anchor="end" class="sim-mm-petit" data-role="vout"></text>
          <text x="440" y="162" text-anchor="middle" class="sim-mm-pos petit">V⎓</text>
        </g>
        <text x="260" y="240" text-anchor="middle" class="sim-etiquette" data-role="calcul"></text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: "var", t: "Variateur de LED" }, { v: "div", t: "Pont diviseur" }], "mode", "Mode :")}
      <label class="sim-curseur">Position du bouton : <strong data-role="pval"></strong>
        <input type="range" min="0" max="100" step="1" value="50" data-role="pos"></label>`;
    hote.replaceWith(c);

    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const led = svg.querySelector(".sim-led");
    const etat = { mode: "var", pos: 50 };
    c.etat = etat;

    function maj() {
      activer(cmd, "mode", etat.mode);
      svg.querySelector('[data-role="var"]').style.display = etat.mode === "var" ? "" : "none";
      svg.querySelector('[data-role="div"]').style.display = etat.mode === "div" ? "" : "none";
      svg.querySelector('[data-role="bouton"]').setAttribute("transform", `rotate(${-135 + 2.7 * etat.pos})`);
      cmd.querySelector('[data-role="pval"]').textContent = `${etat.pos} %`;
      const p = etat.pos / 100;
      if (etat.mode === "var") {
        // tourner vers la droite = moins de résistance
        const rPot = 10000 * (1 - p);
        const i = courantLed(4.5, 220 + rPot, LEDS.rouge);
        eclairerLed(led, Math.pow(i / LED_NOMINAL, 0.6));
        svg.querySelector('[data-role="calcul"]').textContent =
          `Potentiomètre : ${ohms(rPot)} + 220 Ω → courant ${mA(i)}`;
        msg.textContent = p > 0.97
          ? "Bouton à fond : le potentiomètre ne freine plus rien, mais la résistance de 220 Ω protège toujours la LED. C'est pour ça qu'on la garde !"
          : "Plus tu tournes, moins le potentiomètre freine : le courant augmente et la LED brille plus.";
      } else {
        const v = 4.5 * p;
        svg.querySelector('[data-role="vout"]').textContent = v.toFixed(2);
        svg.querySelector('[data-role="calcul"]').textContent =
          `U sortie = 4,5 V × ${etat.pos} % = ${fmt(v, 2)} V`;
        msg.textContent = "Le curseur du potentiomètre partage la pile en deux morceaux. Le voltmètre lit la tension d'un des morceaux : de 0 V à 4,5 V selon la position.";
      }
    }
    cmd.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { etat.mode = b.dataset.mode; maj(); }));
    cmd.querySelector('[data-role="pos"]').addEventListener("input", (ev) => { etat.pos = parseInt(ev.target.value); maj(); });
    maj();
  }

  /* ---------- 3.1 La diode, un sens unique ---------- */

  function simDiode(hote) {
    const c = cadre(
      "La diode, un sens unique",
      "Retourne la diode et regarde l'ampoule."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 250" role="img" aria-label="Une pile, une diode et une ampoule en boucle">
        ${PILE(40, 80, "4,5 V")}
        <path class="sim-fil" d="M110 100 H170 V40 H200" />
        <path class="sim-fil" d="M300 40 H400 V72" />
        <path class="sim-fil retour" d="M400 160 V220 H140 V170 H110" />
        <path class="sim-flux" d="M110 100 H170 V40 H400 V72" />
        <path class="sim-flux" d="M400 160 V220 H140 V170 H110" />
        <g transform="translate(250,40)" data-role="diode">
          <line x1="-50" y1="0" x2="-28" y2="0" class="sim-patte" />
          <line x1="28" y1="0" x2="50" y2="0" class="sim-patte" />
          <rect x="-28" y="-10" width="56" height="20" rx="4" fill="#222" />
          <rect x="14" y="-10" width="7" height="20" fill="#ddd" />
        </g>
        <g transform="translate(250,100)" data-role="symbole">
          <path d="M-14 -12 L-14 12 L10 0 Z" fill="#222" />
          <line x1="12" y1="-13" x2="12" y2="13" stroke="#222" stroke-width="3" />
          <line x1="-34" y1="0" x2="34" y2="0" stroke="#222" stroke-width="2" />
        </g>
        <text x="250" y="135" text-anchor="middle" class="sim-etiquette">symbole (la barre = l'anneau)</text>
        ${AMPOULE(400, 100)}
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `<button type="button" data-role="flip">🔄 Retourner la diode</button>`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    let passant = true;
    function maj() {
      const rot = passant ? "" : "rotate(180)";
      svg.querySelector('[data-role="diode"]').setAttribute("transform", `translate(250,40) ${rot}`);
      svg.querySelector('[data-role="symbole"]').setAttribute("transform", `translate(250,100) ${rot}`);
      eclairer(svg, passant ? 0.75 : 0);
      animerCourant(svg, passant ? 1 : 0, false);
      msg.textContent = passant
        ? "Sens passant : la flèche du symbole pointe dans le sens du courant (du + vers le −). L'ampoule s'allume, un peu moins fort que sans diode."
        : "Sens bloquant : la diode est retournée, elle bloque le courant. Le circuit est fermé, et pourtant rien ne passe !";
    }
    cmd.querySelector('[data-role="flip"]').addEventListener("click", () => { passant = !passant; maj(); });
    maj();
  }

  /* ---------- 3.2 Chaque couleur a son seuil ---------- */

  function simSeuil(hote) {
    const c = cadre(
      "Chaque LED a sa tension de seuil",
      "Choisis une LED et une pile. La résistance de 150 Ω reste toujours là pour la protéger."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 230" role="img" aria-label="Une pile, une résistance de 150 ohms et une LED">
        ${PILE(30, 60, "")}
        <path class="sim-fil" d="M100 80 H175" />
        <path class="sim-fil" d="M265 80 H320 V170 H343 V152" />
        <path class="sim-fil retour" d="M357 144 V200 H100 V150" />
        <path class="sim-flux" d="M100 80 H175 M265 80 H320 V170 H343 V152" />
        <path class="sim-flux" d="M357 144 V200 H100 V150" />
        ${dessinResistance(220, 80, ["#7b4a1e", "#2a9d3f", "#7b4a1e", OR])}
        <text x="220" y="118" text-anchor="middle" class="sim-etiquette">150 Ω</text>
        <g data-role="ledg"></g>
        <text x="65" y="118" text-anchor="middle" class="sim-pile-label" data-role="u"></text>
        <text x="450" y="95" text-anchor="middle" class="sim-grand" data-role="i"></text>
        <text x="450" y="117" text-anchor="middle" class="sim-etiquette" data-role="seuil"></text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix(Object.entries(LEDS).map(([k, l]) => ({ v: k, t: `LED ${l.nom}` })), "led", "LED :")}
      ${boutonsChoix([{ v: 1.5, t: "1 pile AA · 1,5 V" }, { v: 3, t: "2 piles AA · 3 V" }, { v: 4.5, t: "pile plate · 4,5 V" }], "u", "Pile :")}`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const etat = { led: "rouge", u: 3 };
    c.etat = etat;
    function maj() {
      activer(cmd, "led", etat.led);
      activer(cmd, "u", etat.u);
      const l = LEDS[etat.led];
      svg.querySelector('[data-role="ledg"]').innerHTML = dessinLed(350, 100, l.hex);
      svg.querySelector('[data-role="u"]').textContent = `${fmt(etat.u, 1)} V`;
      const i = courantLed(etat.u, 150, l);
      eclairerLed(svg.querySelector(".sim-led"), Math.pow(i / LED_NOMINAL, 0.6));
      animerCourant(svg, i > 0.0003 ? Math.max(0.2, i / LED_NOMINAL) : 0, false);
      svg.querySelector('[data-role="i"]').textContent = mA(i);
      svg.querySelector('[data-role="seuil"]').textContent = `seuil ≈ ${fmt(l.seuil, 1)} V`;
      if (etat.u < l.seuil) {
        msg.textContent = `La pile (${fmt(etat.u, 1)} V) ne pousse pas assez fort pour passer le seuil de la LED ${l.nom} (environ ${fmt(l.seuil, 1)} V) : elle reste éteinte.`;
      } else if (i < 0.004) {
        msg.textContent = `On dépasse tout juste le seuil : la LED ${l.nom} s'allume, mais faiblement (${mA(i)}).`;
      } else {
        msg.textContent = `La pile dépasse largement le seuil : la LED ${l.nom} brille bien. La résistance « mange » les ${fmt(etat.u - l.seuil, 1)} V en trop.`;
      }
    }
    cmd.querySelectorAll("[data-led]").forEach((b) => b.addEventListener("click", () => { etat.led = b.dataset.led; maj(); }));
    cmd.querySelectorAll("[data-u]").forEach((b) => b.addEventListener("click", () => { etat.u = parseFloat(b.dataset.u); maj(); }));
    maj();
  }

  /* ---------- 3.3 Calculer la résistance d'une LED ---------- */

  function simCalculLed(hote) {
    const c = cadre(
      "Le calculateur de résistance",
      "Choisis l'alimentation, la LED et le courant voulu : le calcul se fait sous tes yeux."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 190" role="img" aria-label="Le calcul de la résistance, étape par étape">
        <text x="20" y="40" class="sim-calc" data-role="l1"></text>
        <text x="20" y="75" class="sim-calc" data-role="l2"></text>
        <text x="20" y="110" class="sim-calc" data-role="l3"></text>
        <text x="20" y="145" class="sim-calc fort" data-role="l4"></text>
        <text x="20" y="178" class="sim-etiquette" data-role="l5"></text>
        <g transform="translate(450,70) scale(1.6)" data-role="res">${dessinResistance(0, 0)}</g>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: 3.3, t: "Pico · 3,3 V" }, { v: 4.5, t: "Pile · 4,5 V" }, { v: 5, t: "Arduino · 5 V" }, { v: 9, t: "Pile · 9 V" }], "u", "Alimentation :")}
      ${boutonsChoix(Object.entries(LEDS).map(([k, l]) => ({ v: k, t: l.nom })), "led", "LED :")}
      ${boutonsChoix([{ v: 0.005, t: "5 mA" }, { v: 0.01, t: "10 mA" }, { v: 0.015, t: "15 mA" }, { v: 0.02, t: "20 mA" }], "i", "Courant voulu :")}`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const etat = { u: 5, led: "rouge", i: 0.01 };
    c.etat = etat;
    const t = (r, s) => { svg.querySelector(`[data-role="${r}"]`).textContent = s; };
    function maj() {
      activer(cmd, "u", etat.u);
      activer(cmd, "led", etat.led);
      activer(cmd, "i", etat.i);
      const l = LEDS[etat.led];
      const reste = etat.u - l.seuil;
      t("l1", `Tension en trop : ${fmt(etat.u, 1)} V − ${fmt(l.seuil, 1)} V = ${fmt(reste, 1)} V`);
      if (reste <= 0.2) {
        t("l2", "C'est trop peu : l'alimentation ne dépasse pas le seuil."); t("l3", ""); t("l4", ""); t("l5", "");
        svg.querySelector('[data-role="res"]').style.display = "none";
        msg.textContent = `Avec ${fmt(etat.u, 1)} V, une LED ${l.nom} (seuil ≈ ${fmt(l.seuil, 1)} V) ne s'allumera pas bien. Il faut une alimentation plus forte.`;
        return;
      }
      svg.querySelector('[data-role="res"]').style.display = "";
      const r = reste / etat.i;
      const rStd = e12AuDessus(r);
      const iReel = reste / rStd;
      t("l2", `R = ${fmt(reste, 1)} V ÷ ${fmtCourt(etat.i)} A = ${fmtCourt(r)} Ω`);
      t("l3", `Valeur normalisée juste au-dessus : ${ohms(rStd)}`);
      t("l4", `→ courant réel ≈ ${mA(iReel)}`);
      t("l5", "On arrondit toujours vers le haut : un peu moins de courant, c'est plus sûr.");
      anneauxDe(rStd).forEach((h, k) => svg.querySelector(`[data-anneau="${k}"]`).setAttribute("fill", h));
      msg.textContent = `Pour une LED ${l.nom} sur ${fmt(etat.u, 1)} V à ${mA(etat.i)}, prends une résistance de ${ohms(rStd)}.`;
    }
    cmd.querySelectorAll("[data-u]").forEach((b) => b.addEventListener("click", () => { etat.u = parseFloat(b.dataset.u); maj(); }));
    cmd.querySelectorAll("[data-led]").forEach((b) => b.addEventListener("click", () => { etat.led = b.dataset.led; maj(); }));
    cmd.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => { etat.i = parseFloat(b.dataset.i); maj(); }));
    maj();
  }

  /* ---------- 3.4 Le détrompeur de polarité ---------- */

  function simDetrompeur(hote) {
    const c = cadre(
      "Le détrompeur de polarité",
      "Branche la pile dans un sens, puis dans l'autre. Quelle LED s'allume ?"
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 260" role="img" aria-label="Une pile, une résistance et deux LED tête-bêche">
        <g data-role="pile"></g>
        <path class="sim-fil" d="M100 80 H160" />
        <path class="sim-fil" d="M250 80 H300 V40 H440 V88" />
        <path class="sim-fil" d="M350 40 V83" />
        <path class="sim-fil retour" d="M350 152 V200 H440 V157" />
        <path class="sim-fil retour" d="M395 200 V235 H100 V150" />
        ${dessinResistance(205, 80)}
        <text x="205" y="118" text-anchor="middle" class="sim-etiquette">220 Ω</text>
        <g data-role="l1">${dessinLed(350, 100, LEDS.rouge.hex)}</g>
        <g data-role="l2"><g transform="translate(440,140) rotate(180)">${dessinLed(0, 0, LEDS.verte.hex)}</g></g>
        <text x="315" y="110" text-anchor="end" class="sim-etiquette">rouge</text>
        <text x="475" y="130" class="sim-etiquette">verte</text>
        <text x="395" y="255" text-anchor="middle" class="sim-etiquette">deux LED montées tête-bêche</text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `<button type="button" data-role="flip">🔄 Retourner la pile</button>`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    let normal = true;
    function maj() {
      svg.querySelector('[data-role="pile"]').innerHTML = `
        <g transform="translate(30,60)">
          <rect class="sim-pile" x="0" y="0" width="70" height="110" rx="6" />
          <text x="35" y="28" text-anchor="middle" class="sim-signe">${normal ? "+" : "−"}</text>
          <text x="35" y="98" text-anchor="middle" class="sim-signe">${normal ? "−" : "+"}</text>
          <text x="35" y="62" text-anchor="middle" class="sim-pile-label">4,5 V</text>
        </g>`;
      eclairerLed(svg.querySelector('[data-role="l1"] .sim-led'), normal ? 0.9 : 0);
      eclairerLed(svg.querySelector('[data-role="l2"] .sim-led'), normal ? 0 : 0.9);
      msg.textContent = normal
        ? "Le + est en haut : le courant passe dans la LED rouge, qui est dans le bon sens. La verte, montée à l'envers, bloque."
        : "Pile retournée : c'est maintenant la LED verte qui est dans le sens passant. La rouge bloque. Rouge ou vert, tu sais tout de suite où est le + !";
    }
    cmd.querySelector('[data-role="flip"]').addEventListener("click", () => { normal = !normal; maj(); });
    maj();
  }

  /* ---------- 3.5 La LED RGB ---------- */

  function simRgb(hote) {
    const c = cadre(
      "Mélange les couleurs",
      "Une LED RGB contient trois petites LED : rouge, verte et bleue. Règle chacune et regarde le mélange."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 200" role="img" aria-label="Une LED RGB et la couleur obtenue">
        <circle cx="260" cy="95" r="80" data-role="halo" opacity=".55" style="filter: blur(14px)" />
        <path d="M235 150 V85 a25 25 0 0 1 50 0 V150 Z" fill="#f4f4f4" stroke="#999" stroke-width="2" data-role="dome" />
        <circle cx="250" cy="105" r="6" fill="#ff2a2a" data-role="pr" />
        <circle cx="260" cy="95" r="6" fill="#22dd55" data-role="pg" />
        <circle cx="270" cy="105" r="6" fill="#3388ff" data-role="pb" />
        <text x="260" y="190" text-anchor="middle" class="sim-grand" data-role="nom"></text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <label class="sim-curseur rouge">Rouge <input type="range" min="0" max="100" value="100" data-k="r"></label>
      <label class="sim-curseur vert">Vert <input type="range" min="0" max="100" value="0" data-k="g"></label>
      <label class="sim-curseur bleu">Bleu <input type="range" min="0" max="100" value="100" data-k="b"></label>`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const v = { r: 100, g: 0, b: 100 };
    c.etat = v;
    function nomCouleur() {
      const on = (x) => x > 40;
      const k = `${on(v.r) ? 1 : 0}${on(v.g) ? 1 : 0}${on(v.b) ? 1 : 0}`;
      return { "000": "éteinte", "100": "rouge", "010": "vert", "001": "bleu", "110": "jaune", "101": "magenta (violet-rose)", "011": "cyan (bleu clair)", "111": "blanc" }[k];
    }
    function maj() {
      const r = Math.round(2.55 * v.r), g = Math.round(2.55 * v.g), b = Math.round(2.55 * v.b);
      const total = Math.max(r, g, b);
      const coul = `rgb(${r},${g},${b})`;
      svg.querySelector('[data-role="halo"]').setAttribute("fill", total ? coul : "transparent");
      svg.querySelector('[data-role="dome"]').setAttribute("fill", total ? `rgb(${Math.min(255, r + 60)},${Math.min(255, g + 60)},${Math.min(255, b + 60)})` : "#f4f4f4");
      ["r", "g", "b"].forEach((k) => { svg.querySelector(`[data-role="p${k}"]`).style.opacity = 0.25 + 0.75 * v[k] / 100; });
      svg.querySelector('[data-role="nom"]').textContent = nomCouleur();
      msg.textContent = `Rouge ${v.r} %, vert ${v.g} %, bleu ${v.b} %. Les trois lumières se mélangent dans notre œil. Rouge + vert = jaune, et les trois ensemble donnent du blanc ! (Sur Arduino ou Pico, on règle chaque couleur très vite en clignotant : c'est le PWM, au module 6.)`;
    }
    cmd.querySelectorAll("[data-k]").forEach((s) => s.addEventListener("input", () => { v[s.dataset.k] = parseInt(s.value); maj(); }));
    maj();
  }

  /* =====================================================================
   *  Outils pour les modules 4 à 6 : temps, courbes, transistors
   * ===================================================================== */

  /* Seuil « adouci » : 0 sous x = 0, puis x au-dessus, avec un coude arrondi */
  function doux(x, k) {
    const q = x / k;
    return q > 30 ? x : k * Math.log1p(Math.exp(q));
  }
  /* Courant dans une LED en série avec une résistance r, sous une tension u */
  function iLedDoux(u, r, seuil) {
    return doux(u - seuil, 0.06) / r;
  }

  /* Anime une liste de flux (vitesse 0 = arrêt) */
  function fluxer(noeuds, vitesse) {
    noeuds.forEach((p) => {
      if (vitesse <= 0) { p.style.opacity = 0; p.style.animation = "none"; return; }
      p.style.opacity = 1;
      p.style.animation = `sim-flux ${(2.2 / vitesse).toFixed(2)}s linear infinite`;
    });
  }

  /* Boucle d'animation : appelle pas(dt en secondes) à chaque image */
  function boucle(pas) {
    let avant = null;
    function image(t) {
      if (avant !== null) pas(Math.min(0.1, (t - avant) / 1000));
      avant = t;
      requestAnimationFrame(image);
    }
    requestAnimationFrame(image);
  }

  /* Repère pour tracer une courbe */
  function repere(x0, y0, l, h, tmax, vmax, legendeT, legendeV, graduationsV) {
    const X = (t) => x0 + (l * t) / tmax;
    const Y = (v) => y0 + h - (h * v) / vmax;
    let s = `<rect x="${x0}" y="${y0}" width="${l}" height="${h}" class="sim-ecran" />`;
    (graduationsV || []).forEach((v) => {
      s += `<line x1="${x0}" y1="${Y(v)}" x2="${x0 + l}" y2="${Y(v)}" class="sim-grille" />
            <text x="${x0 - 6}" y="${Y(v) + 4}" text-anchor="end" class="sim-etiquette">${fmtCourt(v)}</text>`;
    });
    s += `<text x="${x0 + l}" y="${y0 + h + 18}" text-anchor="end" class="sim-etiquette">${legendeT}</text>
          <text x="${x0}" y="${y0 - 8}" class="sim-etiquette">${legendeV}</text>`;
    return { svg: s, X, Y };
  }

  function dureeTexte(s) {
    if (s < 1) return `${fmtCourt(s * 1000)} ms`;
    if (s < 120) return `${fmtCourt(s)} s`;
    return `${fmtCourt(s / 60)} min`;
  }
  function microF(c) { return `${fmtCourt(c * 1e6)} µF`; }

  /* Dessin d'un condensateur chimique vertical (patte + en haut, − en bas), avec une jauge */
  function dessinCondo(x, y) {
    return `
      <g transform="translate(${x},${y})">
        <line x1="0" y1="-60" x2="0" y2="-46" class="sim-patte" />
        <line x1="0" y1="46" x2="0" y2="60" class="sim-patte" />
        <rect x="-24" y="-46" width="48" height="92" rx="8" class="sim-condo" />
        <rect x="-18" y="-40" width="36" height="70" rx="4" fill="#dfe8f1" />
        <rect x="-18" y="30" width="36" height="0" rx="4" class="sim-condo-niveau" data-role="niveau" />
        <rect x="-24" y="32" width="48" height="14" rx="4" fill="#cfd8dc" />
        <text x="0" y="44" text-anchor="middle" class="sim-moins">− − −</text>
        <text x="-30" y="-48" text-anchor="end" class="sim-signe">+</text>
      </g>`;
  }
  function remplirCondo(g, frac) {
    const f = Math.max(0, Math.min(1, frac));
    const n = g.querySelector('[data-role="niveau"]');
    n.setAttribute("y", 30 - 70 * f);
    n.setAttribute("height", 70 * f);
  }

  /* Transistor NPN (symbole), base à gauche, collecteur en haut, émetteur en bas */
  function dessinNpn(x, y, attrs) {
    return `
      <g transform="translate(${x},${y})" ${attrs || ""}>
        <circle r="26" class="sim-npn-cercle" />
        <line x1="-26" y1="0" x2="-8" y2="0" class="sim-npn" />
        <line x1="-8" y1="-16" x2="-8" y2="16" class="sim-npn" stroke-width="4" />
        <line x1="-8" y1="-7" x2="10" y2="-22" class="sim-npn" />
        <line x1="10" y1="-22" x2="10" y2="-40" class="sim-npn" />
        <line x1="-8" y1="7" x2="10" y2="22" class="sim-npn" />
        <line x1="10" y1="22" x2="10" y2="40" class="sim-npn" />
        <path d="M10 22 l-9 -1 l5 -7 z" fill="#333" />
      </g>`;
  }

  /* ---------- 4.1 Le condensateur, un réservoir ---------- */

  function simReservoir(hote) {
    const c = cadre(
      "Le réservoir d'électricité",
      "Branche la pile pour remplir le condensateur, puis retire-la. Compare avec et sans condensateur."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 260" role="img" aria-label="Une pile, un condensateur et une LED avec sa résistance">
        <g data-role="pileg">
          ${PILE(20, 70, "4,5 V")}
          <path class="sim-fil" d="M90 90 H150 V50" />
          <path class="sim-fil retour" d="M90 160 H120 V225 H260" />
        </g>
        ${dessinResistance(195, 50)}
        <text x="195" y="34" text-anchor="middle" class="sim-etiquette">100 Ω</text>
        <path class="sim-fil" d="M240 50 H400 V55" />
        <path class="sim-fil" d="M260 50 V70" data-role="fc1" />
        <path class="sim-fil retour" d="M260 190 V225" data-role="fc2" />
        <g data-role="condo">${dessinCondo(260, 130)}</g>
        <text x="300" y="135" class="sim-etiquette" data-role="ctxt"></text>
        <g transform="translate(400,100) rotate(90)">${dessinResistance(0, 0)}</g>
        <text x="415" y="104" class="sim-etiquette">220 Ω</text>
        <path class="sim-fil" d="M400 145 V210 H433 V202" />
        <path class="sim-fil retour" d="M447 194 V225 H260" />
        ${dessinLed(440, 150, LEDS.rouge.hex)}
        <path class="sim-flux" d="M240 50 H400 V210 H433 V202" data-role="fluxled" />
        <text x="55" y="30" text-anchor="middle" class="sim-grand" data-role="u"></text>
        <text x="55" y="48" text-anchor="middle" class="sim-etiquette">dans le réservoir</text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <button type="button" data-role="pile">🔋 Brancher la pile</button>
      <label><input type="checkbox" data-role="avec" checked> Avec le condensateur</label>
      ${boutonsChoix([{ v: 0.0001, t: "100 µF" }, { v: 0.00047, t: "470 µF" }, { v: 0.001, t: "1000 µF" }], "c", "Taille du réservoir :")}`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const led = svg.querySelector(".sim-led");
    const etat = { pile: false, avec: true, c: 0.001, v: 0, tSans: 0 };
    c.etat = etat;
    let dernierMsg = "";

    function vSansCondo() {
      // pile + 100 Ω + LED/220 Ω : on cherche v tel que (4,5 − v)/100 = iLed(v)
      let lo = 0, hi = 4.5;
      for (let k = 0; k < 40; k++) {
        const m = (lo + hi) / 2;
        if ((4.5 - m) / 100 > iLedDoux(m, 220, 1.8)) lo = m; else hi = m;
      }
      return lo;
    }

    function dessiner() {
      activer(cmd, "c", etat.c);
      cmd.querySelector('[data-role="pile"]').textContent = etat.pile ? "✋ Retirer la pile" : "🔋 Brancher la pile";
      svg.querySelector('[data-role="pileg"]').style.opacity = etat.pile ? 1 : 0.2;
      ["condo", "fc1", "fc2", "ctxt"].forEach((r) => { svg.querySelector(`[data-role="${r}"]`).style.display = etat.avec ? "" : "none"; });
      svg.querySelector('[data-role="ctxt"]').textContent = microF(etat.c);
      remplirCondo(svg.querySelector('[data-role="condo"]'), etat.v / 4.5);
      const i = iLedDoux(etat.v, 220, 1.8);
      eclairerLed(led, Math.pow(i / 0.012, 0.6));
      fluxer([svg.querySelector('[data-role="fluxled"]')], i > 0.0002 ? Math.max(0.2, i / 0.012) : 0);
      svg.querySelector('[data-role="u"]').textContent = `${fmt(Math.max(0, etat.v), 2)} V`;
      let m;
      if (etat.pile) {
        m = etat.avec
          ? "La pile remplit le condensateur (le réservoir monte) et allume la LED. Retire la pile pour voir ce qui se passe !"
          : "La pile allume la LED. Retire-la : que va-t-il se passer sans condensateur ?";
      } else if (!etat.avec) {
        m = etat.tSans > 0 ? "Sans condensateur, la LED s'éteint d'un coup : plus rien ne pousse le courant." : "Branche la pile pour commencer.";
      } else if (i > 0.004) {
        m = "Pas de pile, et pourtant la LED brille ! C'est le condensateur qui se vide dans la LED.";
      } else if (i > 0.0002) {
        m = "Le réservoir se vide : il pousse de moins en moins fort, la LED faiblit doucement…";
      } else if (etat.v > 1) {
        m = `La LED est éteinte, mais le condensateur garde encore ${fmt(etat.v, 1)} V : c'est sous le seuil de la LED (environ 1,8 V), elle ne peut plus s'allumer.`;
      } else {
        m = "Le réservoir est vide. Branche la pile pour le remplir.";
      }
      if (m !== dernierMsg) { msg.textContent = m; dernierMsg = m; }
    }

    boucle((dt) => {
      const n = 40, h = dt / n;
      for (let k = 0; k < n; k++) {
        if (!etat.avec) { etat.v = etat.pile ? vSansCondo() : 0; break; }
        const iL = iLedDoux(etat.v, 220, 1.8);
        const iP = etat.pile ? (4.5 - etat.v) / 100 : 0;
        etat.v += ((iP - iL) / etat.c) * h;
      }
      if (!etat.pile && !etat.avec) etat.tSans += dt;
      dessiner();
    });
    cmd.querySelector('[data-role="pile"]').addEventListener("click", () => { etat.pile = !etat.pile; etat.tSans = 0; });
    cmd.querySelector('[data-role="avec"]').addEventListener("change", (ev) => { etat.avec = ev.target.checked; etat.v = 0; });
    cmd.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { etat.c = parseFloat(b.dataset.c); }));
    dessiner();
  }

  /* ---------- 4.2 Charge et décharge ---------- */

  function simCourbe(hote) {
    const c = cadre(
      "Charge et décharge en direct",
      "Choisis ce que tu fais au condensateur, et regarde la courbe se dessiner comme sur un oscilloscope."
    );
    const TMAX = 60;
    const R = repere(50, 30, 330, 180, TMAX, 5, "", "tension (V)", [1, 2, 3, 4, 5]);
    let grad = "";
    for (let t = 10; t <= TMAX; t += 10) grad += `<text x="${R.X(t)}" y="228" text-anchor="middle" class="sim-etiquette">${t} s</text>`;
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 250" role="img" aria-label="Courbe de la tension du condensateur au cours du temps">
        ${R.svg}${grad}
        <line x1="${R.X(0)}" y1="${R.Y(4.5)}" x2="${R.X(TMAX)}" y2="${R.Y(4.5)}" class="sim-repere" />
        <text x="${R.X(TMAX) - 4}" y="${R.Y(4.5) - 5}" text-anchor="end" class="sim-etiquette">pile 4,5 V</text>
        <line x1="${R.X(0)}" y1="${R.Y(1.8)}" x2="${R.X(TMAX)}" y2="${R.Y(1.8)}" class="sim-repere seuil" />
        <text x="${R.X(TMAX) - 4}" y="${R.Y(1.8) - 5}" text-anchor="end" class="sim-etiquette">seuil de la LED</text>
        <polyline class="sim-trace" data-role="trace" points="" />
        <circle r="4" class="sim-point" data-role="pt" />
        <g transform="translate(400,40)">
          <rect width="105" height="60" rx="8" class="sim-mm-corps" />
          <rect x="8" y="8" width="89" height="34" rx="4" class="sim-mm-ecran" />
          <text x="52" y="34" text-anchor="middle" class="sim-mm-petit" data-role="mm"></text>
          <text x="52" y="54" text-anchor="middle" class="sim-mm-unite">V continu</text>
        </g>
        <text x="452" y="122" text-anchor="middle" class="sim-grand" data-role="t"></text>
        <g transform="translate(452,150) scale(.7)">${dessinLed(0, 0, LEDS.rouge.hex)}</g>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: "charge", t: "🔋 Charger (pile + 10 kΩ)" }, { v: "led", t: "💡 Décharger dans la LED (1 kΩ)" }, { v: "vider", t: "🧹 Vider (fil)" }], "mode", "Action :")}
      ${boutonsChoix([{ v: 0.00047, t: "470 µF" }, { v: 0.001, t: "1000 µF" }], "c", "Condensateur :")}
      ${boutonsChoix([{ v: 1, t: "temps réel" }, { v: 5, t: "accéléré ×5" }], "vit", "Vitesse :")}`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const led = svg.querySelector(".sim-led");
    const etat = { mode: null, c: 0.001, vit: 1, v: 0, t: 0, pts: [] };
    c.etat = etat;

    function demarrer(mode) {
      etat.mode = mode; etat.t = 0; etat.pts = [[0, etat.v]];
      const tau = 10000 * etat.c;
      msg.textContent = mode === "charge"
        ? `Charge à travers 10 kΩ : τ = R × C = ${dureeTexte(tau)}. Regarde : vite au début, puis de plus en plus lentement.`
        : mode === "led"
          ? "Décharge dans la LED et sa résistance de 1 kΩ : la LED brille, puis faiblit à mesure que la tension baisse."
          : "Un fil relie les deux pattes : le condensateur se vide presque instantanément.";
    }
    function dessiner() {
      activer(cmd, "mode", etat.mode);
      activer(cmd, "c", etat.c);
      activer(cmd, "vit", etat.vit);
      svg.querySelector('[data-role="trace"]').setAttribute("points", etat.pts.map(([t, v]) => `${R.X(t).toFixed(1)},${R.Y(v).toFixed(1)}`).join(" "));
      const pt = svg.querySelector('[data-role="pt"]');
      pt.setAttribute("cx", R.X(Math.min(etat.t, TMAX))); pt.setAttribute("cy", R.Y(etat.v));
      svg.querySelector('[data-role="mm"]').textContent = fmt(etat.v, 2);
      svg.querySelector('[data-role="t"]').textContent = `t = ${fmt(Math.min(etat.t, TMAX), 1)} s`;
      const i = etat.mode === "led" ? iLedDoux(etat.v, 1000, 1.8) : 0;
      eclairerLed(led, Math.pow(i / 0.0027, 0.6));
    }
    boucle((dt) => {
      if (!etat.mode || etat.t >= TMAX) { dessiner(); return; }
      const d = dt * etat.vit, n = 50, h = d / n;
      for (let k = 0; k < n; k++) {
        if (etat.mode === "charge") etat.v += ((4.5 - etat.v) / (10000 * etat.c)) * h;
        else if (etat.mode === "led") etat.v -= (iLedDoux(etat.v, 1000, 1.8) / etat.c) * h;
        else etat.v -= (etat.v / (1 * etat.c)) * h > etat.v ? etat.v : (etat.v / (1 * etat.c)) * h;
      }
      etat.t += d;
      const last = etat.pts[etat.pts.length - 1];
      if (etat.t - last[0] > 0.1) etat.pts.push([Math.min(etat.t, TMAX), etat.v]);
      if (etat.t >= TMAX) msg.textContent = "Fin de l'écran (60 s). Choisis une nouvelle action pour continuer.";
      dessiner();
    });
    cmd.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => demarrer(b.dataset.mode)));
    cmd.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { etat.c = parseFloat(b.dataset.c); if (etat.mode) demarrer(etat.mode); }));
    cmd.querySelectorAll("[data-vit]").forEach((b) => b.addEventListener("click", () => { etat.vit = parseFloat(b.dataset.vit); }));
    msg.textContent = "Le condensateur est vide. Clique sur « Charger » pour commencer.";
    dessiner();
  }

  /* ---------- 4.3 La constante de temps RC ---------- */

  function simConstanteRc(hote) {
    const c = cadre(
      "La course des condensateurs",
      "Choisis R et C pour chaque condensateur, puis lance la course : lequel atteint 63 % le premier ?"
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 250" role="img" aria-label="Deux courbes de charge comparées">
        <g data-role="rep"></g>
        <polyline class="sim-trace a" data-role="ta" points="" />
        <polyline class="sim-trace b" data-role="tb" points="" />
        <text x="410" y="50" class="sim-grand a" data-role="la"></text>
        <text x="410" y="72" class="sim-etiquette" data-role="sa"></text>
        <text x="410" y="120" class="sim-grand b" data-role="lb"></text>
        <text x="410" y="142" class="sim-etiquette" data-role="sb"></text>
        <text x="400" y="200" class="sim-etiquette" data-role="vit"></text>
      </svg>`;
    const Rs = [{ v: 1000, t: "1 kΩ" }, { v: 4700, t: "4,7 kΩ" }, { v: 10000, t: "10 kΩ" }, { v: 47000, t: "47 kΩ" }];
    const Cs = [{ v: 0.0001, t: "100 µF" }, { v: 0.00047, t: "470 µF" }, { v: 0.001, t: "1000 µF" }];
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix(Rs, "ra", "<span class='pastille a'></span>A · R :")}
      ${boutonsChoix(Cs, "ca", "C :")}
      ${boutonsChoix(Rs, "rb", "<span class='pastille b'></span>B · R :")}
      ${boutonsChoix(Cs, "cb", "C :")}
      <button type="button" data-role="go">🏁 Départ !</button>`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const e = { ra: 10000, ca: 0.001, rb: 4700, cb: 0.001, t: 0, court: false, pa: [], pb: [], ta: null, tb: null };
    c.etat = e;
    let R, tmax, acc;

    function preparer() {
      const tauA = e.ra * e.ca, tauB = e.rb * e.cb;
      tmax = 5 * Math.max(tauA, tauB);
      acc = Math.max(1, tmax / 15);
      R = repere(50, 30, 330, 180, tmax, 5, `temps (${dureeTexte(tmax)} en tout)`, "tension (V)", [1, 2, 3, 4, 5]);
      svg.querySelector('[data-role="rep"]').innerHTML = R.svg + `
        <line x1="50" y1="${R.Y(2.84)}" x2="380" y2="${R.Y(2.84)}" class="sim-repere seuil" />
        <text x="376" y="${R.Y(2.84) - 5}" text-anchor="end" class="sim-etiquette">63 %</text>`;
      svg.querySelector('[data-role="la"]').textContent = `A : τ = ${dureeTexte(tauA)}`;
      svg.querySelector('[data-role="lb"]').textContent = `B : τ = ${dureeTexte(tauB)}`;
      svg.querySelector('[data-role="sa"]').textContent = `${ohms(e.ra)} × ${microF(e.ca)}`;
      svg.querySelector('[data-role="sb"]').textContent = `${ohms(e.rb)} × ${microF(e.cb)}`;
      svg.querySelector('[data-role="vit"]').textContent = acc > 1 ? `film accéléré ×${Math.round(acc)}` : "en temps réel";
      e.t = 0; e.court = false; e.pa = []; e.pb = []; e.ta = null; e.tb = null;
      ["ta", "tb"].forEach((r) => svg.querySelector(`[data-role="${r}"]`).setAttribute("points", ""));
      ["ra", "ca", "rb", "cb"].forEach((k) => activer(cmd, k, e[k]));
      msg.textContent = tauA === tauB
        ? "Même produit R × C pour A et B : à ton avis, qui va gagner ?"
        : "Clique sur « Départ ! » pour lancer la course.";
    }
    function v(t, tau) { return 4.5 * (1 - Math.exp(-t / tau)); }
    boucle((dt) => {
      if (!e.court) return;
      e.t = Math.min(tmax, e.t + dt * acc);
      const tauA = e.ra * e.ca, tauB = e.rb * e.cb;
      e.pa.push(`${R.X(e.t).toFixed(1)},${R.Y(v(e.t, tauA)).toFixed(1)}`);
      e.pb.push(`${R.X(e.t).toFixed(1)},${R.Y(v(e.t, tauB)).toFixed(1)}`);
      svg.querySelector('[data-role="ta"]').setAttribute("points", e.pa.join(" "));
      svg.querySelector('[data-role="tb"]').setAttribute("points", e.pb.join(" "));
      if (e.ta === null && e.t >= tauA) e.ta = tauA;
      if (e.tb === null && e.t >= tauB) e.tb = tauB;
      if (e.t >= tmax) {
        e.court = false;
        msg.textContent = tauA === tauB
          ? `Égalité ! A et B atteignent 63 % en même temps, après ${dureeTexte(tauA)} : seul le produit R × C compte.`
          : `${tauA < tauB ? "A" : "B"} gagne ! A atteint 63 % après ${dureeTexte(tauA)}, B après ${dureeTexte(tauB)}. À chaque fois, c'est exactement τ = R × C.`;
      }
    });
    ["ra", "ca", "rb", "cb"].forEach((k) => cmd.querySelectorAll(`[data-${k}]`).forEach((b) => b.addEventListener("click", () => { e[k] = parseFloat(b.dataset[k]); preparer(); })));
    cmd.querySelector('[data-role="go"]').addEventListener("click", () => { preparer(); e.court = true; msg.textContent = "C'est parti ! Le trait plein montre 63 % de la pile (2,84 V)."; });
    preparer();
  }

  /* ---------- 4.4 Le seau qui bascule ---------- */

  function simClignotant(hote) {
    const c = cadre(
      "Le seau qui bascule",
      "Le robinet (la résistance) remplit le seau (le condensateur). Quand il est plein, il bascule et la LED flashe. Règle le débit et la taille du seau."
    );
    const TW = 8;
    const R = repere(220, 40, 270, 150, TW, 4.5, "les 8 dernières secondes", "tension du condensateur (V)", [1.5, 3]);
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 240" role="img" aria-label="Un seau qui se remplit sous un robinet et bascule, et la courbe en dents de scie">
        <path d="M40 30 H90 V48" class="sim-tuyau" style="stroke-width:10" />
        <path d="M90 52 V${130}" class="sim-goutte" data-role="filet" />
        <g data-role="seau">
          <path d="M60 110 L66 190 H124 L130 110 Z" fill="#ecf0f1" stroke="#333" stroke-width="2.5" />
          <clipPath id="clip-seau"><path d="M60 110 L66 190 H124 L130 110 Z" /></clipPath>
          <rect x="55" y="190" width="80" height="0" fill="#5dade2" clip-path="url(#clip-seau)" data-role="eau" />
          <line x1="58" y1="137" x2="132" y2="137" stroke="#c0392b" stroke-dasharray="4 3" />
        </g>
        <polygon points="95,192 85,215 105,215" fill="#7f8c8d" />
        <text x="95" y="232" text-anchor="middle" class="sim-etiquette">le seau</text>
        <g data-role="ledg">${dessinLed(170, 120, LEDS.rouge.hex)}</g>
        ${R.svg}
        <polyline class="sim-trace" data-role="trace" points="" />
        <text x="492" y="${R.Y(3) + 4}" class="sim-etiquette">plein</text>
        <text x="492" y="${R.Y(1.5) + 4}" class="sim-etiquette">vide</text>
        <text x="355" y="232" text-anchor="middle" class="sim-grand" data-role="freq"></text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <label class="sim-curseur">Robinet (résistance) <input type="range" min="0" max="4" step="1" value="2" data-k="r"> <span data-role="rv"></span></label>
      <label class="sim-curseur">Seau (condensateur) <input type="range" min="0" max="3" step="1" value="1" data-k="c"> <span data-role="cv"></span></label>`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const led = svg.querySelector(".sim-led");
    const RV = [220000, 100000, 47000, 22000, 10000];
    const CV = [10e-6, 22e-6, 47e-6, 100e-6];
    const e = { r: RV[2], c: CV[1], v: 1.5, vide: false, t: 0, pts: [] };
    c.etat = e;
    const TAU_VIDE = 0.12;

    function regler() {
      e.r = RV[+cmd.querySelector('[data-k="r"]').value];
      e.c = CV[+cmd.querySelector('[data-k="c"]').value];
      cmd.querySelector('[data-role="rv"]').textContent = ohms(e.r);
      cmd.querySelector('[data-role="cv"]').textContent = microF(e.c);
      const tc = e.r * e.c * Math.LN2, td = TAU_VIDE * Math.LN2;
      const par = 60 / (tc + td);
      svg.querySelector('[data-role="freq"]').textContent = `≈ ${par >= 10 ? Math.round(par) : fmtCourt(par)} flashs par minute`;
      msg.textContent = `Le seau met ${dureeTexte(tc)} à se remplir (0,69 × R × C = 0,69 × ${ohms(e.r)} × ${microF(e.c)}). ${tc < 0.5 ? "Ça bascule très souvent !" : tc > 3 ? "Il faut de la patience…" : ""}`;
    }
    boucle((dt) => {
      const n = 20, h = dt / n;
      for (let k = 0; k < n; k++) {
        if (e.vide) { e.v -= ((e.v - 0.2) / TAU_VIDE) * h; if (e.v <= 1.5) e.vide = false; }
        else { e.v += ((4.5 - e.v) / (e.r * e.c)) * h; if (e.v >= 3) e.vide = true; }
      }
      e.t += dt;
      e.pts.push([e.t, e.v]);
      while (e.pts.length && e.pts[0][0] < e.t - TW) e.pts.shift();
      svg.querySelector('[data-role="trace"]').setAttribute("points", e.pts.map(([t, v]) => `${R.X(t - e.t + TW).toFixed(1)},${R.Y(v).toFixed(1)}`).join(" "));
      // seau : le niveau « plein » (3 V) correspond au trait rouge
      const frac = Math.max(0, Math.min(1, (e.v - 0.2) / (3 - 0.2)));
      const hEau = 53 * frac;
      const eau = svg.querySelector('[data-role="eau"]');
      eau.setAttribute("y", 190 - hEau); eau.setAttribute("height", hEau);
      svg.querySelector('[data-role="seau"]').setAttribute("transform", e.vide ? "rotate(-70 95 190)" : "");
      svg.querySelector('[data-role="filet"]').style.strokeWidth = Math.max(1, 60000 / e.r / 6).toFixed(1);
      eclairerLed(led, e.vide ? 1 : 0);
    });
    cmd.querySelectorAll("[data-k]").forEach((s) => s.addEventListener("input", regler));
    regler();
  }

  /* ---------- 5.1 Le transistor, un interrupteur commandé ---------- */

  const BETA = 200;
  function transistorIc(ib, icMax, beta) {
    return Math.min((beta || BETA) * ib, icMax);
  }

  function simTransistor(hote) {
    const c = cadre(
      "Le robinet électrique",
      "Envoie un petit courant dans la base, et regarde le gros courant de la LED passer."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 270" role="img" aria-label="Un transistor qui commande une LED, avec sa résistance de base">
        ${PILE(20, 80, "4,5 V")}
        <path class="sim-fil" d="M90 100 H130 V30 H200" />
        ${dessinResistance(245, 30)}
        <text x="245" y="16" text-anchor="middle" class="sim-etiquette">470 Ω</text>
        <path class="sim-fil" d="M290 30 H320 V125 H343 V112" />
        ${dessinLed(350, 60, LEDS.rouge.hex, 'data-role="led"')}
        <path class="sim-fil" d="M357 104 V160 H340 V170" />
        ${dessinNpn(330, 210)}
        <path class="sim-fil retour" d="M340 250 V258 H105 V170 H90" />
        <path class="sim-fil" d="M130 100 V150 M130 185 V210 H160" />
        <g data-role="rbase">${dessinResistance(205, 210)}</g>
        <path class="sim-fil" d="M250 210 H304" />
        <text x="205" y="240" text-anchor="middle" class="sim-etiquette" data-role="rtxt"></text>
        <g class="sim-cliquable" data-role="contact" tabindex="0" role="button" aria-label="Contact de la base">
          <rect x="112" y="150" width="40" height="40" fill="transparent" />
          <circle cx="130" cy="150" r="5" class="sim-borne" />
          <circle cx="130" cy="185" r="5" class="sim-borne" />
          <line class="sim-levier" x1="130" y1="185" x2="130" y2="150" data-role="levier" />
        </g>
        <path class="sim-flux" d="M90 100 H130 V30 H320 V125 H343 V112 M357 104 V160 H340 V250 V258 H105 V170 H90" data-role="fc" />
        <path class="sim-flux base" d="M130 100 V210 H304 M330 210 L340 250" data-role="fb" />
        <text x="380" y="170" class="sim-etiquette">collecteur</text>
        <text x="270" y="200" class="sim-etiquette">base</text>
        <text x="350" y="250" class="sim-etiquette">émetteur</text>
        <text x="440" y="40" text-anchor="middle" class="sim-grand" data-role="ic"></text>
        <text x="440" y="58" text-anchor="middle" class="sim-etiquette">dans la LED</text>
        <text x="200" y="130" text-anchor="middle" class="sim-grand" data-role="ib"></text>
        <text x="200" y="148" text-anchor="middle" class="sim-etiquette">dans la base</text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <button type="button" data-role="contact">👉 Toucher la base au +</button>
      ${boutonsChoix([{ v: "r", t: "résistance 10 kΩ" }, { v: "doigt", t: "ton doigt (≈ 1 MΩ)" }, { v: "fil", t: "un fil direct" }], "par", "La base reçoit son courant par :")}`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const led = svg.querySelector(".sim-led");
    const e = { on: false, par: "r" };
    c.etat = e;
    const icMax = (4.5 - 1.8 - 0.1) / 470;
    function maj() {
      activer(cmd, "par", e.par);
      cmd.querySelector('[data-role="contact"]').textContent = e.on ? "✋ Lâcher la base" : "👉 Toucher la base au +";
      svg.querySelector('[data-role="levier"]').setAttribute("x2", e.on ? 130 : 112);
      svg.querySelector('[data-role="levier"]').setAttribute("y2", e.on ? 150 : 158);
      svg.querySelector('[data-role="rbase"]').style.display = e.par === "fil" ? "none" : "";
      svg.querySelector('[data-role="rtxt"]').textContent = e.par === "r" ? "10 kΩ" : e.par === "doigt" ? "ton doigt" : "un simple fil !";
      const rb = e.par === "r" ? 10000 : 1e6;
      if (e.on && e.par === "fil") {
        eclairerLed(led, 0);
        fluxer([svg.querySelector('[data-role="fc"]'), svg.querySelector('[data-role="fb"]')], 0);
        svg.querySelector('[data-role="ic"]').textContent = "—";
        svg.querySelector('[data-role="ib"]').textContent = "—";
        msg.innerHTML = "<strong>Stop, le simulateur coupe !</strong> Sans résistance, la base se comporte comme une diode branchée directement sur la pile : le courant de base monterait à des centaines de milliampères et le transistor grillerait. C'est pour ça qu'il y a <strong>toujours</strong> une résistance sur la base.";
        return;
      }
      const ib = e.on ? (4.5 - 0.7) / rb : 0;
      const ic = transistorIc(ib, icMax);
      eclairerLed(led, Math.pow(ic / LED_NOMINAL, 0.6) * 1.6);
      fluxer([svg.querySelector('[data-role="fc"]')], ic > 0.0001 ? Math.max(0.3, ic / icMax) : 0);
      fluxer([svg.querySelector('[data-role="fb"]')], ib > 0 ? 0.4 : 0);
      svg.querySelector('[data-role="ic"]').textContent = mA(ic);
      svg.querySelector('[data-role="ib"]').textContent = ib > 0 ? (ib < 0.0001 ? `${fmtCourt(ib * 1e6)} µA` : mA(ib)) : "0 mA";
      if (!e.on) msg.textContent = "Pas de courant dans la base : le robinet est fermé, le courant de la LED ne peut pas traverser le transistor.";
      else if (e.par === "r") msg.textContent = `Un tout petit courant dans la base (${mA(ib)}) ouvre le robinet en grand : ${mA(ic)} traversent la LED, du collecteur vers l'émetteur. Le transistor est saturé, il fait l'interrupteur fermé.`;
      else msg.textContent = `Ta peau laisse passer environ ${fmtCourt(ib * 1e6)} µA. Multipliés par environ 200, ça donne ${mA(ic)} : la LED s'allume faiblement. Avec 4,5 V, tu ne sens absolument rien.`;
    }
    function basculer() { e.on = !e.on; maj(); }
    c.querySelectorAll('[data-role="contact"]').forEach((n) => {
      n.addEventListener("click", basculer);
      n.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); basculer(); } });
    });
    cmd.querySelectorAll("[data-par]").forEach((b) => b.addEventListener("click", () => { e.par = b.dataset.par; maj(); }));
    maj();
  }

  /* ---------- 5.2 Le gain et la saturation ---------- */

  function simGain(hote) {
    const c = cadre(
      "Le transistor amplificateur",
      "Change la résistance de base et le gain du transistor. Jusqu'où le transistor peut-il ouvrir le robinet ?"
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 240" role="img" aria-label="Barres comparant le courant de base, le courant possible et le courant réel">
        <text x="20" y="40" class="sim-titre">Courant de base</text>
        <text x="20" y="62" class="sim-grand" data-role="ib"></text>
        <text x="20" y="110" class="sim-titre">Le transistor permettrait…</text>
        <rect x="20" y="120" width="330" height="18" rx="9" fill="#eee" stroke="#bbb" />
        <rect x="20" y="120" width="0" height="18" rx="9" fill="#f5b041" data-role="bp" />
        <text x="360" y="134" class="sim-etiquette" data-role="tp"></text>
        <text x="20" y="170" class="sim-titre">…mais la résistance de 470 Ω de la LED limite à</text>
        <rect x="20" y="180" width="330" height="18" rx="9" fill="#eee" stroke="#bbb" />
        <rect x="20" y="180" width="0" height="18" rx="9" fill="#2ecc71" data-role="br" />
        <line x1="0" y1="174" x2="0" y2="204" stroke="#c0392b" stroke-width="3" data-role="lim" />
        <text x="360" y="194" class="sim-etiquette" data-role="tr"></text>
        <text x="20" y="225" class="sim-etiquette">échelle : 0 à 10 mA</text>
        ${dessinLed(450, 60, LEDS.rouge.hex)}
        <text x="455" y="225" text-anchor="middle" class="sim-grand" data-role="etat"></text>
      </svg>`;
    const RB = [4700, 10000, 22000, 47000, 100000, 220000, 470000, 1e6, 2.2e6, 4.7e6];
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <label class="sim-curseur">Résistance de base <input type="range" min="0" max="${RB.length - 1}" step="1" value="7" data-k="rb"> <strong data-role="rbv"></strong></label>
      ${boutonsChoix([{ v: 110, t: "gain 110" }, { v: 200, t: "gain 200" }, { v: 400, t: "gain 400" }], "beta", "Ce transistor a un gain de :")}`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const led = svg.querySelector(".sim-led");
    const e = { rb: 1e6, beta: 200 };
    c.etat = e;
    const icMax = (4.5 - 1.8 - 0.1) / 470;
    const L = (i) => Math.min(330, (330 * i) / 0.01);
    svg.querySelector('[data-role="lim"]').setAttribute("x1", 20 + L(icMax));
    svg.querySelector('[data-role="lim"]').setAttribute("x2", 20 + L(icMax));
    function maj() {
      e.rb = RB[+cmd.querySelector('[data-k="rb"]').value];
      activer(cmd, "beta", e.beta);
      cmd.querySelector('[data-role="rbv"]').textContent = ohms(e.rb);
      const ib = (4.5 - 0.7) / e.rb;
      const possible = e.beta * ib;
      const ic = Math.min(possible, icMax);
      const ibTxt = ib < 0.001 ? `${fmtCourt(ib * 1e6)} µA` : mA(ib);
      svg.querySelector('[data-role="ib"]').textContent = ibTxt;
      svg.querySelector('[data-role="bp"]').setAttribute("width", L(possible));
      svg.querySelector('[data-role="tp"]').textContent = `${e.beta} × ${ibTxt} = ${possible > 1 ? "> 1 A" : mA(possible)}`;
      svg.querySelector('[data-role="br"]').setAttribute("width", L(ic));
      svg.querySelector('[data-role="tr"]').textContent = `réel : ${mA(ic)}`;
      eclairerLed(led, Math.pow(ic / icMax, 0.6));
      const sature = possible >= icMax;
      svg.querySelector('[data-role="etat"]').textContent = sature ? "saturé" : ic > 0.0005 ? "entrouvert" : "presque fermé";
      msg.textContent = sature
        ? `Le transistor pourrait laisser passer ${possible > 1 ? "plus de 1 A" : mA(possible)}, mais la résistance de la LED ne laisse passer que ${mA(icMax)}. Il est saturé : ouvert en grand, comme un interrupteur fermé. C'est ce qu'on veut pour un interrupteur.`
        : `Seulement ${mA(possible)} dans la LED : c'est ${e.beta} fois le courant de base, mais moins que les ${mA(icMax)} possibles. Le robinet est entrouvert : la LED brille moins. Pour un interrupteur, on diminue la résistance de base.`;
    }
    cmd.querySelector('[data-k="rb"]').addEventListener("input", maj);
    cmd.querySelectorAll("[data-beta]").forEach((b) => b.addEventListener("click", () => { e.beta = parseFloat(b.dataset.beta); maj(); }));
    maj();
  }

  /* ---------- 5.3 La veilleuse automatique ---------- */

  function simVeilleuse(hote) {
    const c = cadre(
      "La veilleuse automatique",
      "Fais tomber la nuit avec le curseur de lumière, et règle la sensibilité avec le potentiomètre."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 240" role="img" aria-label="Une photorésistance et un transistor allument une LED quand il fait noir">
        <rect x="0" y="0" width="520" height="240" rx="10" data-role="ciel" />
        <circle r="22" data-role="astre" />
        <g transform="translate(150,40)">
          <rect width="240" height="180" rx="10" fill="#fff" stroke="#999" />
          <text x="20" y="30" class="sim-titre">Photorésistance</text>
          <text x="20" y="55" class="sim-grand" data-role="rl"></text>
          <text x="20" y="90" class="sim-titre">Tension sur la base</text>
          <text x="20" y="115" class="sim-grand" data-role="ub"></text>
          <rect x="20" y="130" width="200" height="12" rx="6" fill="#eee" stroke="#bbb" />
          <rect x="20" y="130" width="0" height="12" rx="6" fill="#5dade2" data-role="bub" />
          <line x1="${20 + 200 * 0.65 / 1}" y1="124" x2="${20 + 200 * 0.65 / 1}" y2="148" stroke="#c0392b" stroke-width="2" />
          <text x="${20 + 200 * 0.65 / 1}" y="165" text-anchor="middle" class="sim-etiquette">0,65 V : le transistor s'ouvre</text>
        </g>
        ${dessinLed(450, 110, "#ffd75e")}
        <text x="450" y="200" text-anchor="middle" class="sim-grand" data-role="ic"></text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <label class="sim-curseur">☀️ Lumière <input type="range" min="0" max="100" value="80" data-k="lum"></label>
      <label class="sim-curseur">Potentiomètre <input type="range" min="0" max="100" value="50" data-k="pot"> <strong data-role="potv"></strong></label>`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const led = svg.querySelector(".sim-led");
    const icMax = (4.5 - 1.9 - 0.1) / 470;
    function maj() {
      const l = +cmd.querySelector('[data-k="lum"]').value / 100;
      const pot = (+cmd.querySelector('[data-k="pot"]').value / 100) * 100000;
      cmd.querySelector('[data-role="potv"]').textContent = ohms(Math.max(pot, 1));
      const rl = Math.pow(10, 6 - 3.3 * l);                 // 1 MΩ dans le noir, ≈ 500 Ω en plein soleil
      const rh = 10000 + pot;
      const vth = (4.5 * rl) / (rh + rl);
      const rth = (rh * rl) / (rh + rl);
      const ib = doux(vth - 0.62, 0.02) / rth;
      const ic = transistorIc(ib, icMax);
      const ub = Math.min(vth, 0.62 + 0.05 * Math.log1p(ib * 1e5));
      const ciel = `rgb(${Math.round(20 + 170 * l)},${Math.round(30 + 190 * l)},${Math.round(70 + 180 * l)})`;
      svg.querySelector('[data-role="ciel"]').setAttribute("fill", ciel);
      const astre = svg.querySelector('[data-role="astre"]');
      astre.setAttribute("cx", 70); astre.setAttribute("cy", 190 - 140 * l);
      astre.setAttribute("fill", l > 0.35 ? "#ffd84d" : "#f4f1de");
      svg.querySelector('[data-role="rl"]').textContent = ohms(rl);
      svg.querySelector('[data-role="ub"]').textContent = `${fmt(ub, 2)} V`;
      svg.querySelector('[data-role="bub"]').setAttribute("width", Math.min(200, 200 * ub));
      svg.querySelector('[data-role="ic"]').textContent = mA(ic);
      eclairerLed(led, Math.pow(ic / icMax, 0.6));
      if (ic > 0.8 * icMax) msg.textContent = `Il fait sombre : la photorésistance monte à ${ohms(rl)}. Le courant qui arrive par le potentiomètre passe dans la base, le transistor s'ouvre : la veilleuse s'allume.`;
      else if (ic > 0.0002) msg.textContent = "On est juste au seuil : le transistor est à moitié ouvert, la LED s'allume faiblement. C'est le crépuscule pour la veilleuse !";
      else msg.textContent = `Il fait clair : la photorésistance ne fait que ${ohms(rl)}, elle tire la base vers le −. Moins de 0,65 V sur la base : le transistor reste fermé, la LED éteinte.`;
    }
    cmd.querySelectorAll("[data-k]").forEach((s) => s.addEventListener("input", maj));
    maj();
  }

  /* ---------- 5.4 Le multivibrateur ---------- */

  function simMultivibrateur(hote) {
    const c = cadre(
      "Le multivibrateur",
      "Deux transistors qui jouent à la balançoire. Change les résistances et les condensateurs pour changer le rythme."
    );
    const TW = 6;
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 300" role="img" aria-label="Deux transistors, deux condensateurs croisés et deux LED qui clignotent tour à tour">
        <path class="sim-fil" d="M40 15 H480" />
        <text x="488" y="21" class="sim-signe">+</text>
        <path class="sim-fil retour" d="M40 200 H480" />
        <text x="488" y="206" class="sim-signe">−</text>
        <path class="sim-fil" d="M160 15 V40 M160 84 V110" />
        <path class="sim-fil" d="M360 15 V40 M360 84 V110" />
        <g transform="translate(160,50) scale(.7)">${dessinLed(0, 0, LEDS.rouge.hex, 'data-role="l1"')}</g>
        <g transform="translate(360,50) scale(.7)">${dessinLed(0, 0, LEDS.verte.hex, 'data-role="l2"')}</g>
        <text x="260" y="216" text-anchor="middle" class="sim-etiquette">chaque LED a sa résistance de 470 Ω</text>
        <g transform="translate(70,70) rotate(90) scale(.8)">${dessinResistance(0, 0)}</g>
        <g transform="translate(450,70) rotate(90) scale(.8)">${dessinResistance(0, 0)}</g>
        <path class="sim-fil" d="M70 15 V34 M70 106 V150 H124" />
        <path class="sim-fil" d="M450 15 V34 M450 106 V150 H396" />
        <text x="62" y="128" text-anchor="end" class="sim-etiquette">R</text>
        <text x="458" y="128" class="sim-etiquette">R</text>
        ${dessinNpn(150, 150)}
        <g transform="translate(370,150) scale(-1,1)">${dessinNpn(0, 0)}</g>
        <path class="sim-fil retour" d="M160 190 V200 M360 190 V200" />
        <path class="sim-croise" d="M160 110 H225 M235 110 L290 178 H425 V150" />
        <path class="sim-croise" d="M360 110 H295 M285 110 L230 178 H95 V150" />
        <line x1="225" y1="98" x2="225" y2="122" class="sim-plaque" /><line x1="235" y1="98" x2="235" y2="122" class="sim-plaque" />
        <line x1="295" y1="98" x2="295" y2="122" class="sim-plaque" /><line x1="285" y1="98" x2="285" y2="122" class="sim-plaque" />
        <text x="218" y="96" text-anchor="end" class="sim-etiquette">+</text>
        <text x="302" y="96" class="sim-etiquette">+</text>
        <text x="230" y="140" text-anchor="middle" class="sim-etiquette">C1</text>
        <text x="290" y="140" text-anchor="middle" class="sim-etiquette">C2</text>
        <text x="120" y="128" text-anchor="end" class="sim-etiquette">T1</text>
        <text x="400" y="128" class="sim-etiquette">T2</text>
        <rect x="40" y="224" width="440" height="66" class="sim-ecran" />
        <polyline class="sim-trace" style="stroke:#e74c3c" data-role="tr1" points="" />
        <polyline class="sim-trace" style="stroke:#27ae60" data-role="tr2" points="" />
        <text x="44" y="242" class="sim-etiquette">rouge</text>
        <text x="44" y="275" class="sim-etiquette">verte</text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: 22000, t: "22 kΩ" }, { v: 47000, t: "47 kΩ" }, { v: 100000, t: "100 kΩ" }], "r", "Résistances de base :")}
      ${boutonsChoix([{ v: 10e-6, t: "10 µF" }, { v: 22e-6, t: "22 µF" }, { v: 47e-6, t: "47 µF" }], "c1", "C1 :")}
      ${boutonsChoix([{ v: 10e-6, t: "10 µF" }, { v: 22e-6, t: "22 µF" }, { v: 47e-6, t: "47 µF" }], "c2", "C2 :")}`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const l1 = svg.querySelector('[data-role="l1"]'), l2 = svg.querySelector('[data-role="l2"]');
    const e = { r: 47000, c1: 22e-6, c2: 22e-6, rouge: true, reste: 0, t: 0, pts: [] };
    c.etat = e;
    function durees() {
      // la LED rouge (T1) reste allumée tant que C1 bloque T2 : 0,69 × R × C1
      return { rouge: 0.69 * e.r * e.c1, verte: 0.69 * e.r * e.c2 };
    }
    function maj() {
      ["r", "c1", "c2"].forEach((k) => activer(cmd, k, e[k]));
      const d = durees();
      e.reste = Math.min(e.reste, e.rouge ? d.rouge : d.verte);
      msg.textContent = `Rouge allumée ${dureeTexte(d.rouge)} (0,69 × ${ohms(e.r)} × ${microF(e.c1)}), verte allumée ${dureeTexte(d.verte)}. Un cycle complet dure ${dureeTexte(d.rouge + d.verte)}.${e.c1 !== e.c2 ? " Les condensateurs sont différents : les éclairs ne durent pas le même temps !" : ""}`;
    }
    boucle((dt) => {
      e.t += dt;
      e.reste -= dt;
      if (e.reste <= 0) { e.rouge = !e.rouge; const d = durees(); e.reste = e.rouge ? d.rouge : d.verte; }
      eclairerLed(l1, e.rouge ? 0.9 : 0);
      eclairerLed(l2, e.rouge ? 0 : 0.9);
      e.pts.push([e.t, e.rouge]);
      while (e.pts.length && e.pts[0][0] < e.t - TW) e.pts.shift();
      const X = (t) => 40 + (440 * (t - e.t + TW)) / TW;
      svg.querySelector('[data-role="tr1"]').setAttribute("points", e.pts.map(([t, r]) => `${X(t).toFixed(1)},${r ? 230 : 250}`).join(" "));
      svg.querySelector('[data-role="tr2"]').setAttribute("points", e.pts.map(([t, r]) => `${X(t).toFixed(1)},${r ? 263 : 284}`).join(" "));
    });
    ["r", "c1", "c2"].forEach((k) => cmd.querySelectorAll(`[data-${k}]`).forEach((b) => b.addEventListener("click", () => { e[k] = parseFloat(b.dataset[k]); maj(); })));
    maj();
  }

  /* ---------- 6.1 Les niveaux logiques ---------- */

  const CARTES = {
    arduino: { nom: "Arduino Uno", la: "l'Arduino Uno", vcc: 5, vil: 1.5, vih: 3, max: 5.5 },
    pico: { nom: "Raspberry Pi Pico", la: "la Pico", vcc: 3.3, vil: 0.8, vih: 2, max: 3.6 },
  };

  function simNiveaux(hote) {
    const c = cadre(
      "0 ou 1 ?",
      "Choisis une carte, puis fais varier la tension envoyée sur une de ses entrées. Que lit la carte ?"
    );
    const Y = (v) => 215 - 36 * v;
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 240" role="img" aria-label="Une échelle de tension avec la zone du 0, la zone floue et la zone du 1">
        <g data-role="zones"></g>
        <line x1="90" y1="${Y(0)}" x2="90" y2="${Y(5.5)}" stroke="#333" stroke-width="2" />
        ${[0, 1, 2, 3, 4, 5].map((v) => `<line x1="84" y1="${Y(v)}" x2="90" y2="${Y(v)}" stroke="#333" /><text x="78" y="${Y(v) + 4}" text-anchor="end" class="sim-etiquette">${v} V</text>`).join("")}
        <g data-role="curseur">
          <path d="M60 0 L84 -8 L84 8 Z" fill="#e67e22" />
        </g>
        <rect x="330" y="40" width="160" height="110" rx="12" fill="#2c3e50" />
        <text x="410" y="70" text-anchor="middle" class="sim-blanc" data-role="nomc"></text>
        <text x="410" y="122" text-anchor="middle" class="sim-bit" data-role="bit"></text>
        <text x="410" y="180" text-anchor="middle" class="sim-grand" data-role="u"></text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: "arduino", t: "Arduino Uno (5 V)" }, { v: "pico", t: "Pico (3,3 V)" }], "carte", "Carte :")}
      <label class="sim-curseur">Tension sur l'entrée <input type="range" min="0" max="5" step="0.05" value="0.3" data-k="u"></label>`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const e = { carte: "arduino" };
    c.etat = e;
    function maj() {
      activer(cmd, "carte", e.carte);
      const k = CARTES[e.carte];
      const u = parseFloat(cmd.querySelector('[data-k="u"]').value);
      svg.querySelector('[data-role="zones"]').innerHTML = `
        <rect x="90" y="${Y(k.vil)}" width="200" height="${Y(0) - Y(k.vil)}" fill="#d6eaf8" />
        <text x="190" y="${(Y(0) + Y(k.vil)) / 2 + 5}" text-anchor="middle" class="sim-titre">lu comme 0</text>
        <rect x="90" y="${Y(k.vih)}" width="200" height="${Y(k.vil) - Y(k.vih)}" fill="#fdebd0" />
        <text x="190" y="${(Y(k.vil) + Y(k.vih)) / 2 + 5}" text-anchor="middle" class="sim-titre">zone floue</text>
        <rect x="90" y="${Y(k.vcc)}" width="200" height="${Y(k.vih) - Y(k.vcc)}" fill="#d5f5e3" />
        <text x="190" y="${(Y(k.vih) + Y(k.vcc)) / 2 + 5}" text-anchor="middle" class="sim-titre">lu comme 1</text>
        ${k.vcc < 5 ? `<rect x="90" y="${Y(5.5)}" width="200" height="${Y(k.vcc) - Y(5.5)}" fill="#fadbd8" /><text x="190" y="${(Y(k.vcc) + Y(5.5)) / 2 + 5}" text-anchor="middle" class="sim-titre" fill="#922">trop fort !</text>` : ""}`;
      svg.querySelector('[data-role="curseur"]').setAttribute("transform", `translate(0,${Y(u)})`);
      svg.querySelector('[data-role="nomc"]').textContent = k.nom;
      svg.querySelector('[data-role="u"]').textContent = `${fmt(u, 2)} V`;
      const bit = svg.querySelector('[data-role="bit"]');
      if (u > k.max) {
        bit.textContent = "⛔";
        msg.innerHTML = `<strong>Stop, le simulateur coupe !</strong> ${fmt(u, 1)} V, c'est plus que ce que supporte une broche de Pico (3,3 V, avec un tout petit peu de marge). En vrai, on risquerait d'abîmer la puce. On ne relie <strong>jamais</strong> un 5 V d'Arduino à une Pico.`;
      } else if (u <= k.vil) {
        bit.textContent = "0";
        msg.textContent = `${fmt(u, 2)} V, c'est sous ${fmt(k.vil, 1)} V : ${k.la} lit un 0 (LOW).`;
      } else if (u >= k.vih) {
        bit.textContent = "1";
        msg.textContent = `${fmt(u, 2)} V, c'est au-dessus de ${fmt(k.vih, 1)} V : ${k.la} lit un 1 (HIGH).`;
      } else {
        bit.textContent = "?";
        msg.textContent = `${fmt(u, 2)} V est dans la zone floue (entre ${fmt(k.vil, 1)} V et ${fmt(k.vih, 1)} V) : la carte peut lire 0 ou 1, on ne sait pas. On évite d'y rester !`;
      }
    }
    cmd.querySelectorAll("[data-carte]").forEach((b) => b.addEventListener("click", () => { e.carte = b.dataset.carte; maj(); }));
    cmd.querySelector('[data-k="u"]').addEventListener("input", maj);
    maj();
  }

  /* ---------- 6.2 La broche GPIO, un interrupteur piloté ---------- */

  function simGpio(hote) {
    const c = cadre(
      "Dans la broche",
      "Bascule la broche entre HIGH et LOW, et regarde les deux interrupteurs cachés dans la puce. Essaie les deux montages de la LED."
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 260" role="img" aria-label="L'intérieur d'une broche : deux interrupteurs vers le + et vers le −, et une LED">
        <rect x="20" y="20" width="245" height="220" rx="12" fill="#34495e" />
        <text x="135" y="44" text-anchor="middle" class="sim-blanc">dans la puce</text>
        <path d="M70 60 H200" stroke="#e74c3c" stroke-width="4" />
        <text x="60" y="65" text-anchor="end" class="sim-blanc">+</text>
        <path d="M70 220 H200" stroke="#bdc3c7" stroke-width="4" />
        <text x="60" y="225" text-anchor="end" class="sim-blanc">−</text>
        <path d="M150 60 V85 M150 125 V155 M150 195 V220" stroke="#ecf0f1" stroke-width="4" />
        <path d="M150 140 H300" class="sim-fil" />
        <circle cx="150" cy="85" r="5" fill="#ecf0f1" /><circle cx="150" cy="125" r="5" fill="#ecf0f1" />
        <circle cx="150" cy="155" r="5" fill="#ecf0f1" /><circle cx="150" cy="195" r="5" fill="#ecf0f1" />
        <line x1="150" y1="125" x2="150" y2="85" class="sim-levier" style="stroke:#f1c40f" data-role="haut" />
        <line x1="150" y1="155" x2="150" y2="195" class="sim-levier" style="stroke:#f1c40f" data-role="bas" />
        <text x="165" y="110" class="sim-blanc">transistor du haut</text>
        <text x="165" y="180" class="sim-blanc">transistor du bas</text>
        <rect x="258" y="130" width="20" height="20" fill="#bdc3c7" stroke="#333" />
        <text x="280" y="122" text-anchor="middle" class="sim-etiquette">broche</text>
        <g data-role="railhaut">
          <text x="470" y="30" text-anchor="middle" class="sim-signe">+</text>
          <text x="458" y="30" text-anchor="end" class="sim-etiquette">le + de la carte</text>
          <path class="sim-fil" d="M470 40 V50" />
        </g>
        <g data-role="montage"></g>
        <path class="sim-flux" data-role="flux" d="" />
        <text x="135" y="256" text-anchor="middle" class="sim-grand" data-role="etat"></text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <button type="button" data-role="bascule">Mettre la broche à HIGH</button>
      ${boutonsChoix([{ v: "gnd", t: "LED entre broche et GND" }, { v: "vcc", t: "LED entre + et broche" }], "montage", "Montage :")}`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const e = { high: false, montage: "gnd" };
    c.etat = e;
    function maj() {
      activer(cmd, "montage", e.montage);
      cmd.querySelector('[data-role="bascule"]').textContent = e.high ? "Mettre la broche à LOW" : "Mettre la broche à HIGH";
      svg.querySelector('[data-role="haut"]').setAttribute("x2", e.high ? 150 : 132);
      svg.querySelector('[data-role="haut"]').setAttribute("y2", e.high ? 85 : 92);
      svg.querySelector('[data-role="bas"]').setAttribute("x2", e.high ? 132 : 150);
      svg.querySelector('[data-role="bas"]').setAttribute("y2", e.high ? 188 : 195);
      svg.querySelector('[data-role="etat"]').textContent = e.high ? "HIGH (1)" : "LOW (0)";
      const versGnd = e.montage === "gnd";
      svg.querySelector('[data-role="railhaut"]').style.display = versGnd ? "none" : "";
      // résistance horizontale + LED tournée selon le montage
      svg.querySelector('[data-role="montage"]').innerHTML = versGnd ? `
        ${dessinResistance(345, 140)}
        <path class="sim-fil" d="M390 140 H463 V112" />
        ${dessinLed(470, 60, LEDS.rouge.hex)}
        <path class="sim-fil retour" d="M477 104 V228" />
        <path d="M463 228 H491 M467 234 H487 M472 240 H482" stroke="#2c3e50" stroke-width="3" />
        <text x="477" y="256" text-anchor="middle" class="sim-etiquette">GND (−)</text>
        <text x="345" y="170" text-anchor="middle" class="sim-etiquette">220 Ω</text>` : `
        <path class="sim-fil" d="M470 50 V60 H463 V112" />
        ${dessinLed(470, 60, LEDS.rouge.hex)}
        <path class="sim-fil" d="M477 104 V140 H390" />
        ${dessinResistance(345, 140)}
        <text x="345" y="170" text-anchor="middle" class="sim-etiquette">220 Ω</text>`;
      const allumee = versGnd ? e.high : !e.high;
      eclairerLed(svg.querySelector('[data-role="montage"] .sim-led'), allumee ? 0.9 : 0);
      const flux = svg.querySelector('[data-role="flux"]');
      if (versGnd) flux.setAttribute("d", "M150 60 V140 H390 H463 V112 M477 104 V228");
      else flux.setAttribute("d", "M470 40 V60 H463 V112 M477 104 V140 H150 V220");
      fluxer([flux], allumee ? 1 : 0);
      if (versGnd) {
        msg.textContent = e.high
          ? "HIGH : le transistor du haut conduit, la broche est reliée au + de la carte. Le courant sort de la broche, traverse la résistance et la LED, et rejoint GND. La LED s'allume."
          : "LOW : le transistor du bas conduit, la broche est reliée au −. Les deux côtés de la LED sont à 0 V : pas de courant, la LED est éteinte.";
      } else {
        msg.textContent = e.high
          ? "HIGH : la broche est reliée au +, comme l'autre côté de la LED. Pas de différence de tension, pas de courant : la LED est éteinte !"
          : "LOW : le transistor du bas conduit. Le courant part du +, traverse la LED et la résistance, entre dans la broche et rejoint le −. La LED s'allume quand la broche est à 0 !";
      }
    }
    cmd.querySelector('[data-role="bascule"]').addEventListener("click", () => { e.high = !e.high; maj(); });
    cmd.querySelectorAll("[data-montage]").forEach((b) => b.addEventListener("click", () => { e.montage = b.dataset.montage; maj(); }));
    maj();
  }

  /* ---------- 6.3 La limite de courant d'une broche ---------- */

  const CARTES_I = {
    r3: { nom: "Arduino Uno R3", la: "l'Arduino Uno R3", u: 5, conseil: 0.02, max: 0.04, rint: 25 },
    r4: { nom: "Arduino Uno R4", la: "l'Arduino Uno R4", u: 5, conseil: 0.008, max: 0.008, rint: 40 },
    pico: { nom: "Raspberry Pi Pico", la: "la Pico", u: 3.3, conseil: 0.004, max: 0.012, rint: 40 },
  };

  function simLimiteBroche(hote) {
    const c = cadre(
      "La jauge de la broche",
      "Choisis la carte, la LED et la résistance. La broche tient-elle le coup ?"
    );
    c.querySelector(".sim-scene").innerHTML = `
      <svg viewBox="0 0 520 210" role="img" aria-label="Une broche, une résistance, une LED, et une jauge de courant">
        <rect x="20" y="40" width="90" height="90" rx="10" fill="#2c3e50" />
        <text x="65" y="75" text-anchor="middle" class="sim-blanc" data-role="nomc"></text>
        <text x="65" y="100" text-anchor="middle" class="sim-blanc" data-role="uc"></text>
        <path class="sim-fil" d="M110 70 H155" />
        <g data-role="res">${dessinResistance(200, 70)}</g>
        <path class="sim-fil" d="M155 70 H245" data-role="strap" />
        <text x="200" y="104" text-anchor="middle" class="sim-etiquette" data-role="rtxt"></text>
        <path class="sim-fil" d="M245 70 H290 V140 H313 V122" />
        <g data-role="ledg"></g>
        <path class="sim-fil retour" d="M327 114 V160 H65 V130" />
        <path class="sim-flux" d="M110 70 H290 V140 H313 V122 M327 114 V160 H65 V130" />
        <text x="440" y="60" text-anchor="middle" class="sim-grand" data-role="i"></text>
        <text x="440" y="80" text-anchor="middle" class="sim-etiquette">courant de la broche</text>
        <rect x="380" y="95" width="120" height="16" rx="8" fill="#eee" stroke="#999" />
        <rect x="380" y="95" width="0" height="16" rx="8" data-role="jauge" />
        <line y1="90" y2="116" stroke="#e67e22" stroke-width="2" data-role="mc" />
        <line y1="90" y2="116" stroke="#c0392b" stroke-width="3" data-role="mm" />
        <text x="440" y="134" text-anchor="middle" class="sim-etiquette" data-role="tc"></text>
        <text x="260" y="195" text-anchor="middle" class="sim-etiquette" data-role="calcul"></text>
      </svg>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      ${boutonsChoix([{ v: "r3", t: "Uno R3 · 5 V" }, { v: "r4", t: "Uno R4 · 5 V" }, { v: "pico", t: "Pico · 3,3 V" }], "carte", "Carte :")}
      ${boutonsChoix(["rouge", "jaune", "verte", "bleue"].map((k) => ({ v: k, t: LEDS[k].nom })), "led", "LED :")}
      ${boutonsChoix([{ v: 0, t: "sans" }, { v: 100, t: "100 Ω" }, { v: 150, t: "150 Ω" }, { v: 220, t: "220 Ω" }, { v: 330, t: "330 Ω" }, { v: 470, t: "470 Ω" }, { v: 1000, t: "1 kΩ" }], "r", "Résistance :")}`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const e = { carte: "r3", led: "rouge", r: 220 };
    c.etat = e;
    const ECH = 0.03; // la jauge va de 0 à 30 mA
    const X = (i) => 380 + Math.min(120, (120 * i) / ECH);
    function maj() {
      activer(cmd, "carte", e.carte); activer(cmd, "led", e.led); activer(cmd, "r", e.r);
      const k = CARTES_I[e.carte], l = LEDS[e.led];
      svg.querySelector('[data-role="nomc"]').textContent = k.nom.replace("Raspberry Pi ", "").replace("Arduino ", "");
      svg.querySelector('[data-role="uc"]').textContent = `broche : ${fmt(k.u, 1)} V`;
      svg.querySelector('[data-role="ledg"]').innerHTML = dessinLed(320, 70, l.hex);
      svg.querySelector('[data-role="res"]').style.display = e.r ? "" : "none";
      svg.querySelector('[data-role="strap"]').style.display = e.r ? "none" : "";
      svg.querySelector('[data-role="rtxt"]').textContent = e.r ? ohms(e.r) : "un simple fil !";
      if (e.r) anneauxDe(e.r).forEach((h, j) => svg.querySelector(`[data-anneau="${j}"]`).setAttribute("fill", h));
      ["mc", "mm"].forEach((m) => {
        const v = m === "mc" ? k.conseil : k.max;
        svg.querySelector(`[data-role="${m}"]`).setAttribute("x1", X(v));
        svg.querySelector(`[data-role="${m}"]`).setAttribute("x2", X(v));
      });
      svg.querySelector('[data-role="mc"]').style.display = k.conseil === k.max ? "none" : "";
      svg.querySelector('[data-role="tc"]').textContent = k.conseil === k.max
        ? `maximum : ${mA(k.max)}` : `conseillé : ${mA(k.conseil)} · max : ${mA(k.max)}`;
      const i = Math.max(0, (k.u - l.seuil) / (e.r + k.rint + LED_RS));
      const jauge = svg.querySelector('[data-role="jauge"]');
      jauge.setAttribute("width", X(i) - 380);
      jauge.setAttribute("fill", i > k.max ? "#c0392b" : i > k.conseil ? "#f39c12" : "#2ecc71");
      svg.querySelector('[data-role="i"]').textContent = i > ECH ? "> 30 mA" : mA(i);
      svg.querySelector('[data-role="calcul"]').textContent = e.r
        ? `I ≈ (${fmt(k.u, 1)} V − ${fmt(l.seuil, 1)} V) ÷ ${e.r} Ω ≈ ${mA(Math.max(0, (k.u - l.seuil) / e.r))}`
        : "Sans résistance, rien ne limite le courant… sauf la broche elle-même.";
      const led = svg.querySelector(".sim-led");
      const flux = svg.querySelector(".sim-flux");
      if (i > k.max) {
        eclairerLed(led, 0); fluxer([flux], 0);
        msg.innerHTML = `<strong>Stop, le simulateur coupe !</strong> La broche devrait fournir ${i > ECH ? "plus de 30 mA" : mA(i)}, alors que ${k.la} supporte au maximum ${mA(k.max)}. En vrai, la broche et la LED chaufferaient et pourraient griller. Il faut une résistance plus grande.`;
      } else if (i > k.conseil) {
        eclairerLed(led, 1); fluxer([flux], 1.4);
        msg.textContent = `${mA(i)} : c'est sous le maximum, mais au-dessus des ${mA(k.conseil)} conseillés. Ça marche, mais prends une résistance un peu plus grande pour ménager la broche.`;
      } else if (i > 0.0005) {
        eclairerLed(led, Math.pow(i / 0.015, 0.5)); fluxer([flux], Math.max(0.3, i / 0.015));
        msg.textContent = `${mA(i)} : parfait, la broche et la LED sont tranquilles.${k.u - l.seuil < 0.6 ? " Mais il reste très peu de tension pour la résistance : une LED rouge ou jaune serait plus sûre sur cette carte." : ""}`;
      } else {
        eclairerLed(led, 0); fluxer([flux], 0);
        msg.textContent = `Presque pas de courant : les ${fmt(k.u, 1)} V de la broche ne suffisent pas, ou la résistance est trop grande.`;
      }
    }
    cmd.querySelectorAll("[data-carte]").forEach((b) => b.addEventListener("click", () => { e.carte = b.dataset.carte; maj(); }));
    cmd.querySelectorAll("[data-led]").forEach((b) => b.addEventListener("click", () => { e.led = b.dataset.led; maj(); }));
    cmd.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => { e.r = parseFloat(b.dataset.r); maj(); }));
    maj();
  }

  /* ---------- 6.4 et 6.5 Blink, ligne par ligne ---------- */

  function simBlink(hote) {
    const pico = hote.dataset.carte === "pico";
    const c = cadre(
      pico ? "Blink sur Pico, ligne par ligne" : "Blink sur Arduino, ligne par ligne",
      "Lance le programme ou avance pas à pas : la ligne en cours s'éclaire, et tu vois ce qu'elle fait dans le circuit."
    );
    const broche = pico ? "GP15" : "13";
    const u = pico ? 3.3 : 5;
    const r = pico ? 330 : 220;
    // chaque ligne : texte, action, explication
    function programme(ms) {
      const s = fmtCourt(ms / 1000).replace(",", ".");
      const sFr = fmtCourt(ms / 1000);
      return pico ? [
        { t: "from machine import Pin", a: "rien", x: "On charge l'outil qui sait commander les broches." },
        { t: "import time", a: "rien", x: "On charge l'outil qui sait attendre." },
        { t: "", a: null },
        { t: "led = Pin(15, Pin.OUT)", a: "sortie", x: "GP15 devient une sortie : ses deux transistors sont prêts à servir d'interrupteur (fiche 6.2). Elle commence à 0 V." },
        { t: "", a: null },
        { t: "while True:", a: "boucle", x: "Le début de la boucle : les lignes décalées en dessous vont se répéter sans fin." },
        { t: "    led.value(1)", a: "haut", x: `La broche passe à 1 : elle devient une pile de 3,3 V. Le circuit est fermé, le courant traverse la résistance de ${r} Ω et la LED (modules 1 à 3).` },
        { t: `    time.sleep(${s})`, a: "attente", x: `La carte attend ${sFr} s. Rien ne change dans le circuit : la LED reste comme elle est.` },
        { t: "    led.value(0)", a: "bas", x: "La broche passe à 0 : 0 V. Plus de tension aux bornes de la LED, elle s'éteint." },
        { t: `    time.sleep(${s})`, a: "attente", x: `On attend encore ${sFr} s, puis on remonte à « while True: ».` },
      ] : [
        { t: "void setup() {", a: "rien", x: "Ce qui est entre ces accolades est fait une seule fois, au démarrage." },
        { t: "  pinMode(13, OUTPUT);", a: "sortie", x: "La broche 13 devient une sortie : ses deux transistors sont prêts à servir d'interrupteur (fiche 6.2). Elle commence à 0 V." },
        { t: "}", a: "rien", x: "Fin des réglages. On passe à loop()." },
        { t: "", a: null },
        { t: "void loop() {", a: "boucle", x: "Ce qui est entre ces accolades se répète sans fin." },
        { t: "  digitalWrite(13, HIGH);", a: "haut", x: `La broche passe à HIGH : elle devient une pile de 5 V. Le circuit est fermé, le courant traverse la résistance de ${r} Ω et la LED (modules 1 à 3).` },
        { t: `  delay(${ms});`, a: "attente", x: `La carte attend ${ms} millisecondes. Rien ne change dans le circuit : la LED reste comme elle est.` },
        { t: "  digitalWrite(13, LOW);", a: "bas", x: "La broche passe à LOW : 0 V. Plus de tension aux bornes de la LED, elle s'éteint." },
        { t: `  delay(${ms});`, a: "attente", x: `On attend encore ${ms} ms…` },
        { t: "}", a: "fin", x: "Fin de loop() : on recommence au début de loop()." },
      ];
    }
    const DEBUT_BOUCLE = pico ? 5 : 4;
    const TW = 4;
    c.querySelector(".sim-scene").innerHTML = `
      <div class="sim-blink">
        <pre class="sim-code" data-role="code"></pre>
        <svg viewBox="0 0 300 250" role="img" aria-label="La broche, la résistance et la LED, avec la tension de la broche au cours du temps">
          <rect x="10" y="20" width="70" height="80" rx="8" fill="#2c3e50" />
          <text x="45" y="50" text-anchor="middle" class="sim-blanc">${pico ? "Pico" : "Arduino"}</text>
          <text x="45" y="70" text-anchor="middle" class="sim-blanc">broche ${broche}</text>
          <text x="45" y="90" text-anchor="middle" class="sim-blanc" data-role="ub"></text>
          <path class="sim-fil" d="M80 40 H110" />
          ${dessinResistance(155, 40)}
          <text x="155" y="22" text-anchor="middle" class="sim-etiquette">${r} Ω</text>
          <path class="sim-fil" d="M200 40 H230 V110 H243 V92" />
          ${dessinLed(250, 40, LEDS.rouge.hex)}
          <path class="sim-fil retour" d="M257 84 V125 H45 V100" />
          <text x="150" y="140" text-anchor="middle" class="sim-etiquette">GND</text>
          <path class="sim-flux" d="M80 40 H230 V110 H243 V92 M257 84 V125 H45 V100" />
          <rect x="50" y="165" width="240" height="60" class="sim-ecran" />
          <text x="46" y="${225 - 50 * u / 5 + 4}" text-anchor="end" class="sim-etiquette">${fmt(u, 1)} V</text>
          <text x="46" y="229" text-anchor="end" class="sim-etiquette">0 V</text>
          <text x="50" y="158" class="sim-etiquette">tension de la broche (4 dernières s)</text>
          <polyline class="sim-trace" data-role="trace" points="" />
        </svg>
      </div>`;
    const cmd = c.querySelector(".sim-commandes");
    cmd.innerHTML = `
      <button type="button" data-role="play">▶ Lancer</button>
      <button type="button" data-role="pas">⏭ Ligne suivante</button>
      <button type="button" data-role="reset">↺ Redémarrer la carte</button>
      ${boutonsChoix([{ v: 100, t: "100 ms" }, { v: 250, t: "250 ms" }, { v: 500, t: "500 ms" }, { v: 1000, t: "1000 ms" }], "ms", "Attente :")}`;
    hote.replaceWith(c);
    const svg = c.querySelector("svg");
    const msg = c.querySelector(".sim-message");
    const led = svg.querySelector(".sim-led");
    const flux = svg.querySelector(".sim-flux");
    const e = { ms: 500, prog: programme(500), pc: -1, high: false, sortie: false, joue: false, reste: 0, t: 0, pts: [] };
    c.etat = e;
    const PAUSE_LIGNE = 0.15; // pour voir les lignes « instantanées »

    function afficherCode() {
      svg.parentNode.querySelector('[data-role="code"]').innerHTML = e.prog
        .map((l, k) => `<span class="ligne${k === e.pc ? " actif" : ""}"><span class="num">${k + 1}</span>${l.t.replace(/&/g, "&amp;").replace(/</g, "&lt;") || " "}</span>`).join("");
    }
    function circuit() {
      const v = e.high ? u : 0;
      svg.querySelector('[data-role="ub"]').textContent = e.sortie ? `${fmt(v, 1)} V` : "entrée";
      eclairerLed(led, e.high ? 0.9 : 0);
      fluxer([flux], e.high ? 1 : 0);
    }
    function suivant(pc) {
      let n = pc + 1;
      while (true) {
        if (n >= e.prog.length) n = DEBUT_BOUCLE + 1;
        if (e.prog[n].a !== null) return n;
        n++;
      }
    }
    function executer() {
      e.pc = suivant(e.pc);
      const l = e.prog[e.pc];
      if (l.a === "sortie") e.sortie = true;
      if (l.a === "haut") e.high = true;
      if (l.a === "bas") e.high = false;
      e.reste = l.a === "attente" ? e.ms / 1000 : PAUSE_LIGNE;
      afficherCode();
      circuit();
      msg.textContent = `Ligne ${e.pc + 1} : ${l.x}`;
    }
    function reset() {
      e.pc = -1; e.high = false; e.sortie = false; e.reste = 0; e.pts = []; e.t = 0;
      afficherCode(); circuit();
      msg.textContent = "La carte vient de démarrer. Clique sur « Lancer » ou avance ligne par ligne.";
    }
    boucle((dt) => {
      if (e.joue) {
        e.reste -= dt;
        if (e.reste <= 0) executer();
      }
      if (e.joue || e.pts.length === 0) {
        e.t += e.joue ? dt : 0;
        e.pts.push([e.t, e.high ? u : 0]);
        while (e.pts.length > 2 && e.pts[0][0] < e.t - TW) e.pts.shift();
        const X = (t) => 50 + (240 * (t - e.t + TW)) / TW;
        const Y = (v) => 225 - (50 * v) / 5;
        svg.querySelector('[data-role="trace"]').setAttribute("points", e.pts.map(([t, v]) => `${Math.max(50, X(t)).toFixed(1)},${Y(v).toFixed(1)}`).join(" "));
      }
    });
    cmd.querySelector('[data-role="play"]').addEventListener("click", (ev) => {
      e.joue = !e.joue;
      ev.target.textContent = e.joue ? "⏸ Pause" : "▶ Lancer";
      if (e.joue && e.pc < 0) executer();
    });
    cmd.querySelector('[data-role="pas"]').addEventListener("click", () => {
      if (e.joue) { e.joue = false; cmd.querySelector('[data-role="play"]').textContent = "▶ Lancer"; }
      const avant = e.prog[e.pc] && e.prog[e.pc].a === "attente" ? e.ms / 1000 : 0.05;
      e.t += avant; e.pts.push([e.t, e.high ? u : 0]);
      executer();
      e.pts.push([e.t, e.high ? u : 0]);
      while (e.pts.length > 2 && e.pts[0][0] < e.t - TW) e.pts.shift();
      const X = (t) => 50 + (240 * (t - e.t + TW)) / TW;
      const Y = (v) => 225 - (50 * v) / 5;
      svg.querySelector('[data-role="trace"]').setAttribute("points", e.pts.map(([t, v]) => `${Math.max(50, X(t)).toFixed(1)},${Y(v).toFixed(1)}`).join(" "));
    });
    cmd.querySelector('[data-role="reset"]').addEventListener("click", () => {
      e.joue = false; cmd.querySelector('[data-role="play"]').textContent = "▶ Lancer"; reset();
    });
    cmd.querySelectorAll("[data-ms]").forEach((b) => b.addEventListener("click", () => {
      e.ms = parseFloat(b.dataset.ms); e.prog = programme(e.ms); activer(cmd, "ms", e.ms); afficherCode();
    }));
    activer(cmd, "ms", e.ms);
    reset();
  }

  /* ---------- Démarrage ---------- */

  const SIMULATEURS = {
    circuit: simCircuit,
    eau: simEau,
    multimetre: simMultimetre,
    testeur: simTesteur,
    "code-couleur": simCodeCouleur,
    ohm: simOhm,
    "led-resistance": simLedResistance,
    "serie-parallele": simSerieParallele,
    potentiometre: simPotentiometre,
    diode: simDiode,
    seuil: simSeuil,
    "calcul-led": simCalculLed,
    detrompeur: simDetrompeur,
    rgb: simRgb,
    reservoir: simReservoir,
    courbe: simCourbe,
    "constante-rc": simConstanteRc,
    clignotant: simClignotant,
    transistor: simTransistor,
    gain: simGain,
    veilleuse: simVeilleuse,
    multivibrateur: simMultivibrateur,
    niveaux: simNiveaux,
    gpio: simGpio,
    "limite-broche": simLimiteBroche,
    blink: simBlink,
  };

  /*
   * Les simulateurs des modules 2 à 6 exposent leur état (c.etat). On prévient la
   * page à chaque action et à chaque changement du message, pour les parcours.
   */
  const SIGNAL_MAISON = ["circuit", "eau", "multimetre", "testeur"];
  function suivre(c, nom) {
    const msg = c.querySelector(".sim-message");
    let prevu = false;
    const envoyer = () => {
      if (prevu) return;
      prevu = true;
      Promise.resolve().then(() => {
        prevu = false;
        const etat = c.etat ? JSON.parse(JSON.stringify(c.etat, (k, v) => (Array.isArray(v) && v.length > 20 ? undefined : v))) : {};
        signaler(c, Object.assign({ sim: nom }, etat, { message: msg ? msg.textContent : "" }));
      });
    };
    ["click", "input", "change"].forEach((t) => c.addEventListener(t, envoyer));
    if (msg) new MutationObserver(envoyer).observe(msg, { childList: true, characterData: true, subtree: true });
    envoyer();
  }

  function lancer(hote) {
    const nom = hote.dataset.sim;
    const f = SIMULATEURS[nom];
    if (!f) return;
    const suivant = hote.nextSibling, parent = hote.parentNode;
    f(hote);
    const c = suivant ? suivant.previousSibling : parent.lastChild;
    if (c && c.classList && c.classList.contains("sim-cadre") && !SIGNAL_MAISON.includes(nom)) suivre(c, nom);
  }

  let demarre = false;
  function demarrer() {
    demarre = true;
    document.querySelectorAll("div.sim[data-sim]").forEach(lancer);
  }

  /*
   * Les outils partagés avec les autres fichiers de simulateurs (logique.js, pour la
   * deuxième partie du parcours). CircuitsSim.ajouter(nom, fonction) déclare un
   * simulateur de plus : il démarre comme les autres, et prévient les parcours de la
   * même façon (c.etat + message).
   */
  window.CircuitsSim = {
    el, fmt, fmtCourt, mA, ohms, bip, cadre, signaler, boucle, fluxer,
    PILE, LEDS, dessinLed, eclairerLed, dessinResistance, dessinNpn, boutonsChoix, activer,
    ajouter(nom, f) {
      SIMULATEURS[nom] = f;
      if (demarre) document.querySelectorAll(`div.sim[data-sim="${nom}"]`).forEach(lancer);
    },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", demarrer);
  } else {
    demarrer();
  }
})();
