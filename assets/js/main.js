// Portfolio de Clinton : affiche les projets et certifications à partir des fichiers JSON du dossier data/.
// Pour ajouter un projet, il suffit de modifier data/projects.json (voir README.md).

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
));

async function loadJSON(path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) throw new Error(`Impossible de charger ${path}`);
  return res.json();
}

function initials(title) {
  return title.split(/\s+/).filter((w) => /^[A-Za-zÀ-ÿ]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

function projectCard(p) {
  const visual = p.image
    ? `<img src="${esc(p.image)}" alt="" loading="lazy">`
    : `<div class="card-placeholder">${esc(p.sigle || initials(p.titre))}</div>`;
  return `
    <a class="project-card${p.vedette ? " featured" : ""}" href="projet.html?id=${encodeURIComponent(p.id)}">
      <div class="card-visual">${visual}</div>
      <div class="card-body">
        <p class="card-meta">${esc(p.categorie)} · ${esc(p.annee)}${p.vedette ? ' <span class="badge">À la une</span>' : ""}</p>
        <h3>${esc(p.titre)}</h3>
        <p>${esc(p.resume)}</p>
        <ul class="chips small">${(p.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <span class="card-link">Voir le projet →</span>
      </div>
    </a>`;
}

async function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  try {
    const projects = await loadJSON("data/projects.json");
    projects.sort((a, b) => (b.vedette === true) - (a.vedette === true));
    grid.innerHTML = projects.map(projectCard).join("");
  } catch (e) {
    grid.innerHTML = `<p class="muted">Les projets n'ont pas pu être chargés.</p>`;
    console.error(e);
  }
}

async function renderCerts() {
  const grid = document.getElementById("certs-grid");
  if (!grid) return;
  try {
    const certs = await loadJSON("data/certifications.json");
    grid.innerHTML = certs.map((c) => `
      <a class="cert-card" href="${esc(c.fichier)}" target="_blank" rel="noopener">
        ${c.image ? `<img src="${esc(c.image)}" alt="Certificat ${esc(c.titre)}" loading="lazy">` : ""}
        <div class="cert-body">
          <h3>${esc(c.titre)}</h3>
          <p>${esc(c.organisme)}</p>
          <p class="muted">${esc(c.date)}</p>
        </div>
      </a>`).join("");
  } catch (e) {
    grid.innerHTML = `<p class="muted">Les certifications n'ont pas pu être chargées.</p>`;
    console.error(e);
  }
}

async function renderProjectDetail() {
  const box = document.getElementById("project-detail");
  if (!box) return;
  const id = new URLSearchParams(location.search).get("id");
  try {
    const projects = await loadJSON("data/projects.json");
    const p = projects.find((x) => x.id === id);
    if (!p) {
      box.innerHTML = `<h1>Projet introuvable</h1><p><a href="index.html#projets">Retour aux projets</a></p>`;
      return;
    }
    document.title = `${p.titre} · Clinton ALE GONH-GOH`;
    const list = (items) => `<ul class="detail-list">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
    box.innerHTML = `
      <p class="card-meta">${esc(p.categorie)} · ${esc(p.annee)}</p>
      <h1 class="detail-title">${esc(p.titre)}</h1>
      <p class="detail-lead">${esc(p.resume)}</p>
      ${p.liens && p.liens.length ? `<div class="detail-links">${p.liens.map((l, i) =>
        `<a class="btn ${i === 0 ? "btn-primary" : "btn-ghost"}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>` : ""}
      <div class="detail-grid">
        <div>
          ${p.contexte ? `<h2>Contexte</h2><p>${esc(p.contexte)}</p>` : ""}
          ${p.realisations && p.realisations.length ? `<h2>Réalisations</h2>${list(p.realisations)}` : ""}
        </div>
        <aside class="detail-aside">
          ${p.technologies && p.technologies.length ? `<h3>Technologies</h3><ul class="chips small">${p.technologies.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          ${p.role ? `<h3>Mon rôle</h3><p>${esc(p.role)}</p>` : ""}
          ${p.equipe ? `<h3>Équipe</h3><p>${esc(p.equipe)}</p>` : ""}
        </aside>
      </div>
      ${p.galerie && p.galerie.length ? `
        <h2>Galerie</h2>
        <div class="gallery">${p.galerie.map((g) => `
          <figure>
            <button class="gallery-item" data-src="${esc(g.src)}" data-caption="${esc(g.legende)}">
              <img src="${esc(g.src)}" alt="${esc(g.legende)}" loading="lazy">
            </button>
            <figcaption>${esc(g.legende)}</figcaption>
          </figure>`).join("")}
        </div>` : ""}
      <p class="back"><a href="index.html#projets">← Retour aux projets</a></p>`;
    setupLightbox();
  } catch (e) {
    box.innerHTML = `<p class="muted">Le projet n'a pas pu être chargé.</p>`;
    console.error(e);
  }
}

function setupLightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;
  const img = lb.querySelector("img");
  const cap = lb.querySelector(".lightbox-caption");
  document.querySelectorAll(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      img.src = btn.dataset.src;
      img.alt = btn.dataset.caption;
      cap.textContent = btn.dataset.caption;
      lb.hidden = false;
    });
  });
  const close = () => { lb.hidden = true; img.src = ""; };
  lb.addEventListener("click", (e) => { if (e.target !== img) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
}

document.getElementById("year").textContent = new Date().getFullYear();
setupNav();
renderProjects();
renderCerts();
renderProjectDetail();
