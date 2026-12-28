/* =========================================================
   Mode jeu : « Saute, étoile ! »
   Une étoile rebondit de trait en trait ; ← → pour la diriger.
   Le reste du site reste utilisable pendant la partie.
   ========================================================= */

function initJeu() {
  const btn = document.querySelector(".btn-jeu");
  if (!btn) return;

  const teinte = document.createElement("div");
  teinte.className = "teinte-jeu";
  const panneau = document.createElement("aside");
  panneau.className = "jeu";
  panneau.setAttribute("aria-labelledby", "jeu-titre");
  panneau.innerHTML = `
    <div class="jeu-tete"><span class="titre" id="jeu-titre" data-i18n="jeu.titre"></span>
      <button class="btn-icone fermer-jeu" data-i18n-aria="fermer">×</button></div>
    <canvas tabindex="0" role="img" data-i18n-aria="jeu.titre"></canvas>
    <div class="jeu-aide" data-i18n="jeu.aide"></div>`;
  document.body.append(teinte, panneau);
  appliquerLangue();

  const canvas = panneau.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const ROUGE = "#d62828";
  const styles = getComputedStyle(document.documentElement);
  const couleur = nom => styles.getPropertyValue(nom).trim();   // couleurs de charte.css, jour et nuit

  // Étoile dessinée (même dessin que les liens), colorée en rouge
  const etoile = new Image();
  fetch("assets/img/etoile.svg").then(r => r.text()).then(svg => {
    etoile.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("currentColor", ROUGE));
  });

  let W = 300, H = 500, dpr = 1;
  function dimensionner() {
    dpr = window.devicePixelRatio || 1;
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const TAILLE = 30, GRAVITE = 0.32, SAUT = -9.6, VITESSE = 4.2;
  let joueur, plateformes, camera, score, record = Number(localStorage.getItem("record-etoile") || 0);
  let etat = "attente", gauche = false, droite = false, actif = false, boucle = null;

  function trait(x, y, w, seed) {
    // petite ligne tremblée façon dessin
    const pts = [];
    for (let i = 0; i <= 6; i++) pts.push([x + (w * i) / 6, y + Math.sin(seed * 7 + i * 1.9) * 1.6]);
    return pts;
  }
  function nouvellePlateforme(y, hauteur) {
    const w = 58 + Math.random() * 24;
    const mobile = hauteur > 1500 && Math.random() < Math.min(0.45, hauteur / 12000);
    return { x: Math.random() * (W - w), y, w, seed: Math.random() * 10, vx: mobile ? (Math.random() < .5 ? -1 : 1) * (1 + Math.random()) : 0 };
  }

  function reinitialiser() {
    dimensionner();
    joueur = { x: W / 2 - TAILLE / 2, y: H - 80, vx: 0, vy: SAUT, angle: 0 };
    camera = 0; score = 0;
    plateformes = [{ x: W / 2 - 40, y: H - 40, w: 80, seed: 1, vx: 0 }];
    for (let y = H - 110; y > -H; y -= 62 + Math.random() * 30) plateformes.push(nouvellePlateforme(y, 0));
  }

  function etape() {
    if (etat !== "jeu") return;
    joueur.vx = (droite ? VITESSE : 0) - (gauche ? VITESSE : 0);
    joueur.x += joueur.vx;
    if (joueur.x > W) joueur.x = -TAILLE;
    if (joueur.x < -TAILLE) joueur.x = W;
    joueur.vy += GRAVITE;
    const yAvant = joueur.y + TAILLE;
    joueur.y += joueur.vy;
    joueur.angle += joueur.vx * 0.03;

    plateformes.forEach(p => {
      if (p.vx) { p.x += p.vx; if (p.x < 0 || p.x + p.w > W) p.vx *= -1; }
      const pied = joueur.y + TAILLE;
      if (joueur.vy > 0 && yAvant <= p.y && pied >= p.y &&
          joueur.x + TAILLE * 0.75 > p.x && joueur.x + TAILLE * 0.25 < p.x + p.w) {
        joueur.y = p.y - TAILLE; joueur.vy = SAUT;
      }
    });

    // La caméra suit l'étoile vers le haut
    const limite = camera + H * 0.4;
    if (joueur.y < limite) camera = joueur.y - H * 0.4;
    score = Math.max(score, Math.round((H - 80 - joueur.y) / 10));

    plateformes = plateformes.filter(p => p.y < camera + H + 20);
    let plusHaute = Math.min(...plateformes.map(p => p.y));
    while (plusHaute > camera - 40) {
      plusHaute -= 62 + Math.random() * Math.min(48, 30 + score / 60);
      plateformes.push(nouvellePlateforme(plusHaute, score * 10));
    }

    if (joueur.y > camera + H) {
      etat = "perdu";
      if (score > record) { record = score; localStorage.setItem("record-etoile", record); }
    }
  }

  function dessiner() {
    const papier = couleur("--papier"), encre = couleur("--encre");
    ctx.fillStyle = papier; ctx.fillRect(0, 0, W, H);
    // lignes de carnet
    ctx.strokeStyle = "rgba(37,125,224,.12)"; ctx.lineWidth = 1;
    const dec = ((-camera) % 22 + 22) % 22;
    for (let y = dec; y < H; y += 22) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    ctx.strokeStyle = couleur("--encre-douce"); ctx.lineWidth = 2.5; ctx.lineCap = "round"; ctx.lineJoin = "round";
    plateformes.forEach(p => {
      const pts = trait(p.x, p.y - camera, p.w, p.seed);
      ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
      if (p.vx) { ctx.beginPath(); ctx.moveTo(p.x + 4, p.y - camera + 5); ctx.lineTo(p.x + p.w - 4, p.y - camera + 5); ctx.setLineDash([3, 5]); ctx.stroke(); ctx.setLineDash([]); }
    });

    ctx.save();
    ctx.translate(joueur.x + TAILLE / 2, joueur.y - camera + TAILLE / 2);
    ctx.rotate(joueur.angle);
    if (etoile.complete && etoile.naturalWidth) ctx.drawImage(etoile, -TAILLE / 2, -TAILLE / 2, TAILLE, TAILLE * 0.9);
    ctx.restore();

    ctx.fillStyle = encre;
    ctx.font = '22px "MonAlphabet", cursive';
    ctx.textAlign = "left";
    ctx.fillText(`${t("jeu.score")} ${score}`, 10, 26);
    ctx.textAlign = "right";
    ctx.font = '16px "MonAlphabet", cursive';
    ctx.fillText(`${t("jeu.record")} ${record}`, W - 10, 24);

    if (etat !== "jeu") {
      ctx.globalAlpha = .85; ctx.fillStyle = papier; ctx.fillRect(0, H / 2 - 60, W, 120); ctx.globalAlpha = 1;
      ctx.fillStyle = encre; ctx.textAlign = "center";
      if (etat === "perdu") { ctx.font = '38px "MonAlphabet", cursive'; ctx.fillText(t("jeu.perdu"), W / 2, H / 2 - 8); }
      ctx.fillStyle = couleur("--encre-douce");
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillText(t("jeu.debut"), W / 2, H / 2 + 28);
    }
  }

  function tic() {
    etape(); dessiner();
    boucle = requestAnimationFrame(tic);
  }

  function demarrer() { reinitialiser(); etat = "jeu"; }

  function activer(on) {
    actif = on;
    document.body.classList.toggle("jeu-actif", on);
    btn.setAttribute("aria-pressed", String(on));
    panneau.inert = !on;
    if (on) { reinitialiser(); etat = "attente"; if (!boucle) tic(); canvas.focus({ preventScroll: true }); }
    else { cancelAnimationFrame(boucle); boucle = null; gauche = droite = false; }
  }
  panneau.inert = true;

  btn.addEventListener("click", () => activer(!actif));
  panneau.querySelector(".fermer-jeu").addEventListener("click", () => activer(false));
  canvas.addEventListener("click", () => { if (etat !== "jeu") demarrer(); });

  // Contrôles tactiles : toucher la moitié gauche ou droite du jeu
  canvas.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse") return;
    if (etat !== "jeu") { demarrer(); return; }
    const r = canvas.getBoundingClientRect();
    if (e.clientX < r.left + r.width / 2) gauche = true; else droite = true;
  });
  canvas.addEventListener("pointerup", () => { gauche = droite = false; });

  const dialogueOuvert = () => document.querySelector("dialog[open]");
  window.addEventListener("keydown", e => {
    if (!actif || dialogueOuvert()) return;
    const champ = e.target.closest("input, textarea, select, [contenteditable]");
    if (champ) return;
    if (e.key === "ArrowLeft") { gauche = true; e.preventDefault(); }
    else if (e.key === "ArrowRight") { droite = true; e.preventDefault(); }
    else if (e.key === "Enter" && etat !== "jeu" && !e.target.closest("button, a")) { demarrer(); e.preventDefault(); }
  });
  window.addEventListener("keyup", e => {
    if (e.key === "ArrowLeft") gauche = false;
    if (e.key === "ArrowRight") droite = false;
  });
  window.addEventListener("resize", () => { if (actif) dimensionner(); });
}
