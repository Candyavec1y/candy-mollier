/* =========================================================
   Carnet à dessin : coin qui dépasse + carnet à feuilleter
   Chaque photo est soit une page (760×1180), soit une double page (1520×1180).
   ========================================================= */

const DOSSIER_CARNET = `${RACINE}arts/carnet-a-dessin/pages/`;

// Ordre des doubles pages : [gauche, droite] pour deux pages simples, ou "nom" pour une double page.
const DOUBLES_PAGES = [
  [null, "couverture"],
  ["5606", "5607"],
  ["5608", "5609"],
  ["5610", "5611"],
  "6928",
  "6930",
  [null, "6932"],
  ["7042", "7045"],
  "7044",
  ["8135", "8136"],
  ["8137", "8138"],
  ["8140", "8142"],
  "8141",
  ["dos", null]
];

function moities(dp) {
  if (typeof dp === "string") return [{ img: dp, part: "g" }, { img: dp, part: "d" }];
  return dp.map(n => (n === null ? null : n === "couverture" || n === "dos" ? { special: n } : { img: n }));
}

function remplirPage(el, desc, cote) {
  el.className = "page " + cote;
  el.textContent = "";
  el.style.backgroundImage = "";
  if (!desc) { el.classList.add("vide"); return; }
  if (desc.special) {
    el.classList.add("couverture");
    el.textContent = desc.special === "couverture" ? t("carnet.couverture") : t("carnet.fin");
    return;
  }
  el.style.backgroundImage = `url("${DOSSIER_CARNET}${desc.img}.jpg")`;
  if (desc.part) el.classList.add(desc.part === "g" ? "moitie-g" : "moitie-d");
}

function initCarnet() {
  const coin = document.createElement("button");
  coin.className = "carnet-coin";
  coin.setAttribute("data-i18n-aria", "carnet.ouvrir");
  coin.innerHTML = `<span class="carnet-couv"><span class="carnet-etiquette fleur"></span></span>`;
  document.body.append(coin);

  const dlg = document.createElement("dialog");
  dlg.className = "carnet-dialog";
  dlg.setAttribute("aria-labelledby", "carnet-titre");
  dlg.innerHTML = `
    <h2 id="carnet-titre" class="visually-hidden" data-i18n="carnet.titre"></h2>
    <button class="fermer" data-i18n-aria="fermer">×</button>
    <div class="livre">
      <div class="livre-moitie g"><div class="page"></div></div>
      <div class="livre-moitie d"><div class="page"></div></div>
    </div>
    <div class="livre-nav">
      <button class="prec" data-i18n="carnet.prec"></button>
      <span class="livre-compteur" aria-live="polite"></span>
      <button class="suiv" data-i18n="carnet.suiv"></button>
    </div>`;
  document.body.append(dlg);
  appliquerLangue();

  const livre = dlg.querySelector(".livre");
  const pageG = livre.querySelector(".livre-moitie.g .page");
  const pageD = livre.querySelector(".livre-moitie.d .page");
  const btnPrec = dlg.querySelector(".prec");
  const btnSuiv = dlg.querySelector(".suiv");
  const compteur = dlg.querySelector(".livre-compteur");
  let index = 0, anime = false;

  const precharges = new Set();
  function precharger(i) {
    const dp = DOUBLES_PAGES[i]; if (!dp) return;
    moities(dp).forEach(m => {
      if (m && m.img && !precharges.has(m.img)) { precharges.add(m.img); new Image().src = `${DOSSIER_CARNET}${m.img}.jpg`; }
    });
  }

  function afficher() {
    const [g, d] = moities(DOUBLES_PAGES[index]);
    remplirPage(pageG, g, "gauche");
    remplirPage(pageD, d, "droite");
    btnPrec.disabled = index === 0;
    btnSuiv.disabled = index === DOUBLES_PAGES.length - 1;
    compteur.textContent = `${index + 1} / ${DOUBLES_PAGES.length}`;
    precharger(index + 1); precharger(index - 1);
  }

  function tourner(sens) {
    const cible = index + sens;
    if (anime || cible < 0 || cible >= DOUBLES_PAGES.length) return;
    const [g0, d0] = moities(DOUBLES_PAGES[index]);
    const [g1, d1] = moities(DOUBLES_PAGES[cible]);
    const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduit) { index = cible; afficher(); return; }

    anime = true;
    const feuille = document.createElement("div");
    feuille.className = "feuille " + (sens > 0 ? "aller" : "retour");
    feuille.innerHTML = `<div class="face recto"><div class="page"></div></div><div class="face dos"><div class="page"></div></div>`;
    const recto = feuille.querySelector(".recto .page"), dos = feuille.querySelector(".dos .page");
    if (sens > 0) {
      remplirPage(recto, d0, "droite"); remplirPage(dos, g1, "gauche"); remplirPage(pageD, d1, "droite");
    } else {
      remplirPage(recto, g0, "gauche"); remplirPage(dos, d1, "droite"); remplirPage(pageG, g1, "gauche");
    }
    livre.append(feuille);
    const anim = feuille.animate(
      [{ transform: "rotateY(0deg)" }, { transform: `rotateY(${sens > 0 ? -180 : 180}deg)` }],
      { duration: 750, easing: "cubic-bezier(.45,.05,.35,1)" }
    );
    anim.onfinish = () => { feuille.remove(); index = cible; afficher(); anime = false; };
  }

  const ouvrir = () => { index = 0; afficher(); dlg.showModal(); };
  coin.addEventListener("click", ouvrir);
  const objet = document.querySelector(".projet-objet");   // seulement sur la page du carnet
  if (objet) {
    const btn = document.createElement("button");
    btn.className = "btn-projet";
    btn.setAttribute("data-i18n", "carnet.feuilleter");
    btn.textContent = t("carnet.feuilleter");
    btn.addEventListener("click", ouvrir);
    objet.append(btn);
  }
  btnPrec.addEventListener("click", () => tourner(-1));
  btnSuiv.addEventListener("click", () => tourner(1));
  dlg.querySelector(".fermer").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); tourner(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); tourner(-1); }
  });
  // Clic sur la page de droite / gauche pour tourner
  livre.addEventListener("click", e => {
    const r = livre.getBoundingClientRect();
    tourner(e.clientX > r.left + r.width / 2 ? 1 : -1);
  });
  // Glisser au doigt
  let x0 = null;
  livre.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  livre.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) tourner(dx < 0 ? 1 : -1);
  });
  document.addEventListener("langchange", () => { if (dlg.open) afficher(); });
}
