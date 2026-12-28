/* =========================================================
   Frise chronologique. Son contenu est dans frise/frise.txt
   ========================================================= */

const CATEGORIES = ["formation", "experience", "projets", "associatif"];
const RUBRIQUES = { formation: "formation", experiences: "experience", experience: "experience", stage: "experience", projets: "projets", projet: "projets", associatif: "associatif" };

// Fiches de frise.txt → éléments de la frise ; une fiche incomplète est ignorée et signalée dans la console
function lireParcours(texte) {
  return lireFiches(texte).flatMap(f => {
    const cat = RUBRIQUES[simplifier(f["rubrique"] || "")];
    const debut = lireDate(f["début"]), fin = lireDate(f["fin"]);
    if (!cat || !debut || !fin || enAnnees(fin, true) <= enAnnees(debut)) {
      console.warn(`frise.txt : « ${f["nom"]} » ignoré (rubrique ou dates à vérifier)`);
      return [];
    }
    const textes = l => ({ titre: champ(f, "titre", l) || champ(f, "nom", l), lieu: champ(f, "lieu", l), texte: champ(f, "texte", l) });
    const [, page, projet] = (f["projet"] || "").match(/^([\w-]+)\/([\w-]+)\/?$/) || [];
    const lien = projet ? `${RACINE}${page}/${projet}/` : null;
    return [{ cat, lien, debut, fin, place: simplifier(f["place"] || "") === "fond" ? "fond" : "dessus", fr: textes("fr"), en: textes("en") }];
  });
}

function initFrise(racine, parcours) {
  const H_BARRE = 40;         // hauteur de la barre (px)
  const PX_AN_MIN = 130;      // largeur minimale d'une année (petits écrans)
  const HAUT_BARRE = 26;      // place des années au-dessus de la barre

  const elements = parcours
    .map(p => ({ ...p, x0: enAnnees(p.debut), x1: enAnnees(p.fin, true) }))
    .sort((a, b) => a.x0 - b.x0 || b.x1 - a.x1);
  const anMin = Math.floor(Math.min(...elements.map(e => e.x0)));
  const anMax = Math.max(...elements.map(e => e.x1));
  const actives = new Set(CATEGORIES);

  // Une teinte par élément : la couleur de sa catégorie, plus ou moins claire ou foncée.
  // Teintes claires et foncées alternent, pour que deux voisins se distinguent bien.
  CATEGORIES.forEach(cat => {
    const items = elements.filter(e => e.cat === cat), n = items.length;
    items.forEach((it, i) => {
      const rang = i % 2 ? Math.ceil(n / 2) + (i >> 1) : i >> 1;
      const v = n > 1 ? rang / (n - 1) * 2 - 1 : 0;   // de -1 (clair) à 1 (foncé)
      it.teinte = v < 0 ? `color-mix(in srgb, var(--c), var(--papier) ${Math.round(-v * 60)}%)`
                        : `color-mix(in srgb, var(--c), var(--encre-douce) ${Math.round(v * 16)}%)`;
    });
  });
  let pxAn = PX_AN_MIN;

  const legende = racine.querySelector(".legende");
  const defile = racine.querySelector(".frise-defile");
  const frise = racine.querySelector(".frise");
  const cadre = racine.querySelector(".frise-cadre");
  const zoom = racine.querySelector(".frise-zoom input");
  const fleches = racine.querySelector(".frise-fleches");

  /* ---------- Infobulle ---------- */

  const bulle = document.createElement("div");
  bulle.className = "frise-bulle";
  bulle.setAttribute("role", "tooltip");
  bulle.id = "frise-bulle";
  bulle.hidden = true;
  cadre.append(bulle);
  let epingle = null;   // élément dont l'infobulle reste affichée après un clic (écrans tactiles)

  const cible = e => e.target.closest?.("[data-i]");
  const bloc = i => frise.querySelector(`.bloc[data-i="${i}"]`);

  function fiche(it) {
    const txt = it[langue()];
    return `<div class="bulle-fiche" style="--c: var(--cat-${it.cat})">
      <span class="bulle-cat"><span class="pastille"></span>${t("cat." + it.cat)}</span>
      <strong>${echapper(txt.titre)}</strong>
      <span class="bulle-meta"><span class="item-dates">${datesTexte(it)}</span>${txt.lieu ? " · " + echapper(txt.lieu) : ""}</span>
      <span class="bulle-texte">${echapper(txt.texte)}</span>
      ${it.lien ? `<a class="bulle-lien" href="${it.lien}" tabindex="-1">${t("frise.projet")}</a>` : ""}
    </div>`;
  }

  function montrerBulle(i) {
    cacherBulle();
    const it = elements[i], b = bloc(i);
    // Des éléments aux mêmes dates se recouvrent exactement : l'infobulle les présente tous
    const memes = elements.filter(e => e !== it && e.place === it.place && actives.has(e.cat) && e.x0 === it.x0 && e.x1 === it.x1);
    bulle.innerHTML = [it, ...memes].map(fiche).join("");
    bulle.hidden = false;
    const rb = b.getBoundingClientRect(), rc = cadre.getBoundingClientRect();
    const x = Math.min(Math.max(rb.left - rc.left, 0), rc.width - bulle.offsetWidth);
    bulle.style.left = x + "px";
    bulle.style.top = rb.bottom - rc.top + 8 + "px";
    b.setAttribute("aria-describedby", "frise-bulle");
const contour = document.createElement("div");
    contour.className = "frise-contour";
    ["left", "top", "width", "height"].forEach(c => { contour.style[c] = b.style[c]; });
    frise.append(contour);
  }
  function cacherBulle() {
    bulle.hidden = true; epingle = null;
    frise.querySelector(".frise-contour")?.remove();
    frise.querySelector("[aria-describedby]")?.removeAttribute("aria-describedby");
  }
  frise.addEventListener("pointerover", e => {
    const b = cible(e); if (b && epingle === null && e.pointerType === "mouse") montrerBulle(b.dataset.i);
  });
  frise.addEventListener("pointerout", e => {
    const b = cible(e); if (b && epingle === null && !b.contains(e.relatedTarget)) cacherBulle();
  });
  // Au clavier seulement : à la souris et au doigt, c'est le clic qui épingle
  frise.addEventListener("focusin", e => { const b = cible(e); if (b?.matches(":focus-visible")) montrerBulle(b.dataset.i); });
  frise.addEventListener("focusout", e => { if (cible(e)) cacherBulle(); });
  // Clic : ouvre la fiche du projet s'il y en a une. Au doigt, le premier appui montre l'infobulle, le second ouvre.
  // Sans fiche, le clic épingle ou retire l'infobulle.
  let doigt = false;
  frise.addEventListener("pointerdown", e => { doigt = e.pointerType !== "mouse"; });
  frise.addEventListener("click", e => {
    const b = cible(e); if (!b) return;
    if (defile.dataset.glisse === "1") { e.preventDefault(); return; }
    const i = b.dataset.i, { lien } = elements[i];
    if (lien && !(doigt && epingle !== i)) return;   // le bloc est un lien : le navigateur l'ouvre
    e.preventDefault();
    if (epingle === i) cacherBulle(); else { montrerBulle(i); epingle = i; }
  });
  defile.addEventListener("scroll", () => { if (!bulle.hidden) cacherBulle(); }, { passive: true });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !bulle.hidden) cacherBulle(); });
  document.addEventListener("click", e => { if (epingle !== null && !cible(e)) cacherBulle(); });

  /* ---------- Légende : filtre par catégorie ---------- */

  function construireLegende() {
    legende.innerHTML = `<button type="button" data-tout aria-pressed="${actives.size === CATEGORIES.length}">${t("frise.tout")}</button>` +
      CATEGORIES.map(c => `<button type="button" data-cat="${c}" aria-pressed="${actives.has(c)}" style="--c: var(--cat-${c})"><span class="pastille"></span>${t("cat." + c)}</button>`).join("");
  }
  legende.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-tout")) CATEGORIES.forEach(c => actives.add(c));
    else {
      const c = b.dataset.cat;
      // Premier clic quand tout est affiché : n'afficher que cette catégorie
      if (actives.size === CATEGORIES.length) { actives.clear(); actives.add(c); }
      else if (actives.has(c)) { actives.delete(c); if (!actives.size) CATEGORIES.forEach(x => actives.add(x)); }
      else actives.add(c);
    }
    construireLegende(); dessiner();
  });

  /* ---------- Dessin ---------- */

  function creer(balise, classe, it) {
    const el = document.createElement(balise);
    el.className = classe;
    el.dataset.i = elements.indexOf(it);
    el.style.setProperty("--c", `var(--cat-${it.cat})`);
    el.style.setProperty("--teinte", it.teinte);
    return el;
  }

  function dessiner() {
    const l = langue(), duree = anMax - anMin;
    const x = a => (a - anMin) * pxAn;
    cacherBulle();
    // Curseur au minimum : toute la frise tient dans la largeur disponible
    pxAn = Math.max(PX_AN_MIN, (defile.clientWidth - 4) / duree) * zoom.value;
    frise.innerHTML = "";
    frise.style.width = duree * pxAn + "px";

    const barre = document.createElement("div");
    barre.className = "frise-barre";
    barre.style.top = HAUT_BARRE + "px";
    barre.style.height = H_BARRE + "px";
    frise.append(barre);

    for (let a = anMin; a < anMax; a++) {
      const g = document.createElement("div");
      g.className = "frise-annee";
      g.style.left = x(a) + "px";
      g.style.height = HAUT_BARRE + H_BARRE + "px";
      g.textContent = a;
      g.setAttribute("aria-hidden", "true");
      frise.append(g);
    }

    const visibles = elements.filter(it => actives.has(it.cat));
    // Superposition : le fond, puis les blocs du plus long au plus court, pour que les courts restent visibles.
    // À dates égales, celui qui a une fiche passe devant, pour rester cliquable
    const couches = [...visibles].sort((a, b) => (b.place === "fond") - (a.place === "fond") || (b.x1 - b.x0) - (a.x1 - a.x0) || !!a.lien - !!b.lien);

    visibles.forEach(it => {
      const b = creer(it.lien ? "a" : "button", `bloc ${it.place}`, it);
      b.style.zIndex = couches.indexOf(it);
      if (it.lien) { b.href = it.lien; b.draggable = false; } else b.type = "button";
      b.style.left = x(it.x0) + "px";
      b.style.width = Math.max((it.x1 - it.x0) * pxAn - 1, 6) + "px";
      b.style.top = HAUT_BARRE + "px";
      b.style.height = H_BARRE + "px";
      b.setAttribute("aria-label", `${t("cat." + it.cat)} : ${it[l].titre}, ${datesTexte(it)}`);
      frise.append(b);
    });

    frise.style.height = HAUT_BARRE + H_BARRE + 12 + "px";
    fleches.hidden = defile.scrollWidth <= defile.clientWidth + 1;
  }

  /* ---------- Curseur de taille ---------- */

  function zoomer() {
    // garder la même date au centre
    const centre = (defile.scrollLeft + defile.clientWidth / 2) / pxAn;
    dessiner();
    defile.scrollLeft = centre * pxAn - defile.clientWidth / 2;
  }
  zoom.addEventListener("input", zoomer);

  /* ---------- Défilement ---------- */

  let depart = null;
  defile.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    depart = { x: e.clientX, s: defile.scrollLeft };
    defile.dataset.glisse = "0";
  });
  window.addEventListener("pointermove", e => {
    if (!depart) return;
    const dx = e.clientX - depart.x;
    if (Math.abs(dx) > 5) { defile.dataset.glisse = "1"; defile.classList.add("saisie"); }
    defile.scrollLeft = depart.s - dx;
  });
  window.addEventListener("pointerup", () => {
    depart = null; defile.classList.remove("saisie");
    setTimeout(() => { defile.dataset.glisse = "0"; }, 0);
  });

  const pas = () => defile.clientWidth * .6;
  racine.querySelector(".frise-g").addEventListener("click", () => defile.scrollBy({ left: -pas(), behavior: "smooth" }));
  racine.querySelector(".frise-d").addEventListener("click", () => defile.scrollBy({ left: pas(), behavior: "smooth" }));

  // Redessiner si la largeur de l'écran change
  let largeurAvant = defile.clientWidth;
  addEventListener("resize", () => {
    if (defile.clientWidth !== largeurAvant) { largeurAvant = defile.clientWidth; zoomer(); }
  });

  document.addEventListener("langchange", () => { construireLegende(); dessiner(); });
  construireLegende();
  dessiner();
}
