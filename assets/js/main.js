(() => {
  const PROJECTS = window.PROJECTS;
  const TECH = window.TECH;
  const CATEGORIES = window.CATEGORIES;
  const GH = window.GH;

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 21h16"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
  };

  const repoUrl = (p) => `${GH}/${p.repo}`;

  /* ---------- Onda (capa do nanoAudio e painel do hero) ---------- */
  function waveSVG(bars = 64, seed = 7) {
    let x = seed;
    const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
    const w = 100 / bars;
    let rects = "";
    for (let i = 0; i < bars; i++) {
      const env = Math.sin((i / bars) * Math.PI) * 0.75 + 0.25;
      const h = Math.max(4, env * (30 + rnd() * 70));
      rects += `<rect x="${(i * w + w * 0.2).toFixed(2)}" y="${(50 - h / 2).toFixed(2)}" width="${(w * 0.6).toFixed(2)}" height="${h.toFixed(2)}" rx="0.6" style="--i:${i}"/>`;
    }
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="currentColor" aria-hidden="true" class="wave">${rects}</svg>`;
  }

  function genCover(p) {
    const hue = p.cover?.hue ?? 38;
    if (p.cover?.wave) {
      return `<div class="gen-cover gen-cover--wave" style="--hue:${hue}" aria-hidden="true">${waveSVG(56, 11)}<span class="gen-cover__name">${esc(p.name)}</span></div>`;
    }
    return `<div class="gen-cover" style="--hue:${hue}" aria-hidden="true"><code class="gen-cover__code">${p.cover?.code ?? ""}</code><span class="gen-cover__name">${esc(p.name)}</span></div>`;
  }

  function mediaFor(p, eager = false) {
    if (!p.images.length || p.coverFirst) return genCover(p);
    const img = p.images[0];
    return `<img src="${img.src}" alt="${esc(img.alt)}" ${img.fit ? `data-fit="${img.fit}"` : ""} loading="${eager ? "eager" : "lazy"}" decoding="async">`;
  }

  /* Ícone da tecnologia: SVG colorido, SVG mono (pintado via máscara) ou um ponto colorido */
  function techIcon(t) {
    const info = TECH[t];
    if (info?.icon && info.mono) return `<img class="tag__icon only-dark" src="assets/img/tech/${info.icon}-dark.svg" alt="" aria-hidden="true" width="16" height="16"><img class="tag__icon only-light" src="assets/img/tech/${info.icon}-light.svg" alt="" aria-hidden="true" width="16" height="16">`;
    if (info?.icon) return `<img class="tag__icon" src="assets/img/tech/${info.icon}.svg" alt="" aria-hidden="true" width="16" height="16">`;
    return `<span class="tag__dot" style="--_c:${info?.color ?? "var(--color-text-subtle)"}" aria-hidden="true"></span>`;
  }
  const tagHTML = (t) => `<li class="tag">${techIcon(t)}${esc(t)}</li>`;
  const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  const privateBadge = `<span class="private-note">${LOCK} Código privado</span>`;

  /* ---------- Destaques ---------- */
  function renderFeatured() {
    const el = $("#featured-list");
    el.innerHTML = PROJECTS.filter((p) => p.featured).map((p) => `
      <article class="feature reveal">
        <div class="feature__media">${mediaFor(p, true)}</div>
        <div class="feature__body">
          <div class="feature__meta"><span class="eyebrow">${esc(CATEGORIES[p.category])}</span><span>${p.year}</span></div>
          <h3 class="feature__title">${esc(p.name)}</h3>
          <p class="feature__desc">${esc(p.summary)}</p>
          ${p.highlights ? `<ul class="feature__highlights">${p.highlights.slice(0, 3).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
          <ul class="tag-list" aria-label="Tecnologias">${p.tech.slice(0, 7).map(tagHTML).join("")}</ul>
          <div class="feature__actions">
            <button class="btn btn--primary" data-open="${p.id}">Ver detalhes ${ICONS.arrow}</button>
            ${p.live ? `<a class="btn" href="${p.live}" target="_blank" rel="noopener">${ICONS.external} Ver online</a>` : ""}
            ${p.repo ? `<a class="btn btn--ghost" href="${repoUrl(p)}" target="_blank" rel="noopener">${ICONS.github} Código</a>` : privateBadge}
          </div>
        </div>
      </article>`).join("");
  }

  /* ---------- Grade + filtros ---------- */
  const state = { category: "all", query: "" };

  function renderFilters() {
    const counts = PROJECTS.reduce((acc, p) => ((acc[p.category] = (acc[p.category] || 0) + 1), acc), {});
    const items = [["all", "Todos", PROJECTS.length], ...Object.entries(CATEGORIES).map(([k, v]) => [k, v, counts[k] || 0])];
    $("#filters").innerHTML = items.map(([k, label, n]) =>
      `<button class="chip" type="button" data-cat="${k}" aria-pressed="${state.category === k}">${esc(label)} <span class="chip__count">${n}</span></button>`
    ).join("");
  }

  function matches(p) {
    if (state.category !== "all" && p.category !== state.category) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return [p.name, p.summary, p.repo ?? "", ...p.tech].join(" ").toLowerCase().includes(q);
  }

  function renderGrid() {
    const list = PROJECTS.filter(matches);
    $("#grid").innerHTML = list.length ? list.map((p) => `
      <article class="card">
        <div class="card__media">
          ${mediaFor(p)}
          <span class="card__badge">${esc(CATEGORIES[p.category])}</span>
        </div>
        <div class="card__body">
          <div class="card__top">
            <h3 class="card__title"><button type="button" data-open="${p.id}">${esc(p.name)}</button></h3>
            <span class="card__year">${p.year}</span>
          </div>
          <p class="card__desc">${esc(p.summary)}</p>
          <div class="card__foot">
            <ul class="tag-list" aria-label="Tecnologias">${p.tech.slice(0, 3).map(tagHTML).join("")}${p.tech.length > 3 ? `<li class="tag">+${p.tech.length - 3}</li>` : ""}</ul>
            <div class="card__links">
              ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" aria-label="Abrir ${esc(p.name)} online">${ICONS.external}</a>` : ""}
              ${p.repo ? `<a href="${repoUrl(p)}" target="_blank" rel="noopener" aria-label="Código de ${esc(p.name)} no GitHub">${ICONS.github}</a>` : `<span class="card__lock" title="Código privado" aria-label="Código privado">${LOCK}</span>`}
            </div>
          </div>
        </div>
      </article>`).join("")
      : `<p class="empty">Nenhum projeto encontrado para “${esc(state.query)}”. <button class="btn btn--sm" type="button" data-reset>Limpar filtros</button></p>`;
    $("#grid-status").textContent = `${list.length} projeto${list.length === 1 ? "" : "s"} exibido${list.length === 1 ? "" : "s"}`;
  }

  /* ---------- Stack: todas as tecnologias agrupadas, com contagem ---------- */
  function renderStack() {
    const count = {};
    PROJECTS.forEach((p) => p.tech.forEach((t) => (count[t] = (count[t] || 0) + 1)));
    const groups = {};
    Object.keys(count).forEach((t) => {
      const g = TECH[t]?.group ?? "Outros";
      (groups[g] ||= []).push(t);
    });
    const order = ["Linguagens", "Frameworks & bibliotecas", "Sistemas & áudio", "Dados & APIs", "Build, deploy & ferramentas", "Conceitos", "Outros"];
    $("#stack-list").innerHTML = order.filter((g) => groups[g]).map((g) => `
      <div class="stack__group reveal">
        <h3>${esc(g)}</h3>
        <ul class="tag-list">${groups[g].sort((a, b) => count[b] - count[a] || a.localeCompare(b)).map((t) => `
          <li><button class="tag" type="button" data-tech="${esc(t)}" title="Ver projetos com ${esc(t)}">
            ${techIcon(t)}${esc(t)}
            <span class="tag__n">${count[t]}</span></button></li>`).join("")}</ul>
      </div>`).join("");

    // Os números do painel acompanham o mural
    const mural = window.MURAL || [];
    const langs = mural.filter((t) => TECH[t]?.group === "Linguagens");
    $("#stat-projects").textContent = PROJECTS.length;
    $("#stat-tech").textContent = mural.length;
    $("#stat-langs").textContent = langs.length;

    // Medidores "VU" com a quantidade de projetos por área
    const byCat = PROJECTS.reduce((acc, p) => ((acc[p.category] = (acc[p.category] || 0) + 1), acc), {});
    const max = Math.max(...Object.values(byCat));
    $("#meters").innerHTML = Object.entries(CATEGORIES).map(([k, label]) => {
      const n = byCat[k] || 0;
      const pct = Math.round((n / max) * 100);
      return `<div class="meter"><span>${esc(label.split(" ")[0])}</span>
        <span class="meter__track" role="meter" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${n}" aria-label="${esc(label)}: ${n} projetos">
          <span class="meter__fill" style="--w:${pct}%;background-size:${(10000 / Math.max(pct, 1)).toFixed(0)}% 100%"></span></span>
        <span class="meter__val">${String(n).padStart(2, "0")}</span></div>`;
    }).join("");
  }

  /* ---------- Modal ---------- */
  const modal = $("#project-modal");
  let lastFocus = null;

  function openProject(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    lastFocus = document.activeElement;
    const imgs = p.images;
    const stage = imgs.length
      ? `<img src="${imgs[0].src}" alt="${esc(imgs[0].alt)}">`
      : genCover(p);
    const thumbs = imgs.length > 1
      ? `<div class="modal__thumbs" role="group" aria-label="Galeria">${imgs.map((im, i) =>
          `<button type="button" data-img="${i}" aria-current="${i === 0}" aria-label="Imagem ${i + 1}: ${esc(im.alt)}"><img src="${im.src}" alt=""></button>`).join("")}</div>`
      : "";

    $("#modal-content").innerHTML = `
      <div class="modal__stage">${stage}</div>
      ${thumbs}
      <div class="modal__body">
        <div>
          <span class="eyebrow">${esc(CATEGORIES[p.category])} · ${p.year}</span>
          <h2 id="modal-title">${esc(p.name)}</h2>
          <div class="modal__desc">${p.description.map((d) => `<p>${esc(d)}</p>`).join("")}</div>
          ${p.highlights ? `<ul class="feature__highlights" style="margin-top:var(--space-5)">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
        </div>
        <aside class="modal__aside">
          <div>
            <h3>Tecnologias</h3>
            <ul class="tag-list">${p.tech.map(tagHTML).join("")}</ul>
          </div>
          <div>
            <h3>Links</h3>
            <div class="modal__actions">
              ${p.live ? `<a class="btn btn--primary" href="${p.live}" target="_blank" rel="noopener">${ICONS.external} Ver projeto online</a>` : ""}
              ${p.extra ? `<a class="btn ${p.live ? "" : "btn--primary"}" href="${p.extra.url}" target="_blank" rel="noopener">${ICONS.download} ${esc(p.extra.label)}</a>` : ""}
              ${p.repo ? `<a class="btn" href="${repoUrl(p)}" target="_blank" rel="noopener">${ICONS.github} Repositório no GitHub</a>` : privateBadge}
            </div>
          </div>
          <dl class="dl">
            <dt>Repositório</dt><dd>${p.repo ? esc(p.repo) : "privado"}</dd>
            <dt>Ano</dt><dd>${p.year}</dd>
          </dl>
        </aside>
      </div>`;

    modal.querySelectorAll("[data-img]").forEach((b) => b.addEventListener("click", () => {
      const im = imgs[+b.dataset.img];
      const target = $(".modal__stage img", modal);
      target.src = im.src; target.alt = im.alt;
      modal.querySelectorAll("[data-img]").forEach((x) => x.setAttribute("aria-current", x === b));
    }));

    $(".modal__scroll", modal).scrollTop = 0;
    modal.showModal();
    history.replaceState(null, "", `#projeto/${p.id}`);
  }

  function closeModal() { modal.close(); }
  modal.addEventListener("close", () => {
    history.replaceState(null, "", location.pathname + location.search);
    lastFocus?.focus?.();
  });
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  $("#modal-close").addEventListener("click", closeModal);

  /* ---------- Eventos ---------- */
  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (open) return openProject(open.dataset.open);

    const chip = e.target.closest("[data-cat]");
    if (chip) { state.category = chip.dataset.cat; renderFilters(); renderGrid(); return; }

    const tech = e.target.closest("[data-tech]");
    if (tech) {
      state.category = "all"; state.query = tech.dataset.tech;
      $("#search").value = state.query;
      renderFilters(); renderGrid();
      $("#projetos").scrollIntoView();
      return;
    }
    if (e.target.closest("[data-reset]")) {
      state.category = "all"; state.query = ""; $("#search").value = "";
      renderFilters(); renderGrid();
    }
  });
  $("#search").addEventListener("input", (e) => { state.query = e.target.value; renderGrid(); });

  /* ---------- Tema ---------- */
  const root = document.documentElement;
  const themeBtn = $("#theme-toggle");
  const syncThemeBtn = () => {
    const light = root.dataset.theme === "light";
    themeBtn.setAttribute("aria-label", light ? "Ativar tema escuro" : "Ativar tema claro");
    themeBtn.setAttribute("aria-pressed", light);
  };
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", root.dataset.theme);
    syncThemeBtn();
  });

  /* ---------- Reveal ao rolar ---------- */
  function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("is-visible"));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -5% 0px" });
    els.forEach((el) => io.observe(el));  }

  /* ---------- Init ---------- */
  $("#mural").innerHTML = (window.MURAL || []).map((t, i) =>
    `<li class="mural__item" style="--i:${i}" title="${esc(t)}">${techIcon(t)}<span>${esc(t)}</span></li>`).join("");
  $("#year").textContent = new Date().getFullYear();
  renderFeatured();
  renderFilters();
  renderGrid();
  renderStack();
  syncThemeBtn();
  setupReveal();

  const m = location.hash.match(/^#projeto\/(.+)$/);
  if (m) openProject(m[1]);
})();
