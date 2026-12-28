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

// Racine du site, pour que les liens marchent depuis n'importe quel dossier
const RACINE = new URL("../../", document.currentScript.src).href;

const PAGES = [
  { id: "sites",   dossier: "sites-et-logiciels/", fr: "Sites et logiciels", en: "Websites & software" },
  { id: "papiers", dossier: "papiers/",   fr: "Papiers",   en: "Papers" },
  { id: "meca",    dossier: "meca/",      fr: "Méca",      en: "Mechanics" },
  { id: "arts",    dossier: "arts/",      fr: "Arts",      en: "Arts" }
];

const TEXTES = {
  fr: {
    "aria.menu": "Ouvrir le menu des pages",
    "aria.jeu": "Mode jeu",
    "aria.langue": "Switch to English",
    "aria.nuit": "Mode nuit",
    "aria.accueil": "Retour à l'accueil",
    "aria.mail": "M'écrire un e-mail",
    "aria.linkedin": "Mon profil LinkedIn",
    "aria.github": "Mon profil GitHub",
    "aria.instagram": "Mon Instagram",
    "tapis.titre": "Mes projets préférés",
    "frise.titre": "À propos",
    "frise.tout": "Tout afficher",
    "frise.zoom": "Taille de la frise",
    "frise.gauche": "Faire défiler vers le passé",
    "frise.droite": "Faire défiler vers le futur",
    "cat.formation": "Formation",
    "cat.experience": "Expériences",
    "cat.projets": "Projets",
    "cat.associatif": "Associatif",
    "frise.projet": "Voir le projet →",
    "projet.client": "Client",
    "projet.contexte": "Contexte",
    "projet.role": "Mon rôle",
    "projet.technologies": "Technologies",
    "projet.site": "Voir le site",
    "projet.code": "Voir le code",
    "carnet.feuilleter": "Feuilleter le carnet",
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
    "mentions.donnees": "Ce site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience. Seuls votre choix de langue, le mode nuit et votre record au jeu sont enregistrés dans votre navigateur. L'hébergeur peut conserver des données techniques de connexion (adresse IP) pour la sécurité du service.",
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
    "aria.nuit": "Night mode",
    "aria.accueil": "Back to the home page",
    "aria.mail": "Send me an email",
    "aria.linkedin": "My LinkedIn profile",
    "aria.github": "My GitHub profile",
    "aria.instagram": "My Instagram",
    "tapis.titre": "My favourite projects",
    "frise.titre": "About",
    "frise.tout": "Show all",
    "frise.zoom": "Timeline size",
    "frise.gauche": "Scroll back in time",
    "frise.droite": "Scroll forward in time",
    "cat.formation": "Education",
    "cat.experience": "Work experience",
    "cat.projets": "Projects",
    "cat.associatif": "Student societies",
    "frise.projet": "View the project →",
    "projet.client": "Client",
    "projet.contexte": "Context",
    "projet.role": "My role",
    "projet.technologies": "Technologies",
    "projet.site": "Visit the site",
    "projet.code": "View the code",
    "carnet.feuilleter": "Leaf through the sketchbook",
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
    "mentions.donnees": "This website sets no cookies and uses no analytics. Only your language choice, night mode setting and game high score are stored in your browser. The host may keep technical connection data (IP address) for security purposes.",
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

/* ---------- Fichiers .txt (frise et projets) ---------- */

async function chargerTexte(chemin) {
  const r = await fetch(chemin, { cache: "no-cache" });
  if (!r.ok) throw new Error(`${chemin} : ${r.status}`);
  return r.text();
}

const CHAMPS = ["nom", "rubrique", "début", "fin", "place", "titre", "lieu", "texte", "logo", "client", "logo du client", "contexte", "mon rôle", "technologies", "lien du code", "lien du site", "captures", "projet", "image", "gauche", "haut", "largeur", "rotation"];

// « Clé : valeur », une fiche par « Nom ». Une valeur peut continuer sur les lignes suivantes ; # = commentaire.
function lireFiches(texte) {
  const fiches = [];
  let fiche = null, cle = null;
  texte.normalize("NFC").split(/\r?\n/).forEach(ligne => {
    if (ligne.trim().startsWith("#")) { cle = null; return; }
    const m = ligne.match(/^\s*([^:]+?)\s*:\s*(.*)$/);
    const k = m && m[1].toLowerCase();
    if (m && CHAMPS.includes(k.replace(/ anglais$/, ""))) {
      if (k === "nom") fiches.push(fiche = {});
      if (!fiche) return;
      cle = k; fiche[cle] = m[2];
    } else if (cle) fiche[cle] += "\n" + ligne.trim();
  });
  fiches.forEach(f => Object.keys(f).forEach(k => { f[k] = f[k].trim(); }));
  return fiches;
}

// Valeur dans la langue demandée, en français si la traduction manque
function champ(fiche, cle, l) { return (l === "en" && fiche[cle + " anglais"]) || fiche[cle] || ""; }

function simplifier(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }

function echapper(s) { return s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }

// « mars 2026 », « 03/2026 », « mi janvier 2026 », « en cours » → "2026-03", "2026-01-15"… ; null si illisible
const MOIS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];
function lireDate(texte) {
  const s = simplifier(texte || "");
  const ecrire = (a, m, j) => `${a}-${String(m).padStart(2, "0")}${j ? "-15" : ""}`;
  if (s === "en cours") { const d = new Date(); return ecrire(d.getFullYear(), d.getMonth() + 1); }
  let m = s.match(/^(\d{1,2})\/(\d{4})$/);
  if (m) return m[1] >= 1 && m[1] <= 12 ? ecrire(m[2], +m[1]) : null;
  m = s.match(/^(mi[ -])?([a-z]+) (\d{4})$/);
  const i = m ? MOIS.indexOf(m[2]) : -1;
  return i < 0 ? null : ecrire(m[3], i + 1, m[1]);
}

// Position d'une date en années décimales ("2026-02" → 2026,083) ; finIncluse : fin du mois ou du jour
function enAnnees(date, finIncluse = false) {
  const [a, m, j] = date.split("-").map(Number);
  const jours = new Date(a, m, 0).getDate();
  const dansMois = j ? (finIncluse ? j : j - 1) / jours : (finIncluse ? 1 : 0);
  return a + (m - 1 + dansMois) / 12;
}

// « sept. 2025 – févr. 2027 », ou un seul mois si le début et la fin tombent le même mois
function datesTexte(it) {
  const mois = d => {
    const [a, m] = d.split("-").map(Number);
    return new Date(a, m - 1, 1).toLocaleDateString(langue(), { month: "short", year: "numeric" });
  };
  const d = mois(it.debut), f = mois(it.fin);
  return d === f ? d : `${d} – ${f}`;
}

/* ---------- Icônes ---------- */

// mail, linkedin, github : dessinés à la main (sources/icones-contact.svg)
const ICONES = {
  lune: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.8 14.6A8.3 8.3 0 0 1 9.3 4.1a8.3 8.3 0 1 0 10.5 10.5z"/></svg>',
  drapeauFr: '<svg viewBox="0 0 30 20"><path fill="#fff" d="M0 0h30v20H0z"/><path fill="#1f3f94" d="M0 0h10v20H0z"/><path fill="#d8283a" d="M20 0h10v20H20z"/></svg>',
  drapeauEn: '<svg viewBox="0 0 30 20"><path fill="#1f3f94" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="M0 0l30 20M30 0L0 20"/><path stroke="#d8283a" stroke-width="1.6" d="M0 0l30 20M30 0L0 20"/><path stroke="#fff" stroke-width="6.6" d="M15 0v20M0 10h30"/><path stroke="#d8283a" stroke-width="4" d="M15 0v20M0 10h30"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  manette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8h10a5 5 0 0 1 4.6 6.9l-.6 1.4a2.6 2.6 0 0 1-4.3.7L15 15H9l-1.7 2a2.6 2.6 0 0 1-4.3-.7l-.6-1.4A5 5 0 0 1 7 8z"/><path d="M7.5 10.5v3M6 12h3"/><circle cx="15.5" cy="11" r=".6" fill="currentColor"/><circle cx="17.5" cy="13" r=".6" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 14.89 14.89"><path fill="currentColor" d="M8.53 1.33C8.43 1.36 8.17 1.38 7.95 1.39C7.74 1.4 7.43 1.42 7.28 1.44C7.12 1.45 6.9 1.48 6.77 1.49C6.65 1.5 6.26 1.56 5.9 1.62C4.65 1.84 4.25 1.9 3.93 1.91C3.75 1.91 3.54 1.94 3.45 1.97C3.37 2.01 3.2 2.02 3.08 2C2.64 1.92 1.86 2.16 2.08 2.3C2.14 2.34 2.14 2.36 2.09 2.39C2.06 2.41 1.96 2.34 1.86 2.24L1.7 2.06V2.27C1.7 2.49 1.56 2.62 1.47 2.48C1.44 2.43 1.37 2.42 1.25 2.45C1.09 2.48 1.07 2.5 1.09 2.66C1.11 2.88 1.28 2.94 1.35 2.76C1.39 2.64 1.39 2.64 1.49 2.75C1.61 2.88 1.57 2.98 1.39 2.98C1.32 2.98 1.23 3.02 1.19 3.06C1.15 3.11 1.09 3.15 1.06 3.15C0.94 3.15 0.7 3.62 0.5 4.22C0.33 4.72 0.3 4.88 0.32 5.2C0.33 5.41 0.35 5.97 0.38 6.43C0.4 6.92 0.45 7.38 0.5 7.52C0.55 7.66 0.59 8.01 0.6 8.31C0.61 8.6 0.64 8.9 0.67 8.96C0.71 9.02 0.76 9.28 0.79 9.52C0.9 10.31 1.05 10.92 1.18 11.09C1.95 12.09 2.36 12.52 2.56 12.52C2.61 12.52 2.66 12.54 2.67 12.57C2.69 12.6 2.81 12.64 2.94 12.66C3.06 12.68 3.33 12.79 3.54 12.91C3.82 13.07 4 13.14 4.28 13.17C4.48 13.19 4.74 13.24 4.87 13.29C5.23 13.42 5.64 13.48 6.75 13.55V13.55C7.79 13.63 8.83 13.62 10.11 13.53C10.8 13.49 11.97 13.34 12.13 13.27C12.18 13.25 12.34 13.22 12.5 13.19C12.65 13.16 12.98 13.09 13.23 13.02C13.47 12.96 13.76 12.88 13.87 12.86C14.15 12.78 14.33 12.62 14.47 12.34C14.58 12.12 14.59 11.98 14.59 11.44C14.59 9.83 14.54 8.72 14.46 8.51C14.42 8.38 14.33 7.94 14.27 7.52C14.2 7.11 14.11 6.58 14.06 6.35C14.02 6.11 13.94 5.67 13.89 5.36C13.84 5.06 13.75 4.69 13.68 4.55C13.61 4.41 13.53 4.18 13.51 4.03C13.33 2.82 12.64 1.72 11.97 1.6C11.86 1.58 11.7 1.53 11.62 1.49C11.45 1.4 8.8 1.27 8.53 1.33L8.53 1.33ZM9.49 2.47C10.12 2.47 10.75 2.5 10.93 2.55C11.17 2.61 11.21 2.64 11.22 2.79C11.23 2.92 11.2 2.97 11.08 3.04C10.98 3.1 10.85 3.26 10.76 3.44C10.68 3.62 10.5 3.84 10.33 3.98C10.17 4.12 9.96 4.37 9.85 4.53C9.75 4.7 9.6 4.87 9.52 4.92C9.45 4.97 9.37 5.06 9.35 5.13C9.28 5.34 9.1 5.56 8.98 5.56C8.91 5.56 8.85 5.62 8.81 5.73C8.78 5.82 8.74 5.9 8.71 5.9C8.62 5.9 8.4 6.14 8.34 6.29C8.31 6.38 8.1 6.66 7.87 6.9C7.5 7.31 7.43 7.36 7.25 7.35C6.94 7.35 6.48 7.2 6.22 7.03C6.09 6.94 5.8 6.77 5.58 6.65C4.94 6.32 4.02 5.34 3.69 4.65C3.58 4.42 3.5 4.32 3.38 4.28C3.2 4.22 3.15 4.1 3.3 4.1C3.34 4.1 3.38 4.08 3.38 4.04C3.38 4.01 3.34 3.97 3.3 3.95C3.25 3.94 3.21 3.85 3.21 3.77C3.21 3.57 3.06 3.37 2.91 3.37C2.74 3.37 2.51 3.23 2.59 3.18C2.62 3.16 2.91 3.14 3.23 3.15C3.54 3.15 3.88 3.15 3.97 3.13C4.42 3.06 4.65 3.02 4.7 2.98C4.73 2.96 4.91 2.92 5.09 2.9C5.28 2.88 5.63 2.84 5.88 2.81C6.12 2.78 6.45 2.74 6.6 2.73C6.75 2.71 6.96 2.68 7.07 2.64C7.19 2.61 7.42 2.59 7.59 2.59C7.76 2.59 7.98 2.56 8.09 2.53C8.24 2.48 8.86 2.46 9.49 2.47L9.49 2.47ZM12.09 3.72C12.14 3.71 12.19 3.77 12.2 3.89C12.22 3.99 12.28 4.24 12.33 4.44C12.38 4.64 12.44 4.93 12.47 5.08C12.49 5.24 12.55 5.48 12.6 5.62C12.76 6.11 12.82 6.47 12.89 7.45C12.93 8 12.99 8.54 13.02 8.65C13.18 9.18 13.25 9.73 13.24 10.22C13.24 10.51 13.26 10.95 13.28 11.19L13.33 11.63L13.12 11.84C12.91 12.05 12.89 12.06 12.42 12.1C12.15 12.12 11.74 12.17 11.5 12.22C11.26 12.26 11.04 12.28 11.02 12.27C10.99 12.25 10.83 12.28 10.67 12.33C10.51 12.38 10.04 12.43 9.64 12.46C9.24 12.48 8.85 12.53 8.79 12.56C8.73 12.59 8.5 12.65 8.28 12.68L8.28 12.68C7.76 12.76 7.61 12.75 6.89 12.55C6.73 12.51 6.44 12.47 6.24 12.47C6.04 12.46 5.75 12.42 5.6 12.38C4.92 12.19 4.68 12.13 4.32 12.06C4.05 12.01 3.94 11.97 3.92 11.9C3.91 11.84 3.8 11.77 3.65 11.73C3.24 11.62 3.07 11.53 2.92 11.34C2.85 11.24 2.64 11 2.47 10.8C2.24 10.55 2.14 10.4 2.14 10.29C2.15 10.12 1.86 8.24 1.82 8.2C1.74 8.1 1.53 8.68 1.53 9.01C1.53 9.19 1.45 9.19 1.37 9.02C1.32 8.91 1.33 8.84 1.42 8.66C1.48 8.53 1.54 8.35 1.56 8.25C1.57 8.15 1.61 8.02 1.66 7.95C1.74 7.82 1.71 7.37 1.59 6.92C1.55 6.78 1.53 6.64 1.54 6.61C1.56 6.57 1.55 6.18 1.52 5.74C1.49 5.28 1.49 4.9 1.51 4.87C1.54 4.83 1.6 4.7 1.64 4.56C1.71 4.33 1.88 4.23 1.86 4.42C1.84 4.61 1.87 4.65 2.09 4.75C2.22 4.81 2.36 4.92 2.4 5.01C2.45 5.1 2.5 5.17 2.53 5.17H2.53C2.56 5.17 2.69 5.32 2.82 5.5C2.95 5.69 3.08 5.84 3.1 5.84H3.1H3.1H3.1C3.13 5.85 3.23 5.98 3.33 6.14C3.56 6.51 3.9 6.86 4.22 7.08C4.36 7.17 4.61 7.36 4.77 7.5C4.94 7.64 5.15 7.77 5.24 7.79C5.34 7.81 5.4 7.85 5.4 7.91C5.4 8 5.52 8.07 6.2 8.4C6.49 8.54 6.55 8.55 7.01 8.52C7.32 8.5 7.67 8.43 7.95 8.33C8.42 8.17 8.64 8 9 7.48C9.09 7.35 9.2 7.24 9.25 7.24C9.29 7.24 9.33 7.2 9.33 7.15C9.33 6.98 9.63 6.59 10.31 5.89C10.67 5.51 11.01 5.12 11.06 5.01C11.12 4.89 11.23 4.73 11.31 4.65C11.39 4.56 11.5 4.42 11.54 4.33C11.59 4.24 11.68 4.13 11.74 4.1C11.8 4.07 11.89 3.97 11.94 3.88C11.99 3.77 12.04 3.72 12.09 3.72L12.09 3.72Z"/></svg>',
  linkedin: '<svg viewBox="0 0 13.50 13.50"><path fill="currentColor" d="M1.85 0.52C1.81 0.53 1.76 0.54 1.69 0.56C1.52 0.62 1.46 0.68 1.39 0.85C1.34 0.96 1.26 1.07 1.2 1.09C1.14 1.11 1.06 1.18 1.03 1.25C0.99 1.32 0.9 1.48 0.83 1.6C0.75 1.72 0.64 1.94 0.57 2.08C0.51 2.22 0.42 2.37 0.37 2.42C0.3 2.49 0.3 2.56 0.35 2.81C0.43 3.2 0.61 3.58 0.75 3.65C0.8 3.68 0.85 3.74 0.85 3.78C0.85 3.81 0.92 3.9 1 3.96C1.08 4.02 1.2 4.11 1.27 4.16V4.16C1.42 4.29 1.43 4.29 1.58 4.13C1.69 4.01 1.7 3.97 1.64 3.9C1.6 3.85 1.52 3.82 1.46 3.82C1.41 3.82 1.39 3.81 1.38 3.8C1.38 3.79 1.39 3.77 1.44 3.73C1.55 3.62 1.55 3.6 1.43 3.47C1.28 3.29 1.39 3.27 1.64 3.42C1.94 3.59 2.04 3.61 2.34 3.55C2.78 3.46 3.24 3.12 3.4 2.78C3.56 2.45 3.66 1.5 3.55 1.43C3.52 1.41 3.44 1.3 3.38 1.18C3.22 0.87 2.83 0.65 2.54 0.69C2.39 0.72 2.28 0.7 2.12 0.61C2 0.55 1.93 0.52 1.85 0.52L1.85 0.52ZM2.1 1.68C2.15 1.68 2.2 1.69 2.22 1.73C2.23 1.75 2.26 1.84 2.27 1.94C2.29 2 2.29 2.04 2.29 2.05V2.05V2.05L2.29 2.05L2.29 2.05H2.29H2.29H2.28V2.05H2.28L2.28 2.05C2.28 2.04 2.28 2.04 2.28 2.03C2.21 1.88 2.14 1.98 2.16 2.2H2.16C2.17 2.4 2.15 2.44 2.06 2.46C1.98 2.47 1.92 2.42 1.85 2.25C1.77 2.04 1.77 2.02 1.87 1.93C1.93 1.88 1.98 1.8 1.98 1.76C1.98 1.71 2.04 1.69 2.1 1.68L2.1 1.68ZM2.89 5.25C2.76 5.25 2.58 5.32 2.46 5.43C2.22 5.66 2.03 5.98 2.03 6.17C2.03 6.27 1.98 6.42 1.91 6.5C1.81 6.65 1.8 6.67 1.88 6.85C1.92 6.94 1.94 6.99 1.95 7L1.95 7H1.95H1.96L1.96 7H1.96H1.96L1.96 7H1.96H1.96L1.96 7C1.97 6.99 1.97 6.95 1.97 6.89C1.98 6.67 2.07 6.69 2.07 6.92C2.07 7.02 2.07 7.17 2.08 7.27C2.09 7.36 2.09 7.71 2.09 8.05C2.08 8.47 2.11 8.74 2.16 8.9C2.23 9.08 2.23 9.19 2.19 9.37C2.14 9.54 2.15 9.64 2.19 9.74C2.23 9.82 2.26 10.08 2.26 10.32C2.26 10.57 2.3 10.91 2.34 11.09C2.39 11.27 2.44 11.6 2.45 11.81C2.46 12.16 2.49 12.25 2.65 12.5C2.77 12.69 2.91 12.81 3.04 12.87H3.04C3.3 12.98 3.28 12.98 3.56 12.86C3.81 12.75 3.99 12.54 3.99 12.36C3.99 12.3 3.92 12.05 3.83 11.78C3.68 11.35 3.54 10.41 3.59 10.1C3.59 10.05 3.56 9.86 3.52 9.68C3.48 9.49 3.43 9.03 3.41 8.64C3.38 8.2 3.34 7.92 3.3 7.9C3.26 7.87 3.28 7.84 3.36 7.82C3.48 7.79 3.49 7.76 3.49 7.27C3.49 6.82 3.47 6.74 3.35 6.55C3.26 6.42 3.21 6.27 3.21 6.12C3.21 5.94 3.17 5.85 3.01 5.67C2.79 5.43 2.77 5.37 2.91 5.4C2.97 5.41 3.01 5.38 3.01 5.33C3.01 5.28 2.96 5.25 2.89 5.25L2.89 5.25ZM9.95 4.25C9.83 4.25 9.72 4.28 9.69 4.33C9.67 4.35 9.59 4.38 9.51 4.38C9.38 4.38 8.6 4.96 8.6 5.06C8.6 5.08 8.52 5.17 8.43 5.25C8.34 5.34 8.25 5.49 8.23 5.6C8.21 5.71 8.12 5.86 8.03 5.94C7.84 6.11 7.7 6.6 7.7 7.06C7.7 7.41 7.59 7.44 7.52 7.1C7.49 6.98 7.44 6.85 7.41 6.81C7.37 6.76 7.33 6.55 7.32 6.34C7.31 6.12 7.24 5.75 7.17 5.51L7.05 5.08L6.73 5.06C6.47 5.05 6.39 5.07 6.3 5.16C6.2 5.26 6.19 5.32 6.21 5.79C6.25 6.61 6.3 7.15 6.36 7.24C6.38 7.29 6.43 7.79 6.47 8.34C6.5 8.89 6.57 9.48 6.61 9.64C6.66 9.8 6.69 9.98 6.67 10.04C6.64 10.15 6.74 10.63 6.84 10.89C6.87 10.96 6.92 11.16 6.94 11.33C7.02 11.91 7.26 12.23 7.66 12.27C7.86 12.3 7.94 12.28 8.08 12.17C8.18 12.1 8.26 12.02 8.26 11.99C8.26 11.96 8.3 11.89 8.35 11.83C8.42 11.75 8.43 11.61 8.38 10.62C8.33 9.71 8.34 9.42 8.41 9.03C8.45 8.77 8.51 8.4 8.54 8.21C8.57 8.02 8.64 7.74 8.7 7.58C8.76 7.43 8.86 7.14 8.91 6.95C8.96 6.75 9.1 6.43 9.24 6.23C9.37 6.03 9.49 5.82 9.51 5.76C9.55 5.64 9.71 5.57 9.77 5.65C9.79 5.68 9.85 5.72 9.9 5.74C9.97 5.76 10 5.84 10 5.96C10 6.05 10.03 6.18 10.08 6.22C10.18 6.34 10.48 7.27 10.56 7.71C10.6 7.9 10.67 8.23 10.73 8.44C10.78 8.66 10.87 9.04 10.92 9.29C11.05 9.86 11.22 10.4 11.38 10.69C11.44 10.81 11.57 11.1 11.65 11.33C11.84 11.84 11.97 12.03 12.23 12.2C12.41 12.32 12.48 12.34 12.72 12.31C13.1 12.27 13.2 12.15 13.2 11.72C13.2 11.42 13.15 11.3 12.78 10.53C12.35 9.63 12.16 9.15 12.1 8.78C12.08 8.66 12.03 8.44 11.99 8.3C11.94 8.16 11.82 7.72 11.71 7.32C11.29 5.74 10.86 4.68 10.57 4.51C10.49 4.46 10.36 4.37 10.28 4.32C10.21 4.27 10.07 4.25 9.95 4.25L9.95 4.25Z"/></svg>',
  github: '<svg viewBox="0 0 20.80 20.80"><path fill="currentColor" d="M16.88 0.3C16.72 0.3 16.63 0.39 16.24 0.95C16.09 1.17 15.93 1.37 15.88 1.38C15.83 1.4 15.76 1.5 15.72 1.61C15.67 1.72 15.61 1.82 15.57 1.84C15.54 1.86 15.51 1.93 15.51 1.99C15.51 2.06 15.43 2.2 15.32 2.3C15.22 2.4 15.12 2.55 15.09 2.64C15.07 2.73 15.02 2.83 14.98 2.88C14.84 3.05 14.83 3.22 14.95 3.45C15.01 3.57 15.06 3.68 15.06 3.7C15.06 3.77 14.81 3.71 14.69 3.61C14.57 3.52 14.46 3.5 14.02 3.5C13.35 3.5 12.52 3.63 12.1 3.8C11.93 3.88 11.71 3.95 11.62 3.97C11.5 4 11.48 4.02 11.52 4.08C11.59 4.17 11.55 4.23 11.42 4.23C11.36 4.23 11.27 4.28 11.22 4.34C11.06 4.51 10.85 4.47 10.73 4.23C10.63 4.03 10.3 3.59 10.22 3.56C10.14 3.53 9.57 2.95 9.56 2.89V2.89V2.89C9.56 2.87 9.45 2.72 9.31 2.56C9.11 2.33 8.99 2.25 8.77 2.18C8.61 2.14 8.46 2.11 8.44 2.13C8.37 2.17 8.44 2.32 8.53 2.32C8.57 2.32 8.72 2.47 8.86 2.66C9.01 2.84 9.15 2.99 9.19 2.98C9.23 2.98 9.31 2.99 9.39 3.02C9.51 3.06 9.51 3.06 9.42 3.17C9.37 3.23 9.3 3.27 9.28 3.27C9.27 3.27 9.27 3.27 9.27 3.27C9.24 3.27 9.06 3.09 8.86 2.88C8.65 2.67 8.37 2.43 8.24 2.36L7.98 2.24L7.88 2.38C7.82 2.46 7.8 2.54 7.82 2.59C7.85 2.64 7.86 2.72 7.84 2.78C7.83 2.83 7.84 2.92 7.88 2.96C7.91 3 7.98 3.3 8.02 3.62C8.06 3.94 8.12 4.27 8.15 4.36C8.19 4.44 8.22 4.69 8.22 4.91C8.22 5.12 8.24 5.35 8.28 5.41C8.31 5.47 8.37 5.84 8.42 6.23C8.48 6.72 8.55 7.04 8.64 7.24C8.72 7.41 8.78 7.56 8.78 7.59C8.78 7.66 9.14 7.87 9.25 7.87C9.3 7.87 9.34 7.9 9.34 7.93C9.34 7.96 9.31 7.99 9.27 7.99C9.26 7.99 9.26 7.99 9.25 7.99C9.25 7.99 9.25 7.99 9.25 7.99C9.25 7.99 9.25 7.99 9.25 8C9.25 8 9.25 8 9.25 8C9.25 8.01 9.26 8.03 9.3 8.06C9.41 8.14 9.57 8.76 9.53 8.93C9.51 9.01 9.53 9.06 9.59 9.09C9.64 9.11 9.68 9.19 9.68 9.27C9.68 9.41 9.74 9.56 10.06 10.15C10.19 10.4 10.61 10.85 10.7 10.85C10.8 10.85 11.44 11.28 11.51 11.4C11.6 11.52 11.59 11.54 11.47 11.7C11.33 11.9 11.32 12 11.41 12.59C11.44 12.82 11.47 13.17 11.48 13.37C11.48 13.57 11.51 13.99 11.54 14.3C11.57 14.61 11.6 15.12 11.61 15.44L11.63 16.01H11.46C11.37 16.01 11.21 15.97 11.12 15.91C10.79 15.73 10.29 15.31 10.2 15.16C10.09 14.93 9.9 14.83 9.41 14.75C9.16 14.7 8.92 14.62 8.82 14.55C8.73 14.48 8.41 14.37 8.11 14.3C7.82 14.23 7.34 14.07 7.06 13.94C6.78 13.81 6.52 13.71 6.49 13.71C6.46 13.71 6.36 13.75 6.28 13.79C6.19 13.84 6.07 13.88 6.01 13.88C5.96 13.88 5.9 13.92 5.88 13.97C5.85 14.04 5.79 14.05 5.51 14.02C4.99 13.96 4.95 13.94 4.93 13.63C4.91 13.27 4.88 13.25 4.57 13.29C4.31 13.33 4.3 13.32 4.16 13.13C3.91 12.81 3.88 12.61 4.02 12.25C4.22 11.73 4.18 11.23 3.93 11.06C3.84 10.99 3.4 11.07 3.14 11.19C2.88 11.31 2.86 11.34 2.52 12.14C2.38 12.47 2.36 12.56 2.37 13.11C2.37 13.44 2.39 13.73 2.4 13.75C2.42 13.78 2.46 13.98 2.49 14.21C2.54 14.5 2.6 14.67 2.69 14.79C2.77 14.88 2.83 14.97 2.83 15C2.83 15.02 2.97 15.22 3.14 15.43C3.31 15.64 3.45 15.83 3.45 15.85C3.45 15.87 3.56 16 3.69 16.14C4.04 16.5 5.09 16.99 5.83 17.14C5.99 17.17 6.16 17.24 6.21 17.28C6.27 17.34 6.53 17.38 7.03 17.42C7.82 17.48 7.74 17.49 8.42 17.18C8.69 17.05 8.85 17.05 8.95 17.16C8.99 17.21 9.04 17.25 9.08 17.25C9.28 17.25 9.59 17.66 9.86 18.31C10.05 18.77 10.16 18.97 10.33 19.24C10.43 19.4 10.52 19.58 10.52 19.65C10.52 19.71 10.55 19.78 10.58 19.8C10.61 19.82 10.66 19.9 10.69 19.97C10.72 20.05 10.78 20.11 10.84 20.11C10.89 20.11 11.04 20.14 11.16 20.19C11.3 20.24 11.81 20.29 12.43 20.33C13 20.36 13.6 20.41 13.77 20.44C14.17 20.5 15.62 20.47 15.99 20.38C16.14 20.35 16.42 20.29 16.61 20.24C16.79 20.2 17.22 20.14 17.55 20.11C17.95 20.08 18.19 20.03 18.25 19.98C18.37 19.85 18.44 19.46 18.38 19.19C18.35 19.06 18.32 18.82 18.32 18.64C18.32 18.47 18.3 18.31 18.27 18.28C18.24 18.25 18.18 17.95 18.13 17.61C18.08 17.27 17.99 16.86 17.94 16.69C17.89 16.49 17.87 16.3 17.89 16.11C17.91 15.96 17.9 15.79 17.87 15.73C17.84 15.68 17.8 15.48 17.77 15.28C17.74 15.08 17.67 14.78 17.62 14.61C17.57 14.44 17.51 14.16 17.48 13.99C17.45 13.82 17.39 13.53 17.34 13.35C17.3 13.16 17.23 12.88 17.2 12.73C17.16 12.58 17.06 12.24 16.97 11.98C16.83 11.58 16.75 11.44 16.5 11.18C16.32 11 16.21 10.84 16.23 10.79C16.24 10.75 16.4 10.56 16.58 10.37C17.01 9.93 17.09 9.75 17.15 9.11C17.28 7.68 17.25 6.86 17.05 6.46C16.95 6.27 16.95 6.14 17.05 6.14C17.16 6.14 17.35 5.88 17.42 5.64C17.45 5.53 17.52 5.11 17.56 4.71C17.61 4.31 17.67 3.89 17.7 3.79C17.73 3.67 17.73 3.05 17.69 2.1L17.63 0.61L17.48 0.48C17.3 0.33 17.18 0.34 17.17 0.52C17.16 0.66 17.03 0.77 16.95 0.7C16.93 0.67 16.93 0.6 16.97 0.53C17.06 0.36 17.04 0.3 16.88 0.3L16.88 0.3ZM16.7 2.32C16.7 2.32 16.7 2.32 16.7 2.32C16.77 2.32 16.7 2.75 16.57 3.09C16.5 3.28 16.47 3.54 16.47 3.8C16.47 4.03 16.45 4.33 16.43 4.47C16.41 4.61 16.38 4.73 16.36 4.73H16.36H16.36C16.29 4.73 16.07 4.47 16.07 4.39C16.07 4.35 16.02 4.27 15.96 4.21C15.88 4.15 15.85 4.05 15.85 3.9C15.85 3.61 15.91 3.45 16.15 3.13C16.26 2.99 16.35 2.85 16.35 2.83C16.35 2.75 16.65 2.33 16.7 2.32H16.7ZM9.12 4C9.2 4 9.32 4.12 9.36 4.26C9.39 4.35 9.49 4.52 9.58 4.63C9.66 4.74 9.73 4.86 9.73 4.9C9.73 4.93 9.78 4.98 9.84 5.01C9.95 5.07 10.02 5.38 9.96 5.52C9.93 5.56 9.87 5.72 9.81 5.85C9.68 6.2 9.62 6.25 9.62 6.03C9.62 5.93 9.6 5.81 9.57 5.76C9.49 5.61 9.28 4.81 9.28 4.65C9.28 4.57 9.23 4.4 9.17 4.28C9.1 4.15 9.07 4.03 9.09 4.01C9.1 4 9.11 4 9.12 4L9.12 4ZM13.92 4.54C14.21 4.55 14.46 4.61 14.57 4.71C14.64 4.78 14.77 4.87 14.87 4.93C15.2 5.13 15.53 5.66 15.88 6.58C15.92 6.69 15.99 7.05 16.04 7.38C16.12 7.9 16.12 8.04 16.05 8.5C16 8.79 15.97 9.11 15.97 9.22C15.98 9.38 15.92 9.46 15.55 9.82C15.31 10.05 15.08 10.23 15.03 10.23C14.99 10.23 14.8 10.31 14.61 10.4C14.43 10.49 14.12 10.59 13.9 10.62C13.69 10.65 13.51 10.67 13.49 10.67C13.48 10.67 13.32 10.65 13.15 10.63C12.8 10.59 12.71 10.54 12.81 10.44C12.85 10.41 12.88 10.32 12.88 10.24C12.88 10.17 12.9 10.07 12.93 10.01C13 9.88 12.92 9.81 12.68 9.77C12.59 9.75 12.46 9.72 12.4 9.7C12.2 9.64 12.06 9.8 12.07 10.09C12.08 10.37 12.07 10.38 11.75 10.29C11.47 10.21 11.11 9.79 10.84 9.23C10.54 8.58 10.49 8.35 10.5 7.63C10.51 7.11 10.53 6.98 10.66 6.71C10.74 6.53 10.84 6.35 10.88 6.31C10.92 6.26 10.99 6.12 11.03 6C11.12 5.75 11.81 5.01 11.96 5.01C12.01 5.01 12.22 4.93 12.42 4.82C12.82 4.62 13.44 4.52 13.92 4.54L13.92 4.54ZM16.01 10.96C16.17 10.96 15.9 11.29 15.73 11.3C15.66 11.3 15.65 11.35 15.68 11.63C15.71 11.81 15.76 12.02 15.81 12.09C15.86 12.16 15.91 12.29 15.91 12.38C15.91 12.46 15.96 12.72 16.02 12.94C16.21 13.57 16.29 13.97 16.36 14.55C16.39 14.84 16.45 15.16 16.49 15.25C16.71 15.75 16.74 15.89 16.74 16.53C16.74 16.97 16.77 17.27 16.83 17.44C16.92 17.72 17.02 18.29 17.04 18.75L17.06 19.06L16.77 19.14C16.62 19.18 16.33 19.24 16.12 19.27C15.92 19.29 15.66 19.35 15.54 19.41C15.41 19.46 15.24 19.51 15.15 19.52C14.22 19.62 13.38 19.58 12.99 19.42C12.77 19.33 11.83 19.34 11.73 19.44C11.7 19.47 11.66 19.49 11.63 19.49C11.63 19.49 11.63 19.49 11.63 19.49C11.57 19.48 11.1 18.58 10.99 18.25C10.89 17.93 10.46 17.12 10.31 16.95C10.26 16.89 10.15 16.82 10.08 16.78C9.91 16.7 9.83 16.53 9.99 16.6C10.26 16.71 11.13 16.92 11.29 16.91C11.41 16.91 11.5 16.94 11.57 17.02C11.68 17.15 11.84 17.17 11.96 17.05C12 17 12.09 16.96 12.15 16.96C12.21 16.96 12.28 16.91 12.31 16.83C12.34 16.76 12.43 16.62 12.51 16.52C12.66 16.34 12.67 16.32 12.67 15.68C12.67 15.32 12.64 14.55 12.6 13.96C12.56 13.38 12.52 12.65 12.51 12.35C12.5 12.05 12.48 11.76 12.47 11.71C12.45 11.56 12.49 11.55 12.78 11.63C12.93 11.67 13.17 11.69 13.36 11.67C14.34 11.58 14.79 11.5 15.26 11.32C15.54 11.22 15.8 11.13 15.83 11.13C15.87 11.13 15.91 11.09 15.93 11.04C15.94 11 15.98 10.96 16.01 10.96L16.01 10.96ZM3.53 13.77C3.61 13.77 3.79 13.94 3.79 14.03C3.79 14.06 3.84 14.13 3.9 14.19C3.99 14.27 4.03 14.28 4.08 14.22C4.17 14.14 4.51 14.14 4.7 14.23C4.9 14.32 4.89 14.35 4.67 14.44C4.16 14.64 4.18 14.96 4.72 15.09C4.81 15.11 4.93 15.16 4.99 15.2C5.13 15.3 5.84 15.31 6.07 15.22C6.39 15.09 7.22 15 7.6 15.05C8.06 15.11 8.25 15.21 8.49 15.5C8.61 15.65 8.8 15.79 9.09 15.92C9.47 16.11 9.61 16.21 9.55 16.27C9.55 16.27 9.55 16.27 9.55 16.27C9.53 16.28 9.43 16.25 9.32 16.21C9.07 16.1 8.43 16.13 8.24 16.26C8.16 16.31 7.89 16.39 7.64 16.43C7.39 16.48 7.17 16.51 7.15 16.51C6.96 16.47 6.77 16.41 6.68 16.36C6.61 16.33 6.34 16.25 6.07 16.18C5.8 16.12 5.46 16 5.31 15.93C5.17 15.85 4.97 15.79 4.88 15.79C4.74 15.79 4.63 15.72 4.39 15.47C4.08 15.18 4.04 15.1 4.07 14.87C4.07 14.79 4.05 14.77 3.99 14.79C3.89 14.83 3.81 14.75 3.76 14.54C3.74 14.45 3.7 14.38 3.67 14.38C3.64 14.38 3.62 14.33 3.62 14.27C3.62 14.21 3.58 14.07 3.54 13.96C3.47 13.81 3.47 13.77 3.53 13.77L3.53 13.77Z"/></svg>',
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
      <button class="btn-icone btn-menu" aria-expanded="false" aria-controls="menu-pages" data-i18n-aria="aria.menu">${accueil ? '<span class="fleur" aria-hidden="true"></span>' : ICONES.menu}</button>
      ${accueil ? `<button class="btn-icone btn-jeu" aria-pressed="false" data-i18n-aria="aria.jeu">${ICONES.manette}</button>` : ""}
      <button class="btn-icone btn-nuit" aria-pressed="false" data-i18n-aria="aria.nuit">${ICONES.lune}</button>
      <button class="btn-langue" data-i18n-aria="aria.langue"><span data-l="fr">${ICONES.drapeauFr}</span><span data-l="en">${ICONES.drapeauEn}</span></button>
    </div>
    <ul class="menu" id="menu-pages" hidden>
      ${PAGES.map(p => `<li><a href="${RACINE}${p.dossier}" data-page-nom="${p.id}"></a></li>`).join("")}
    </ul>
    <div class="entete-nom">
      <ul class="contacts">
        ${liens.map(([nom, url]) => `<li><a href="${url}" ${nom === "mail" ? "" : 'target="_blank" rel="noopener"'} data-i18n-aria="aria.${nom}">${ICONES[nom]}</a></li>`).join("")}
      </ul>
      <h1><a href="${RACINE}" data-i18n-aria="aria.accueil"><span>Candy</span><span>Mollier</span></a></h1>
    </div>`;
  document.body.prepend(entete);

  const decalage = document.createElement("div");
  decalage.className = "decalage-entete";
  entete.after(decalage);

  // Accueil : le nom rétrécit et change de couleur au fil du défilement,
  // et finit de se ranger juste avant que le tapis n'atteigne le bandeau
  if (accueil) {
    const COURSE = .9;   // distance à défiler, en hauteurs d'écran (plus grand = plus lent)
    const sansMouvement = matchMedia("(prefers-reduced-motion: reduce)");
    const maj = () => {
      let p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * COURSE)));
      if (sansMouvement.matches) p = p < .25 ? 0 : 1;
      entete.style.setProperty("--p", p.toFixed(4));
      entete.classList.toggle("sans-contacts", p >= .25);
      entete.classList.toggle("compact", p === 1);
    };
    const mesurer = () => {
      const prenom = entete.querySelector("h1 span");
      const taille = parseFloat(getComputedStyle(prenom).fontSize);
      entete.style.setProperty("--prenom", (prenom.getBoundingClientRect().width / taille).toFixed(4) + "em");
    };
    window.addEventListener("scroll", maj, { passive: true });
    window.addEventListener("resize", maj);
    maj();
    mesurer();
    document.fonts.ready.then(mesurer);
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
  window.addEventListener("scroll", () => { if (accueil && !entete.classList.contains("compact")) fermerMenu(); }, { passive: true });

  entete.querySelector(".btn-langue").addEventListener("click", basculerLangue);

  // Mode nuit : l'attribut data-nuit sur <html> change les couleurs (voir charte.css)
  const btnNuit = entete.querySelector(".btn-nuit"), html = document.documentElement;
  const majNuit = () => btnNuit.setAttribute("aria-pressed", String("nuit" in html.dataset));
  btnNuit.addEventListener("click", () => {
    const active = html.toggleAttribute("data-nuit");
    localStorage.setItem("nuit", active ? "1" : "0");
    majNuit();
  });
  majNuit();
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
  const grain = document.createElement("div");
  grain.className = "grain";
  grain.setAttribute("aria-hidden", "true");
  document.body.prepend(grain);
  construireEntete({ accueil });
  construirePied();
  appliquerLangue();
}
