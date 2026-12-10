/* =========================================================
   Accueil : liens vers les pages + couleur qui envahit la page
   ========================================================= */

function initPagesListe(ul) {
  ul.innerHTML = PAGES.map(p => `
    <li><a href="${p.fichier}" data-id="${p.id}">
      <span class="etoile" aria-hidden="true"></span>
      <span><span class="nom-page" data-page-nom="${p.id}"></span><span class="desc-page" data-page-desc="${p.id}"></span></span>
    </a></li>`).join("");

  const inondation = document.createElement("div");
  inondation.className = "inondation";
  inondation.setAttribute("aria-hidden", "true");
  document.body.prepend(inondation);

  const racine = getComputedStyle(document.documentElement);
  let courant = null;

  function colorer(lien) {
    const id = lien.dataset.id;
    const r = lien.querySelector(".etoile").getBoundingClientRect();
    inondation.style.setProperty("--fx", r.left + r.width / 2 + "px");
    inondation.style.setProperty("--fy", r.top + r.height / 2 + "px");
    inondation.style.setProperty("--flood", racine.getPropertyValue(`--${id}`));
    document.body.style.setProperty("--flood-texte", racine.getPropertyValue(`--${id}-texte`));
    if (courant && courant !== lien) {
      // relancer l'animation depuis la nouvelle étoile
      inondation.classList.remove("active");
      void inondation.offsetWidth;
    }
    courant = lien;
    inondation.classList.add("active");
    document.body.classList.add("inonde");
  }
  function decolorer(lien) {
    if (courant !== lien) return;
    courant = null;
    inondation.classList.remove("active");
    document.body.classList.remove("inonde");
  }

  ul.querySelectorAll("a").forEach(a => {
    a.addEventListener("mouseenter", () => colorer(a));
    a.addEventListener("focus", () => colorer(a));
    a.addEventListener("mouseleave", () => decolorer(a));
    a.addEventListener("blur", () => decolorer(a));
  });
  // Au retour arrière dans le navigateur, repartir d'une page propre
  window.addEventListener("pageshow", () => { courant = null; inondation.classList.remove("active"); document.body.classList.remove("inonde"); });
}
