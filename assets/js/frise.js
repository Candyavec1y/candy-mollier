/* =========================================================
   Frise chronologique (textes repris du CV)
   debut / fin : années incluses (2025–2027 = de début 2025 à fin 2027)
   ========================================================= */

const CATEGORIES = ["formation", "experience", "stage", "projets", "associatif"];

const PARCOURS = [
  // Formation
  { cat: "formation", debut: 2023, fin: 2025,
    fr: { titre: "Lycée Masséna — Classes préparatoires PCSI / PC*", lieu: "Nice", texte: "Mathématiques, physique, chimie ; préparation aux concours des grandes écoles." },
    en: { titre: "Lycée Masséna — Classes préparatoires (CPGE), PCSI / PC*", lieu: "Nice, France", texte: "Intensive undergraduate programme in maths, physics and chemistry for top engineering school entrance exams." } },
  { cat: "formation", debut: 2025, fin: 2028,
    fr: { titre: "Centrale Lille — Diplôme d'ingénieur généraliste", lieu: "Lille", texte: "Diplôme d'ingénieur généraliste (grade de master). Formation pluridisciplinaire : informatique, mathématiques, sciences de l'ingénieur. Certificat MOOC Gestion de projet." },
    en: { titre: "Centrale Lille — Master of Engineering", lieu: "Lille, France", texte: "Master of Engineering (Diplôme d'Ingénieur), general engineering. Multidisciplinary curriculum: computer science, mathematics, engineering, management. Certificate in Project Management (MOOC)." } },
  { cat: "formation", debut: 2027, fin: 2027,
    fr: { titre: "Université de Beihang — Semestre de mobilité internationale", lieu: "Pékin", texte: "Semestre de mobilité internationale." },
    en: { titre: "Beihang University — International exchange semester", lieu: "Beijing, China", texte: "International exchange semester." } },

  // Expériences
  { cat: "experience", debut: 2021, fin: 2021,
    fr: { titre: "Fille au pair — Famille d'accueil", lieu: "Berlin, Allemagne", texte: "Immersion d'un mois en famille : garde d'enfants, pratique de l'allemand, interculturalité." },
    en: { titre: "Au pair — Host family", lieu: "Berlin, Germany", texte: "One-month immersion: childcare, German language practice, cross-cultural adaptation." } },
  { cat: "experience", debut: 2021, fin: 2026,
    fr: { titre: "Bénévole — Événements sportifs régionaux", lieu: "Nice", texte: "Missions régulières sur des événements sportifs (service, remise de médailles)." },
    en: { titre: "Volunteer — Regional sporting events", lieu: "Nice, France", texte: "Regular assignments at sporting events (catering service, medal ceremonies)." } },
  { cat: "experience", debut: 2024, fin: 2025,
    fr: { titre: "Agente de caisse (intérim) — Piscines municipales", lieu: "Nice", texte: "Encaissements et accueil du public en parallèle des études." },
    en: { titre: "Cashier (temporary work) — Municipal swimming pools", lieu: "Nice, France", texte: "Handled payments and customer service alongside full-time studies." } },

  // Stage
  { cat: "stage", debut: 2026, fin: 2026,
    fr: { titre: "Stage ouvrier — Soditech (secteur spatial)", lieu: "Cannes", texte: "Un mois en production : travail à la chaîne, exigences qualité, milieu industriel." },
    en: { titre: "Production operator intern — Soditech (space industry)", lieu: "Cannes, France", texte: "One-month shop-floor internship: assembly line, quality standards, industrial operations." } },

  // Projets
  { cat: "projets", debut: 2025, fin: 2027,
    fr: { titre: "Site web communautaire — Jardins de pluie de la MEL", lieu: "En cours", texte: "Plateforme pour faire connaître les jardins de pluie et mobiliser les habitants autour d'un enjeu environnemental local." },
    en: { titre: "Community website — Rain gardens, Lille Metropolitan Area", lieu: "In progress", texte: "Platform to raise awareness of rain gardens and engage local residents around an urban environmental issue." } },
  { cat: "projets", debut: 2025, fin: 2027,
    fr: { titre: "MAMMEX", lieu: "", texte: "Système expert d'aide au diagnostic du cancer du sein (intelligence artificielle)." },
    en: { titre: "MAMMEX", lieu: "", texte: "Expert system for breast cancer diagnosis support (artificial intelligence)." } },
  { cat: "projets", debut: 2025, fin: 2027,
    fr: { titre: "OR'CHESTRE", lieu: "", texte: "Outil d'aide à la décision pour les chirurgiens : optimisation de la planification des blocs opératoires." },
    en: { titre: "OR'CHESTRE", lieu: "", texte: "Decision-support tool for surgeons: operating room and surgical scheduling optimisation for hospitals." } },
  { cat: "projets", debut: 2025, fin: 2027,
    fr: { titre: "PAINT", lieu: "", texte: "Logiciel de dessin : programmation orientée objet (Java) et interface graphique." },
    en: { titre: "PAINT", lieu: "", texte: "Drawing software: object-oriented programming (Java) and graphical user interface." } },
  { cat: "projets", debut: 2025, fin: 2027,
    fr: { titre: "Imprimante 3D Delta", lieu: "", texte: "Construction d'une imprimante 3D de type Delta." },
    en: { titre: "Delta 3D printer", lieu: "", texte: "Built a Delta-type 3D printer." } },

  // Associatif
  { cat: "associatif", debut: 2025, fin: 2027,
    fr: { titre: "Présidente et cofondatrice — Maquillage à Centrale (MAC)", lieu: "Centrale Lille", texte: "Cofondation et présidence de l'association de maquillage." },
    en: { titre: "Co-founder & President — Maquillage à Centrale (MAC)", lieu: "Centrale Lille", texte: "Co-founded and chairs the make-up society." } },
  { cat: "associatif", debut: 2025, fin: 2027,
    fr: { titre: "Responsable communication — Centrale Lille Inclusion (CLIC)", lieu: "Centrale Lille", texte: "Communication de l'association Centrale Lille Inclusion." },
    en: { titre: "Communications Officer — Centrale Lille Inclusion (CLIC)", lieu: "Centrale Lille", texte: "In charge of communications for the Centrale Lille Inclusion society." } },
  { cat: "associatif", debut: 2025, fin: 2027,
    fr: { titre: "Responsable logistique et informatique — CLAP", lieu: "Centrale Lille", texte: "Centrale Lille Audiovisuel Production, l'association de cinéma." },
    en: { titre: "IT & Logistics Manager — CLAP", lieu: "Centrale Lille", texte: "Centrale Lille Audiovisuel Production, the film society." } },
  { cat: "associatif", debut: 2025, fin: 2027,
    fr: { titre: "Secrétaire — Bureau des Arts (BDA)", lieu: "Centrale Lille", texte: "Secrétariat du Bureau des Arts de Centrale Lille." },
    en: { titre: "Secretary — Arts Society (Bureau des Arts)", lieu: "Centrale Lille", texte: "Secretary of the Centrale Lille Arts Society." } }
];

function initFrise(racine) {
  const PX_AN = 240;            // largeur d'une année
  const H_LIGNE = 2.6 * 16;     // hauteur d'une ligne d'items (px)
  const annees = PARCOURS.flatMap(p => [p.debut, p.fin]);
  const anMin = Math.min(...annees), anMax = Math.max(...annees) + 1;
  const actives = new Set(CATEGORIES);

  const legende = racine.querySelector(".legende");
  const defile = racine.querySelector(".frise-defile");
  const frise = racine.querySelector(".frise");

  // Légende interactive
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

  function dessiner() {
    const l = langue();
    frise.innerHTML = "";
    frise.style.width = (anMax - anMin) * PX_AN + 90 + "px";

    for (let a = anMin; a <= anMax; a++) {
      const g = document.createElement("div");
      g.className = "frise-annee";
      g.style.left = (a - anMin) * PX_AN + "px";
      g.textContent = a;
      g.setAttribute("aria-hidden", "true");
      frise.append(g);
    }

    CATEGORIES.filter(c => actives.has(c)).forEach(cat => {
      const items = PARCOURS.filter(p => p.cat === cat).sort((a, b) => a.debut - b.debut || b.fin - a.fin);
      // Répartition en lignes sans chevauchement
      const lignes = [];
      items.forEach(it => {
        let i = lignes.findIndex(fin => fin <= it.debut);
        if (i === -1) { i = lignes.length; lignes.push(0); }
        lignes[i] = it.fin + 1; it._ligne = i;
      });

      const voie = document.createElement("section");
      voie.className = "frise-voie";
      voie.setAttribute("aria-label", t("cat." + cat));
      voie.innerHTML = `<span class="frise-voie-nom">${t("cat." + cat)}</span>`;
      const zone = document.createElement("div");
      zone.style.position = "relative";
      zone.style.height = lignes.length * H_LIGNE + "px";
      voie.append(zone);

      items.forEach(it => {
        const txt = it[l];
        const b = document.createElement("button");
        b.type = "button";
        b.className = "item";
        b.style.setProperty("--c", `var(--cat-${cat})`);
        b.style.left = (it.debut - anMin) * PX_AN + 6 + "px";
        b.style.width = (it.fin + 1 - it.debut) * PX_AN - 12 + "px";
        b.style.top = it._ligne * H_LIGNE + "px";
        b.setAttribute("aria-expanded", "false");
        const dates = it.debut === it.fin ? it.debut : `${it.debut} – ${it.fin}`;
        b.innerHTML = `<span class="item-titre">${txt.titre}</span>
          <span class="item-detail"><span class="item-dates">${dates}</span>${txt.lieu ? " · " + txt.lieu : ""}<br>${txt.texte}</span>`;
        zone.append(b);
      });
      frise.append(voie);
    });
  }

  // Ouvrir / fermer un item
  frise.addEventListener("click", e => {
    if (defile.dataset.glisse === "1") return;
    const b = e.target.closest(".item"); if (!b) return;
    const ouvrir = !b.classList.contains("ouvert");
    frise.querySelectorAll(".item.ouvert").forEach(x => { x.classList.remove("ouvert"); x.setAttribute("aria-expanded", "false"); });
    if (ouvrir) { b.classList.add("ouvert"); b.setAttribute("aria-expanded", "true"); }
  });
  document.addEventListener("click", e => {
    if (!frise.contains(e.target)) frise.querySelectorAll(".item.ouvert").forEach(x => { x.classList.remove("ouvert"); x.setAttribute("aria-expanded", "false"); });
  });

  // Défilement par glisser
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

  racine.querySelector(".frise-g").addEventListener("click", () => defile.scrollBy({ left: -PX_AN * 2, behavior: "smooth" }));
  racine.querySelector(".frise-d").addEventListener("click", () => defile.scrollBy({ left: PX_AN * 2, behavior: "smooth" }));

  document.addEventListener("langchange", () => { construireLegende(); dessiner(); });
  construireLegende();
  dessiner();
}
