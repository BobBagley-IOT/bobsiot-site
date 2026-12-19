(function () {
  const projects = window.PROJECTS || [];
  const site = window.SITE || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Site details
  $("site-name").textContent = site.name || "Bobs IoT";
  $("hero-title").textContent = site.name || "Bobs IoT";
  $("hero-tagline").textContent = site.tagline || "";
  $("about-text").textContent = site.about || "";
  $("footer-name").textContent = site.name || "";
  $("year").textContent = new Date().getFullYear();
  document.title = (site.name || "Bobs IoT") + " — Projects";

  const contact = [];
  if (site.email) contact.push(`<a class="btn primary" href="mailto:${esc(site.email)}">Email me</a>`);
  if (site.github) contact.push(`<a class="btn" href="${esc(site.github)}" target="_blank" rel="noopener">GitHub</a>`);
  if (site.linkedin) contact.push(`<a class="btn" href="${esc(site.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  $("contact-links").innerHTML = contact.join("") || `<p>Add your email or GitHub in <code>projects.js</code> to show contact links here.</p>`;

  // Stats
  const allTags = [...new Set(projects.flatMap((p) => p.tags || []))].sort();
  const live = projects.filter((p) => (p.status || "").toLowerCase() === "live").length;
  $("stats").innerHTML = [
    [projects.length, "projects"],
    [live, "live"],
    [allTags.length, "technologies"],
  ].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");

  // Filters
  let activeTag = "All";
  let query = "";
  function renderFilters() {
    $("filters").innerHTML = ["All", ...allTags].map((t) =>
      `<button class="chip${t === activeTag ? " active" : ""}" data-tag="${esc(t)}" aria-pressed="${t === activeTag}">${esc(t)}</button>`
    ).join("");
  }
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    activeTag = b.dataset.tag;
    renderFilters();
    renderGrid();
  });
  $("search").addEventListener("input", (e) => { query = e.target.value.trim().toLowerCase(); renderGrid(); });

  // Cards
  const palettes = [["#22d3a6", "#4f8cff"], ["#f5b942", "#f56f42"], ["#a78bfa", "#4f8cff"], ["#22d3a6", "#a3e635"], ["#f472b6", "#a78bfa"]];
  function initials(name) {
    return name.replace(/^Example:\s*/i, "").split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  }
  function card(p, i) {
    const [a, b] = palettes[i % palettes.length];
    const status = p.status || "";
    const cls = status.toLowerCase().replace(/\s+/g, "-");
    const thumb = p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.name)} screenshot" loading="lazy">`
      : `<div class="initials" style="background:linear-gradient(135deg,${a},${b})">${esc(initials(p.name || "?"))}</div>`;
    const l = p.links || {};
    const links = [
      l.demo && `<a class="btn primary" href="${esc(l.demo)}" target="_blank" rel="noopener">Live demo</a>`,
      l.download && `<a class="btn primary" href="${esc(l.download)}" target="_blank" rel="noopener">Download</a>`,
      l.github && `<a class="btn" href="${esc(l.github)}" target="_blank" rel="noopener">Source</a>`,
    ].filter(Boolean).join("");
    return `<article class="card">
      <div class="thumb">${thumb}</div>
      <div class="card-body">
        <div class="card-top"><h3>${esc(p.name)}</h3>${status ? `<span class="status ${cls}">${esc(status)}</span>` : ""}</div>
        <p>${esc(p.description)}</p>
        <div class="tags">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}${p.year ? `<span class="tag">${esc(p.year)}</span>` : ""}</div>
        <div class="links">${links}</div>
      </div>
    </article>`;
  }
  function renderGrid() {
    const list = projects.filter((p) => {
      const tagOk = activeTag === "All" || (p.tags || []).includes(activeTag);
      const text = [p.name, p.description, ...(p.tags || [])].join(" ").toLowerCase();
      return tagOk && (!query || text.includes(query));
    });
    $("grid").innerHTML = list.map(card).join("");
    $("empty").hidden = list.length > 0;
  }

  renderFilters();
  renderGrid();
})();
