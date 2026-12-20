/**
 * accueil.js : la page d'accueil qui suit ta progression (inspirée de la carte de Slovingo).
 *
 * Ce que fait ce fichier, seulement sur la page d'accueil :
 *   - le bouton principal du bandeau (a.accueil-commencer) devient « Reprendre » : il ramène
 *     à la dernière fiche ouverte si elle n'est pas finie, sinon à la fiche suivante ;
 *   - <div class="accueil-tableau"></div> : le renard ou la hase t'accueillent (duo choisi
 *     dans les Réglages, voir duo.js), avec tes chiffres : fiches réussies, badges, fiches
 *     commencées, et une jauge pour tout le parcours ;
 *   - <div class="accueil-parcours"> … cartes des modules … </div> : remplacé par la carte du
 *     parcours, un chemin qui serpente de module en module, avec une jauge par module, le
 *     badge, la liste des fiches (✓ réussie, • commencée) et le duo posé là où tu en es.
 *     Les cartes Markdown d'origine servent de secours sans JavaScript ; on leur reprend
 *     l'icône et la petite description de chaque module ;
 *   - <div class="accueil-badges"></div> : les 11 badges, en gris tant qu'ils ne sont pas gagnés.
 *
 * Les données :
 *   - la liste des modules et des fiches : assets/parcours.json, écrit au build par
 *     hooks/parcours.py à partir de la navigation (rien à tenir à jour à la main) ;
 *   - la progression : celle de parcours.js (localStorage, clé circuits.progression.v1),
 *     lue par window.CircuitsProgression. Une fiche ouverte est « commencée », une fiche
 *     dont on a atteint la dernière étape est « réussie ». Rien n'est envoyé nulle part.
 */
(function () {
  "use strict";

  const PARTIES = {
    1: "Partie 1 · De la pile au Blink",
    7: "Partie 2 · Du transistor au processeur",
  };

  /* Les bulles d'accueil, selon où tu en es et le duo choisi.
     {fiche} : la fiche où l'on va, {avant} : la dernière réussie. */
  const BULLES = {
    nouveau: {
      qui: "hase", pose: "hase-salut",
      kids: "salut ! Le renard et moi, on débute en électronique, comme toi. On commence avec une pile et une ampoule, et à la fin on saura comment une carte fait clignoter une LED. Tu viens ?",
      friends: "salut. Le renard dit que l'électronique, c'est facile. Moi, je dis qu'on va se tromper souvent avant de faire clignoter une LED. Tant mieux, c'est comme ça qu'on apprend. On commence par le module 1 ?",
      "sk-fr": "bonjour ! Le renard a promis aux enfants de tout leur expliquer, de la pile jusqu'au processeur. Il ne sait pas par où commencer. Moi si : par le module 1.",
    },
    reprendre: {
      qui: "renard", pose: "renard-salut",
      kids: "te revoilà ! On s'était arrêtés au milieu de « {fiche} ». On continue ensemble ?",
      friends: "ah, te revoilà. On en était à « {fiche} ». La hase prétend que j'avais déjà tout compris. On reprend quand même, par prudence.",
      "sk-fr": "te revoilà ! Les enfants m'ont réclamé la suite toute la semaine. On en était à « {fiche} ».",
    },
    suite: {
      qui: "renard", pose: "renard-fier",
      kids: "la dernière fois, on a réussi « {avant} ». Prochaine étape : « {fiche} ». On y va ?",
      friends: "« {avant} », c'est dans la poche. Prochaine étape : « {fiche} ». Je sens que je vais encore griller un truc.",
      "sk-fr": "« {avant} », c'est fait, et j'ai presque tout compris. Prochaine étape : « {fiche} ».",
    },
    fini: {
      qui: "hase", pose: "hase-fiere",
      kids: "on a tout fini, les 11 modules ! De la pile jusqu'à la Pico, on sait ce qui se passe dans chaque fil. Tu peux tout revoir, ou inventer tes propres circuits dans le bac à sable.",
      friends: "onze modules. Même le renard a fini par comprendre le processeur. Il reste le bac à sable pour tout casser… pardon, pour expérimenter.",
      "sk-fr": "tout est fini ! Les enfants savent comment marche la Pico. Le renard aussi, je crois. Le bac à sable est là pour la suite.",
    },
  };

  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function echapper(t) {
    return String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  function pluriel(n, mot) { return `${n} ${mot}${n > 1 ? "s" : ""}`; }

  /* La racine du site, déduite de l'adresse de ce script (marche à toute profondeur). */
  function racine() {
    const s = document.querySelector('script[src*="assets/js/accueil.js"]');
    return s ? s.src.replace(/assets\/js\/accueil\.js.*$/, "") : new URL("./", document.baseURI).href;
  }

  function lireProgression() {
    if (window.CircuitsProgression) return window.CircuitsProgression.lire();
    return { fiches: {}, badges: {} };
  }

  function jeu() { return window.CircuitsDuo ? window.CircuitsDuo.jeu() : "kids"; }
  function image(pose) {
    return window.CircuitsDuo ? window.CircuitsDuo.image(pose) : racine() + "assets/mascottes/" + pose + ".webp";
  }

  /** « 2.3 · LED et résistance », ou « Bilan du module 2 ». */
  function nomFiche(f, m) {
    return f.bilan ? `Bilan du module ${m.n}` : `${f.id} · ${f.titre}`;
  }

  /* ---------- Où en est-on ? ---------- */

  function etat(data, prog) {
    const ordre = [];
    data.modules.forEach((m) => m.fiches.forEach((f) => ordre.push({ f, m })));
    const fini = (id) => !!(prog.fiches[id] && prog.fiches[id].fini);
    const commence = (id) => !!prog.fiches[id];
    const reussies = ordre.filter((x) => fini(x.f.id)).length;
    const commencees = ordre.filter((x) => commence(x.f.id) && !fini(x.f.id)).length;
    const badges = data.modules.filter((m) => prog.badges[m.n]).length;

    let mode = "nouveau";
    let cible = null;
    let avant = null;
    const d = prog.derniere;
    const iD = d ? ordre.findIndex((x) => x.f.id === d.fiche) : -1;
    if (reussies === ordre.length && ordre.length) {
      mode = "fini";
    } else if (iD >= 0 && !fini(d.fiche)) {
      mode = "reprendre";
      cible = ordre[iD];
    } else if (iD >= 0 || reussies || commencees) {
      /* La dernière fiche est réussie (ou progression d'avant cette page) : la suivante pas finie. */
      const depart = iD >= 0 ? iD : 0;
      cible = ordre.slice(depart + 1).concat(ordre.slice(0, depart + 1)).find((x) => !fini(x.f.id));
      avant = iD >= 0 ? ordre[iD] : ordre.filter((x) => fini(x.f.id)).pop() || null;
      mode = avant ? "suite" : "reprendre";
    }
    return { ordre, fini, commence, reussies, commencees, badges, mode, cible, avant };
  }

  /* ---------- Le bouton « Reprendre » du bandeau ---------- */

  function majBouton(e, base) {
    document.querySelectorAll("a.accueil-commencer").forEach((a) => {
      if (e.mode === "nouveau") return;
      if (e.mode === "fini") {
        a.href = base + "bac-a-sable/";
        a.textContent = "🧪 Le bac à sable";
        return;
      }
      a.href = base + e.cible.f.url;
      a.textContent = `▶ ${e.mode === "reprendre" ? "Reprendre" : "Continuer"} : ${nomFiche(e.cible.f, e.cible.m)}`;
      a.title = `Module ${e.cible.m.n} · ${e.cible.m.titre}`;
    });
    /* Le bac à sable a déjà son bouton : pas de doublon quand tout est fini. */
    if (e.mode === "fini") document.querySelectorAll(".circuits-hero a.accueil-bac").forEach((a) => { a.hidden = true; });
  }

  /* ---------- Le tableau de bord : la bulle et les chiffres ---------- */

  function remplirTableau(boite, data, e) {
    const b = BULLES[e.mode];
    const texte = (b[jeu()] || b.kids)
      .replace("{fiche}", e.cible ? echapper(e.cible.f.titre) : "")
      .replace("{avant}", e.avant ? echapper(e.avant.f.bilan ? `Bilan du module ${e.avant.m.n}` : e.avant.f.titre) : "");
    const nom = b.qui === "hase" ? "La hase" : "Le renard";
    const total = e.ordre.length;
    const pct = total ? Math.round((100 * e.reussies) / total) : 0;
    boite.innerHTML = `
      <div class="bulle ${b.qui}">
        <p><img src="${image(b.pose)}" alt="${nom}"></p>
        <p><strong>${nom}</strong> : ${texte}</p>
      </div>
      <div class="accueil-chiffres">
        <div><strong>${e.reussies}</strong><span>${e.reussies > 1 ? "fiches réussies" : "fiche réussie"} sur ${total}</span></div>
        <div><strong>${e.badges}</strong><span>${e.badges > 1 ? "badges gagnés" : "badge gagné"} sur ${data.modules.length}</span></div>
        <div><strong>${e.commencees}</strong><span>${e.commencees > 1 ? "fiches commencées" : "fiche commencée"}</span></div>
      </div>
      <div class="accueil-jauge-globale">
        <div class="parcours-jauge" role="progressbar" aria-label="Tout le parcours" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
        <span>${pct} % du parcours</span>
      </div>`;
  }

  /* ---------- La carte du parcours ---------- */

  /* L'icône et la description de chaque module, reprises des cartes Markdown de secours. */
  function infosSecours(secours, base) {
    const infos = {};
    secours.querySelectorAll("li").forEach((li) => {
      const a = li.querySelector('a[href*="module-"]');
      if (!a) return;
      const m = new URL(a.getAttribute("href"), location.href).pathname.match(/module-(\d+)\//);
      if (!m) return;
      const icone = li.querySelector(".twemoji");
      const ps = Array.from(li.querySelectorAll("p")).filter((p) => !p.querySelector("a, strong"));
      infos[m[1]] = { icone: icone ? icone.innerHTML : "", texte: ps.length ? ps[0].textContent.trim() : "" };
    });
    return infos;
  }

  function construireCarte(boite, data, e, base) {
    const infos = infosSecours(boite, base);
    const ici = e.cible ? e.cible.m.n : (e.mode === "nouveau" ? data.modules[0].n : null);
    const ol = el("ol", "carte-etapes");
    let cote = 0;
    data.modules.forEach((m) => {
      if (PARTIES[m.n]) ol.appendChild(el("li", "carte-partie", echapper(PARTIES[m.n])));
      const faites = m.fiches.filter((f) => e.fini(f.id)).length;
      const commencees = m.fiches.filter((f) => e.commence(f.id) && !e.fini(f.id)).length;
      const pct = m.fiches.length ? Math.round((100 * faites) / m.fiches.length) : 0;
      const badge = !!lireProgression().badges[m.n];
      const classe = badge || faites === m.fiches.length ? "fini" : m.n === ici ? "ici" : faites || commencees ? "encours" : "avenir";
      const info = infos[m.n] || {};
      const li = el("li", `carte-module etat-${classe} ${cote++ % 2 ? "droite" : "gauche"}`);
      li.style.setProperty("--pct", pct);

      const suivante = m.fiches.find((f) => !e.fini(f.id));
      const lien = e.cible && e.cible.m === m ? e.cible.f : null;
      const go = lien
        ? { url: lien.url, texte: e.mode === "reprendre" ? "Reprendre →" : "Continuer →" }
        : faites === m.fiches.length ? { url: m.url, texte: "Revoir le module" }
        : faites || commencees ? { url: (suivante || m.fiches[0]).url, texte: "Continuer →" }
        : { url: m.url, texte: "C'est parti →" };

      const fiches = m.fiches.map((f) => {
        const st = e.fini(f.id) ? "fait" : e.commence(f.id) ? "lu" : "";
        const titre = st === "fait" ? "réussie" : st === "lu" ? "commencée" : "pas encore ouverte";
        return `<li class="${st}"><a href="${base + f.url}" title="${titre}">${echapper(nomFiche(f, m))}</a></li>`;
      }).join("");

      li.innerHTML = `
        <a class="carte-pastille" href="${base + m.url}" aria-label="Module ${m.n} · ${echapper(m.titre)} : ${pct} %">
          <span class="carte-icone" aria-hidden="true">${info.icone || ""}</span>
          <span class="carte-num">${badge ? "★" : m.n}</span>
        </a>
        <div class="carte-boite">
          <a class="carte-titre" href="${base + m.url}"><span>Module ${m.n}</span> ${echapper(m.titre)}</a>
          ${info.texte ? `<p class="carte-texte">${echapper(info.texte)}</p>` : ""}
          <div class="carte-avance">
            <div class="parcours-jauge" role="progressbar" aria-label="Module ${m.n}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
            <span>${faites} / ${m.fiches.length}</span>
          </div>
          <p class="carte-etat">${badge ? `🏅 Badge « ${echapper(m.badge || "")} » gagné` : faites ? pluriel(faites, "fiche") + (faites > 1 ? " réussies" : " réussie") + (commencees ? `, ${commencees} en cours` : "") : commencees ? `${pluriel(commencees, "fiche")} en cours` : `À gagner : badge « ${echapper(m.badge || "")} »`}</p>
          <details class="carte-fiches"><summary>Les fiches</summary><ul>${fiches}</ul></details>
          <a class="carte-go md-button${classe === "ici" ? " md-button--primary" : ""}" href="${base + go.url}">${go.texte}</a>
        </div>`;
      if (classe === "ici") {
        const duo = el("img", "carte-duo");
        duo.src = image("duo");
        duo.alt = "Le renard et la hase : vous en êtes là";
        li.appendChild(duo);
      }
      ol.appendChild(li);
    });

    const carte = el("div", "carte-parcours");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "carte-chemin");
    svg.setAttribute("aria-hidden", "true");
    carte.append(svg, ol);
    boite.replaceWith(carte);
    tracerChemin(carte);
    if ("ResizeObserver" in window) new ResizeObserver(() => tracerChemin(carte)).observe(carte);
  }

  /* Le chemin qui relie les pastilles : plein jusqu'aux modules commencés, en pointillés ensuite. */
  function tracerChemin(carte) {
    const svg = carte.querySelector(".carte-chemin");
    const r = carte.getBoundingClientRect();
    if (!r.width) return;
    svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
    svg.setAttribute("width", r.width);
    svg.setAttribute("height", r.height);
    const points = Array.from(carte.querySelectorAll(".carte-module")).map((li) => {
      const p = li.querySelector(".carte-pastille").getBoundingClientRect();
      return { x: p.left + p.width / 2 - r.left, y: p.top + p.height / 2 - r.top, fait: !li.classList.contains("etat-avenir") };
    });
    let html = "";
    for (let k = 1; k < points.length; k++) {
      const a = points[k - 1];
      const b = points[k];
      const my = (a.y + b.y) / 2;
      const d = `M${a.x},${a.y} C${a.x},${my} ${b.x},${my} ${b.x},${b.y}`;
      html += `<path class="${b.fait ? "fait" : ""}" d="${d}"/>`;
    }
    svg.innerHTML = html;
  }

  /* ---------- Les badges ---------- */

  function remplirBadges(boite, data, base) {
    const prog = lireProgression();
    boite.innerHTML = data.modules.map((m) => {
      const b = prog.badges[m.n];
      const quand = b && b.date ? ` le ${new Date(b.date).toLocaleDateString("fr-FR")}` : "";
      return `<a class="accueil-badge${b ? " gagne" : ""}" href="${base + m.url}" title="${b ? "Gagné" + quand : "Termine le module " + m.n + " pour le gagner"}">
        <img src="${m.image ? base + m.image : image("duo")}" alt="" loading="lazy">
        <strong>${echapper(m.badge || "Module " + m.n)}</strong>
        <span>Module ${m.n}${b ? " · gagné" : ""}</span>
      </a>`;
    }).join("");
  }

  /* ---------- C'est parti ---------- */

  function demarrer() {
    const tableau = document.querySelector(".accueil-tableau");
    const parcours = document.querySelector(".accueil-parcours");
    const badges = document.querySelector(".accueil-badges");
    if (!tableau && !parcours && !badges) return;
    const base = racine();
    fetch(base + "assets/parcours.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        if (!data.modules || !data.modules.length) return;
        const e = etat(data, lireProgression());
        majBouton(e, base);
        if (e.mode !== "nouveau") document.documentElement.classList.add("accueil-revenant");
        if (tableau) {
          remplirTableau(tableau, data, e);
          document.addEventListener("circuits:duo", () => remplirTableau(tableau, data, e));
        }
        if (parcours) construireCarte(parcours, data, e, base);
        if (badges) remplirBadges(badges, data, base);
        document.documentElement.classList.add("accueil-pret");
      })
      .catch((err) => console.warn("[Circuits] parcours.json :", err));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
