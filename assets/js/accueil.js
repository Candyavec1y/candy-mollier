/* =========================================================
   Accueil : liens vers les pages
   ========================================================= */

function initPagesListe(ul) {
  ul.innerHTML = PAGES.map(p => `
    <li><a href="${RACINE}${p.dossier}">
      <span class="nom-page" data-page-nom="${p.id}"></span>
    </a></li>`).join("");
}
