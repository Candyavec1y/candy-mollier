/* =========================================================
   Tapis de découpe de l'accueil : un objet par projet préféré.
   Son contenu est dans tapis/tapis.txt
   ========================================================= */

function initTapis(tapis, texte) {
  const nombre = (v, defaut) => { const n = parseFloat((v || "").replace(",", ".")); return Number.isFinite(n) ? n : defaut; };
  const objets = lireFiches(texte).filter(f => /^[\w-]+\/[\w-]+$/.test(f["projet"] || "") && f["image"]);

  const liste = document.createElement("ul");
  objets.forEach(f => {
    const [page, projet] = f["projet"].split("/");
    const li = document.createElement("li");
    li.innerHTML = `<a href="${RACINE}${page}/${projet}/" draggable="false">
      <img src="${RACINE}${page}/${projet}/${encodeURIComponent(f["image"])}" alt="" draggable="false"><span class="tapis-nom"></span></a>`;
    li.style.setProperty("--x", nombre(f["gauche"], 50) + "%");
    li.style.setProperty("--y", nombre(f["haut"], 50) + "%");
    li.style.setProperty("--l", nombre(f["largeur"], 14) + "%");
    li.style.setProperty("--r", nombre(f["rotation"], 0) + "deg");
    liste.append(li);
  });
  tapis.append(liste);

  const nommer = () => liste.querySelectorAll(".tapis-nom").forEach((n, i) => { n.textContent = champ(objets[i], "nom", langue()); });
  document.addEventListener("langchange", nommer);
  nommer();

  // Quadrillage gradué, recalculé selon la taille du tapis : 28 cases de large, 12 sur téléphone
  const grille = tapis.querySelector(".tapis-grille");
  function quadriller() {
    const L = tapis.clientWidth, H = tapis.clientHeight, cols = L < 640 ? 12 : 28;
    const marge = L < 640 ? 24 : 38, c = (L - 2 * marge) / cols, rangs = Math.floor((H - 2 * marge) / c);
    const y0 = (H - rangs * c) / 2, x1 = marge + cols * c, y1 = y0 + rangs * c;
    let fin = "", fort = "", nombres = "";
    for (let i = 0; i <= cols; i++) {
      const x = (marge + i * c).toFixed(1), d = `M${x} ${y0.toFixed(1)}V${y1.toFixed(1)}`;
      if (i % 5 && i !== cols) fin += d; else fort += d;
      nombres += `<text x="${x}" y="${(y1 + marge * .42).toFixed(1)}">${i}</text>`;
    }
    for (let i = 0; i <= rangs; i++) {
      const y = (y0 + i * c).toFixed(1), d = `M${marge} ${y}H${x1.toFixed(1)}`;
      if (i % 5 && i !== rangs) fin += d; else fort += d;
      nombres += `<text transform="translate(${(marge * .55).toFixed(1)} ${y}) rotate(90)">${i}</text>`;
    }
    grille.setAttribute("viewBox", `0 0 ${L} ${H}`);
    grille.innerHTML = `<path d="${fin}" class="fin"/><path d="${fort}" class="fort"/>${nombres}`;
  }
  new ResizeObserver(quadriller).observe(tapis);
}
