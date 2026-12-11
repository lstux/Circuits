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
