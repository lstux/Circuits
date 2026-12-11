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
    }

    cmd.querySelectorAll("[data-id]").forEach((b) =>
      b.addEventListener("click", () => tester(MATIERES.find((m) => m.id === b.dataset.id)))
    );
    eclairer(svg, 0);
    animerCourant(svg, 0, false);
    msg.textContent = "Les pinces A et B ne se touchent pas : le circuit est ouvert.";
  }

  /* ---------- Démarrage ---------- */

  const SIMULATEURS = {
    circuit: simCircuit,
    eau: simEau,
    multimetre: simMultimetre,
    testeur: simTesteur,
  };

  function demarrer() {
    document.querySelectorAll("div.sim[data-sim]").forEach((hote) => {
      const f = SIMULATEURS[hote.dataset.sim];
      if (f) f(hote);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", demarrer);
  } else {
    demarrer();
  }
})();
