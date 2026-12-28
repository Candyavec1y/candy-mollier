/* =========================================================
   Projets. Chaque projet a son dossier : <page>/<projet>/
   avec sa page index.html, sa fiche <projet>.txt et ses images.
   ========================================================= */

const lireFiche = async (chemin, dossier) => lireFiches(await chargerTexte(`${chemin}${dossier}.txt`))[0];

function datesProjet(fiche) {
  const debut = lireDate(fiche["début"]), fin = lireDate(fiche["fin"]);
  return debut && fin ? `<p class="projet-dates">${datesTexte({ debut, fin })}</p>` : "";
}

/* ---------- Page d'une rubrique (Méca, Arts…) : la liste de ses projets ---------- */

async function initProjets(zone, dossiers) {
  const projets = (await Promise.all(dossiers.map(async dossier => {
    try { return { dossier, fiche: await lireFiche(`${dossier}/`, dossier) }; }
    catch (e) { console.warn(`Projet « ${dossier} » : fiche illisible`, e); return null; }
  }))).filter(p => p?.fiche);

  function afficher() {
    zone.innerHTML = projets.map(({ dossier, fiche }) => `
      <a class="projet-carte" href="${dossier}/">
        <span class="projet-vignette">${fiche["image"] ? `<img src="${dossier}/${encodeURIComponent(fiche["image"])}" alt="">` : ""}</span>
        <h3>${echapper(champ(fiche, "nom", langue()))}</h3>
        ${datesProjet(fiche)}
      </a>`).join("");
  }
  document.addEventListener("langchange", afficher);
  afficher();
}

/* ---------- Page d'un projet : tout le contenu de sa fiche ---------- */

async function initPageProjet() {
  // meca/imprimante-3d/ → rubrique « meca », projet « imprimante-3d »
  const [rubrique, dossier] = new URL(".", location.href).pathname.split("/").filter(Boolean).slice(-2);
  const page = PAGES.find(p => p.dossier === rubrique + "/");
  const main = document.querySelector("main");
  const fiche = await lireFiche("", dossier);

  const lien = (url, cle) => /^https?:\/\//.test(url || "")
    ? `<a href="${echapper(url)}" target="_blank" rel="noopener">${t(cle)}</a>` : "";

  // « image.png (légende), autre.png » → figures
  const captures = (texte, nom) => [...(texte || "").matchAll(/([^,()]+)(?:\(([^)]*)\))?/g)]
    .map(([, f, legende]) => [f.trim(), legende]).filter(([f]) => f)
    .map(([f, legende]) => `<figure><img src="${encodeURIComponent(f)}" alt="${echapper(legende || nom)}" loading="lazy">${legende ? `<figcaption>${echapper(legende)}</figcaption>` : ""}</figure>`).join("");

  main.innerHTML = `<a class="projet-retour" href="../"></a><article class="projet"><div class="projet-corps"></div><div class="projet-objet"></div></article><div class="projet-captures"></div>`;
  if (fiche["image"]) main.querySelector(".projet-objet").innerHTML = `<img src="${encodeURIComponent(fiche["image"])}" alt="">`;

  function afficher() {
    const c = cle => champ(fiche, cle, langue());
    const infos = [["contexte", "projet.contexte"], ["mon rôle", "projet.role"], ["technologies", "projet.technologies"]]
      .filter(([cle]) => c(cle)).map(([cle, titre]) => [titre, echapper(c(cle))]);
    // Client : son logo s'il y en a un, sinon son nom
    const client = fiche["logo du client"]
      ? `<img class="projet-logo" src="${encodeURIComponent(fiche["logo du client"])}" alt="${echapper(c("client"))}">` : echapper(c("client"));
    if (client) infos.unshift(["projet.client", client]);
    const listeInfos = infos.map(([titre, valeur]) => `<div><dt>${t(titre)}</dt><dd>${valeur}</dd></div>`).join("");
    const liens = lien(fiche["lien du site"], "projet.site") + lien(fiche["lien du code"], "projet.code");
    document.title = `${c("nom")} — Candy Mollier`;
    main.querySelector(".projet-retour").textContent = `← ${page[langue()]}`;
    main.querySelector(".projet-corps").innerHTML = `<h2>${echapper(c("nom"))}</h2>
      ${datesProjet(fiche)}
      ${fiche["logo"] ? `<p><img class="projet-logo" src="${encodeURIComponent(fiche["logo"])}" alt="Logo ${echapper(c("nom"))}"></p>` : ""}
      ${c("texte").split(/\n\s*\n/).filter(Boolean).map(p => `<p>${echapper(p)}</p>`).join("")}
      ${listeInfos ? `<dl>${listeInfos}</dl>` : ""}
      ${liens ? `<p class="projet-liens">${liens}</p>` : ""}`;
    main.querySelector(".projet-captures").innerHTML = captures(fiche["captures"], c("nom"));
    // Une image très allongée prend toute la largeur
    main.querySelectorAll(".projet-captures img").forEach(img => {
      const verifier = () => img.parentElement.classList.toggle("allongee", img.naturalWidth > img.naturalHeight * 2);
      img.addEventListener("load", verifier);
      if (img.complete) verifier();
    });
  }
  document.addEventListener("langchange", afficher);
  afficher();
}
