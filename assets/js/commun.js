/* =========================================================
   Commun à toutes les pages : textes FR/EN, bandeau, menu,
   langue, pied de page et mentions légales.
   ========================================================= */

const CONTACTS = {
  mail: "candy.mollier@icloud.com",
  linkedin: "https://www.linkedin.com/in/candy-mollier/",
  github: "https://github.com/Candyavec1y",
  instagram: "" // à compléter : l'icône s'affiche dès qu'un lien est renseigné
};

const PAGES = [
  { id: "sites",    fichier: "sites.html",    fr: "Sites",    en: "Websites",  descFr: "Sites web et outils numériques",                   descEn: "Websites and digital tools" },
  { id: "papiers",  fichier: "papiers.html",  fr: "Papiers",  en: "Papers",    descFr: "Essais sociologiques et rapports",                 descEn: "Sociological essays and reports" },
  { id: "photos",   fichier: "photos.html",   fr: "Photos",   en: "Photos",    descFr: "Photographie",                                     descEn: "Photography" },
  { id: "design",   fichier: "design.html",   fr: "Design",   en: "Design",    descFr: "Design graphique",                                 descEn: "Graphic design" },
  { id: "live-art", fichier: "live-art.html", fr: "Live art", en: "Live art",  descFr: "Contributions au théâtre et au spectacle vivant",  descEn: "Contributions to theatre and live performance" },
  { id: "meca",     fichier: "meca.html",     fr: "Méca",     en: "Mechanics", descFr: "Projets de mécanique et de biomécanique",          descEn: "Mechanical and biomechanical engineering projects" }
];

const TEXTES = {
  fr: {
    "aria.menu": "Ouvrir le menu des pages",
    "aria.jeu": "Mode jeu",
    "aria.langue": "Switch to English",
    "aria.accueil": "Retour à l'accueil",
    "aria.mail": "M'écrire un e-mail",
    "aria.linkedin": "Mon profil LinkedIn",
    "aria.github": "Mon profil GitHub",
    "aria.instagram": "Mon Instagram",
    "frise.titre": "Parcours",
    "frise.tout": "Tout afficher",
    "frise.gauche": "Faire défiler vers le passé",
    "frise.droite": "Faire défiler vers le futur",
    "cat.formation": "Formation",
    "cat.experience": "Expériences",
    "cat.stage": "Stage",
    "cat.projets": "Projets",
    "cat.associatif": "Associatif",
    "pages.titre": "Travaux",
    "pied.mentions": "Mentions légales",
    "mentions.titre": "Mentions légales",
    "mentions.editrice.t": "Éditrice",
    "mentions.editrice": "Candy Mollier, élève ingénieure à Centrale Lille. Contact : candy.mollier@icloud.com",
    "mentions.hebergement.t": "Hébergement",
    "mentions.hebergement": "GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.",
    "mentions.propriete.t": "Propriété intellectuelle",
    "mentions.propriete": "Les dessins, textes, photographies et la police manuscrite de ce site sont la propriété de Candy Mollier. Toute reproduction sans autorisation est interdite.",
    "mentions.donnees.t": "Données personnelles",
    "mentions.donnees": "Ce site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience. Seul votre choix de langue est enregistré dans votre navigateur. L'hébergeur peut conserver des données techniques de connexion (adresse IP) pour la sécurité du service.",
    "fermer": "Fermer",
    "carnet.ouvrir": "Ouvrir le carnet à dessin",
    "carnet.titre": "Carnet à dessin",
    "carnet.couverture": "Carnet de croquis",
    "carnet.fin": "Fin",
    "carnet.prec": "← Précédente",
    "carnet.suiv": "Suivante →",
    "jeu.titre": "Saute, étoile !",
    "jeu.aide": "← → pour bouger · Entrée pour rejouer",
    "jeu.debut": "Entrée ou clic pour jouer",
    "jeu.perdu": "Perdu !",
    "jeu.score": "Score",
    "jeu.record": "Record"
  },
  en: {
    "aria.menu": "Open the pages menu",
    "aria.jeu": "Game mode",
    "aria.langue": "Passer en français",
    "aria.accueil": "Back to the home page",
    "aria.mail": "Send me an email",
    "aria.linkedin": "My LinkedIn profile",
    "aria.github": "My GitHub profile",
    "aria.instagram": "My Instagram",
    "frise.titre": "Background",
    "frise.tout": "Show all",
    "frise.gauche": "Scroll back in time",
    "frise.droite": "Scroll forward in time",
    "cat.formation": "Education",
    "cat.experience": "Work experience",
    "cat.stage": "Internship",
    "cat.projets": "Projects",
    "cat.associatif": "Student societies",
    "pages.titre": "Work",
    "pied.mentions": "Legal notice",
    "mentions.titre": "Legal notice",
    "mentions.editrice.t": "Publisher",
    "mentions.editrice": "Candy Mollier, engineering student at Centrale Lille. Contact: candy.mollier@icloud.com",
    "mentions.hebergement.t": "Hosting",
    "mentions.hebergement": "GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.",
    "mentions.propriete.t": "Intellectual property",
    "mentions.propriete": "The drawings, texts, photographs and handwritten typeface on this website belong to Candy Mollier. Any reproduction without permission is prohibited.",
    "mentions.donnees.t": "Personal data",
    "mentions.donnees": "This website sets no cookies and uses no analytics. Only your language choice is stored in your browser. The host may keep technical connection data (IP address) for security purposes.",
    "fermer": "Close",
    "carnet.ouvrir": "Open the sketchbook",
    "carnet.titre": "Sketchbook",
    "carnet.couverture": "Sketchbook",
    "carnet.fin": "The end",
    "carnet.prec": "← Previous",
    "carnet.suiv": "Next →",
    "jeu.titre": "Jump, star!",
    "jeu.aide": "← → to move · Enter to restart",
    "jeu.debut": "Press Enter or click to play",
    "jeu.perdu": "Game over!",
    "jeu.score": "Score",
    "jeu.record": "Best"
  }
};

/* ---------- Langue ---------- */

function langue() {
  const l = localStorage.getItem("langue");
  return l === "en" ? "en" : "fr";
}
function t(cle) { return TEXTES[langue()][cle] ?? TEXTES.fr[cle] ?? cle; }

function appliquerLangue() {
  const l = langue();
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-page-nom]").forEach(el => {
    const p = PAGES.find(p => p.id === el.dataset.pageNom); el.textContent = p[l];
  });
  document.querySelectorAll("[data-page-desc]").forEach(el => {
    const p = PAGES.find(p => p.id === el.dataset.pageDesc); el.textContent = l === "en" ? p.descEn : p.descFr;
  });
  document.querySelectorAll(".btn-langue span").forEach(s => s.setAttribute("aria-current", s.dataset.l === l ? "true" : "false"));
  const titrePage = document.body.dataset.titre;
  if (titrePage) {
    const p = PAGES.find(p => p.id === titrePage);
    document.title = `${p[l]} — Candy Mollier`;
  }
  document.dispatchEvent(new CustomEvent("langchange", { detail: l }));
}

function basculerLangue() {
  localStorage.setItem("langue", langue() === "fr" ? "en" : "fr");
  appliquerLangue();
}

/* ---------- Icônes ---------- */

const ICONES = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  manette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8h10a5 5 0 0 1 4.6 6.9l-.6 1.4a2.6 2.6 0 0 1-4.3.7L15 15H9l-1.7 2a2.6 2.6 0 0 1-4.3-.7l-.6-1.4A5 5 0 0 1 7 8z"/><path d="M7.5 10.5v3M6 12h3"/><circle cx="15.5" cy="11" r=".6" fill="currentColor"/><circle cx="17.5" cy="13" r=".6" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/></svg>'
};

/* ---------- Bandeau ---------- */

function construireEntete({ accueil }) {
  const liens = [
    ["mail", "mailto:" + CONTACTS.mail],
    ["linkedin", CONTACTS.linkedin],
    ["github", CONTACTS.github],
    ["instagram", CONTACTS.instagram]
  ].filter(([, url]) => url && url !== "mailto:");

  const entete = document.createElement("header");
  entete.className = "entete" + (accueil ? "" : " toujours-compact");
  entete.innerHTML = `
    <div class="entete-barre">
      <button class="btn-icone btn-menu" aria-expanded="false" aria-controls="menu-pages" data-i18n-aria="aria.menu">${ICONES.menu}</button>
      ${accueil ? `<button class="btn-icone btn-jeu" aria-pressed="false" data-i18n-aria="aria.jeu">${ICONES.manette}</button>` : ""}
      <button class="btn-langue" data-i18n-aria="aria.langue"><span data-l="fr">FR</span> / <span data-l="en">EN</span></button>
    </div>
    <ul class="menu" id="menu-pages" hidden>
      ${PAGES.map(p => `<li><a href="${p.fichier}" data-page-nom="${p.id}"></a></li>`).join("")}
    </ul>
    <div class="entete-nom">
      <ul class="contacts">
        ${liens.map(([nom, url]) => `<li><a href="${url}" ${nom === "mail" ? "" : 'target="_blank" rel="noopener"'} data-i18n-aria="aria.${nom}">${ICONES[nom]}</a></li>`).join("")}
      </ul>
      <h1><a href="index.html" data-i18n-aria="aria.accueil"><span>Candy</span><span>Mollier</span></a></h1>
    </div>`;
  document.body.prepend(entete);

  const decalage = document.createElement("div");
  decalage.className = "decalage-entete";
  entete.after(decalage);

  // Rétrécissement au défilement
  if (accueil) {
    const maj = () => entete.classList.toggle("compact", window.scrollY > 60);
    window.addEventListener("scroll", maj, { passive: true });
    maj();
  }

  // Menu déroulant
  const btnMenu = entete.querySelector(".btn-menu");
  const menu = entete.querySelector(".menu");
  const fermerMenu = () => { menu.hidden = true; btnMenu.setAttribute("aria-expanded", "false"); };
  btnMenu.addEventListener("click", e => {
    e.stopPropagation();
    const ouvrir = menu.hidden;
    menu.hidden = !ouvrir;
    btnMenu.setAttribute("aria-expanded", String(ouvrir));
    if (ouvrir) menu.querySelector("a").focus();
  });
  document.addEventListener("click", e => { if (!menu.contains(e.target)) fermerMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { fermerMenu(); btnMenu.focus(); } });
  window.addEventListener("scroll", () => { if (accueil && window.scrollY <= 60) fermerMenu(); }, { passive: true });

  entete.querySelector(".btn-langue").addEventListener("click", basculerLangue);
}

/* ---------- Pied de page & mentions légales ---------- */

function construirePied() {
  const pied = document.createElement("footer");
  pied.className = "pied";
  pied.innerHTML = `
    <span>© 2026 Candy Mollier</span>
    <button type="button" class="btn-mentions" data-i18n="pied.mentions"></button>
    <dialog class="mentions" aria-labelledby="mentions-titre">
      <div class="mentions-corps">
        <button class="fermer" data-i18n-aria="fermer">×</button>
        <h2 id="mentions-titre" data-i18n="mentions.titre"></h2>
        ${["editrice", "hebergement", "propriete", "donnees"].map(k =>
          `<h3 data-i18n="mentions.${k}.t"></h3><p data-i18n="mentions.${k}"></p>`).join("")}
      </div>
    </dialog>`;
  document.body.append(pied);
  const dlg = pied.querySelector("dialog");
  pied.querySelector(".btn-mentions").addEventListener("click", () => dlg.showModal());
  dlg.querySelector(".fermer").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
}

/* ---------- Démarrage ---------- */

function initCommun({ accueil = false } = {}) {
  construireEntete({ accueil });
  construirePied();
  appliquerLangue();
}
