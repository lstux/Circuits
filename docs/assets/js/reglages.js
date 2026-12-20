/**
 * reglages.js : la page Réglages (thème clair/sombre, animations).
 *
 * Le choix du duo de personnages est dans duo.js (bloc .choix-duo).
 *
 *   <div class="reglage-theme"></div>  trois boutons : comme l'appareil, clair, sombre.
 *       Ils pilotent le sélecteur de thème de Material (les boutons radio __palette_N du
 *       bandeau), dans l'ordre de theme.palette de mkdocs.yml : 0 auto, 1 clair, 2 sombre.
 *   <div class="reglage-calme"></div>  une case « moins d'animations », gardée dans
 *       localStorage (circuits.calme) et posée sur <html data-calme="1"> (voir main.html).
 *       Le CSS coupe alors les animations et les transitions, comme le fait déjà
 *       prefers-reduced-motion quand l'appareil le demande.
 *   <div class="reglage-progression"></div>  le bouton qui efface la progression (fiches,
 *       badges, dernière fiche ouverte), en deux temps pour éviter un clic malheureux.
 *       Le niveau choisi (Je découvre…) est gardé. Voir CircuitsProgression dans parcours.js.
 */
(function () {
  "use strict";

  const THEMES = [
    { n: 0, nom: "Comme l'appareil", icone: "🖥️" },
    { n: 1, nom: "Clair", icone: "☀️" },
    { n: 2, nom: "Sombre", icone: "🌙" },
  ];

  function themeActuel() {
    /* Material garde le choix sous __palette (index dans theme.palette) ; les boutons radio
       du bandeau ne sont pas encore cochés quand cette page se remplit. */
    try {
      const pal = window.__md_get && window.__md_get("__palette");
      if (pal && typeof pal.index === "number") return pal.index;
    } catch (e) { /* rien */ }
    const coche = document.querySelector('input[name="__palette"]:checked');
    return coche ? parseInt(coche.id.replace("__palette_", ""), 10) : 0;
  }

  function remplirTheme() {
    document.querySelectorAll(".reglage-theme").forEach(function (boite) {
      if (!document.getElementById("__palette_0")) { boite.textContent = "Le thème se règle avec le bouton du bandeau."; return; }
      boite.setAttribute("role", "radiogroup");
      boite.setAttribute("aria-label", "Thème");
      THEMES.forEach(function (t) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "reglage-bouton";
        b.textContent = t.icone + " " + t.nom;
        b.setAttribute("role", "radio");
        b.addEventListener("click", function () {
          const input = document.getElementById("__palette_" + t.n);
          if (input) input.click();
          setTimeout(majTheme, 50);
        });
        b.dataset.n = t.n;
        boite.appendChild(b);
      });
    });
    majTheme();
  }

  function majTheme() {
    const n = themeActuel();
    document.querySelectorAll(".reglage-theme .reglage-bouton").forEach(function (b) {
      const actif = parseInt(b.dataset.n, 10) === n;
      b.classList.toggle("actif", actif);
      b.setAttribute("aria-checked", actif ? "true" : "false");
    });
  }

  function remplirCalme() {
    document.querySelectorAll(".reglage-calme").forEach(function (boite) {
      const label = document.createElement("label");
      label.className = "reglage-case";
      const c = document.createElement("input");
      c.type = "checkbox";
      c.checked = document.documentElement.dataset.calme === "1";
      c.addEventListener("change", function () {
        try {
          if (c.checked) localStorage.setItem("circuits.calme", "1");
          else localStorage.removeItem("circuits.calme");
        } catch (e) { /* tant pis */ }
        if (c.checked) document.documentElement.dataset.calme = "1";
        else delete document.documentElement.dataset.calme;
      });
      label.append(c, document.createTextNode(" Moins d'animations (les électrons et les voyants ne bougent plus)"));
      boite.appendChild(label);
    });
  }

  function remplirProgression() {
    document.querySelectorAll(".reglage-progression").forEach(function (boite) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "reglage-bouton";
      const msg = document.createElement("span");
      msg.className = "reglage-message";
      msg.setAttribute("aria-live", "polite");
      let sur = false;
      function etat() {
        b.textContent = sur ? "Oui, tout effacer" : "🧹 Effacer ma progression";
        b.classList.toggle("danger", sur);
      }
      b.addEventListener("click", function () {
        if (!sur) { sur = true; msg.textContent = "Sûr ? Les fiches réussies et les badges seront perdus."; etat(); return; }
        if (window.CircuitsProgression) window.CircuitsProgression.effacer();
        sur = false;
        msg.textContent = "C'est fait : on repart de zéro.";
        etat();
      });
      etat();
      boite.append(b, msg);
    });
  }

  function init() {
    remplirTheme();
    remplirCalme();
    remplirProgression();
    /* Le bouton du bandeau change aussi le thème : on suit. */
    document.querySelectorAll('input[name="__palette"]').forEach(function (i) {
      i.addEventListener("change", function () { setTimeout(majTheme, 0); });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
