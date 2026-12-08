/* Builds the page from SITE (data.js). You normally don't need to edit this file. */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const D = SITE;

  /* ---------- simple bindings ---------- */
  document.title = `${D.name} — ${D.title}`;
  document.querySelectorAll("[data-bind]").forEach((el) => (el.textContent = D[el.dataset.bind] ?? ""));
  $("#year").textContent = new Date().getFullYear();
  ["#cvBtn", "#cvBtn2"].forEach((id) => ($(id).href = D.cvFile));
  const mail = $("#emailBtn");
  mail.href = `mailto:${D.email}`;
  mail.innerHTML = `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>${esc(D.email)}`;

  /* ---------- profile photo (falls back to initials) ---------- */
  const photo = $("#profilePhoto");
  photo.onerror = () => photo.remove();
  photo.src = D.photo;

  /* ---------- socials ---------- */
  const icons = {
    scholar: '<path d="M12 4L2 9l10 5 10-5-10-5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5a3 3 0 0 0-.9-2.3c3-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12 12 0 0 0-6.4 0C6.1 1.4 5 1.7 5 1.7a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 3.5 8.7c0 5 3 6.2 6 6.5a3 3 0 0 0-.9 2.3V21"/>',
    orcid: '<circle cx="12" cy="12" r="9"/><path d="M9 8v.01M9 11v6M12.5 11v6h1.5a3 3 0 0 0 0-6h-1.5z"/>',
    scopus: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.4 0-2.6-.6-3.2-1.7"/>',
  };
  const names = { scholar: "Google Scholar", scopus: "Scopus", linkedin: "LinkedIn", github: "GitHub", orcid: "ORCID" };
  $("#socials").innerHTML = Object.entries(D.links || {})
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" title="${names[k] || k}" aria-label="${names[k] || k}"><svg viewBox="0 0 24 24">${icons[k] || '<circle cx="12" cy="12" r="9"/>'}</svg></a>`)
    .join("");

  /* ---------- stats, about, interests ---------- */
  $("#stats").innerHTML = D.stats.map((s) => `<div class="stat"><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
  $("#aboutText").innerHTML = D.about.map((p) => `<p>${esc(p)}</p>`).join("");
  const chips = (arr) => arr.map((t) => `<span class="chip">${esc(t)}</span>`).join("");
  $("#interests").innerHTML = chips(D.interests);

  /* ---------- CV ---------- */
  const timeline = (arr) =>
    arr.map((e) => `<li>
        <div class="t-period">${esc(e.period)}</div>
        <div class="t-role">${esc(e.role)}</div>
        <div class="t-org">${esc(e.org)}${e.place ? " · " + esc(e.place) : ""}</div>
        ${e.text ? `<p class="t-text">${esc(e.text)}</p>` : ""}
      </li>`).join("");
  $("#experience").innerHTML = timeline(D.experience);
  $("#education").innerHTML = timeline(D.education);
  if (!D.publications.length) {
    const profiles = Object.entries(D.links || {}).filter(([k, u]) => u && (k === "scholar" || k === "scopus"));
    $("#publications").innerHTML = `<li class="pub-profiles"><p>My full and up-to-date list of publications and citations is available on:</p>
      <div class="lec-links">${profiles.map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${names[k]} ↗</a>`).join("")}</div></li>`;
  } else $("#publications").innerHTML = D.publications.map((p) => `<li>
      <span class="pub-year">${p.year}</span>
      <div><div class="pub-title">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</div>
      <div class="pub-meta">${p.authors ? esc(p.authors) + " — " : ""}<em>${esc(p.venue)}</em>${p.details ? " · " + esc(p.details) : ""}</div></div></li>`).join("");
  $("#skills").innerHTML = D.skills.map((g) => `<div class="skill-group"><h4>${esc(g.group)}</h4><div class="chips">${chips(g.items)}</div></div>`).join("");
  $("#awards").innerHTML = D.awards.map((a) => `<li><b>${a.year}</b><span>${esc(a.text)}</span></li>`).join("");

  /* ---------- lectures with filters + search ---------- */
  const levels = ["All", ...new Set(D.lectures.map((l) => l.place))];
  let level = "All", query = "";
  $("#lectureFilters").innerHTML = levels.map((l, i) => `<button class="${i ? "" : "active"}" data-level="${esc(l)}">${esc(l)}</button>`).join("");
  function renderLectures() {
    const q = query.toLowerCase();
    const list = D.lectures.filter((l) => (level === "All" || l.place === level) &&
      (!q || [l.code, l.title, l.text, l.term].join(" ").toLowerCase().includes(q)));
    $("#lectureGrid").innerHTML = list.map((l) => {
      const links = Object.entries(l.materials || {}).filter(([, url]) => url && url !== "#").map(([name, url]) =>
        `<a href="${esc(url)}" ${url !== "#" ? 'target="_blank" rel="noopener"' : ""}>${esc(name)}</a>`).join("");
      return `<article class="lecture">
        <div class="lec-top"><span class="lec-code">${esc(l.code)}</span><span class="lec-level">${esc(l.place)}</span></div>
        <h3>${esc(l.title)}</h3><div class="lec-term">${esc(l.term)}</div>
        <p>${esc(l.text)}</p>
        ${links ? `<div class="lec-links">${links}</div>` : ""}
      </article>`;
    }).join("");
    $("#lectureEmpty").hidden = list.length > 0;
  }
  $("#lectureFilters").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    level = b.dataset.level;
    $("#lectureFilters").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    renderLectures();
  });
  $("#lectureSearch").addEventListener("input", (e) => { query = e.target.value; renderLectures(); });
  renderLectures();

  /* ---------- travel albums ---------- */
  const pin = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  const albums = D.albums || [];
  const full = (a, f) => `images/travel/${a.folder}/${f}.jpg`;
  const thumb = (a, f) => `images/travel/${a.folder}/thumbs/${f}.jpg`;
  const placeLine = (a) => [a.country, a.date].filter(Boolean).map(esc).join(" · ");
  const gallery = $("#gallery");
  let curAlbum = null;

  function renderAlbums() {
    curAlbum = null;
    gallery.className = "albums";
    gallery.innerHTML = albums.map((a, i) => `
      <button class="album reveal in" data-album="${i}">
        <span class="album-cover"><img src="${thumb(a, a.photos[0][0])}" alt="${esc(a.title)}" loading="lazy" /></span>
        <span class="album-info">
          <span class="album-title">${esc(a.title)}</span>
          ${placeLine(a) ? `<span class="g-meta">${pin}${placeLine(a)}</span>` : ""}
          <span class="album-count">${a.photos.length} photos</span>
        </span>
      </button>`).join("");
  }

  function renderAlbum(i) {
    const a = albums[i];
    curAlbum = i;
    gallery.className = "album-view";
    gallery.innerHTML = `
      <div class="album-head">
        <button class="btn btn-ghost small" id="backAlbums">← All albums</button>
        <div>
          <h3>${esc(a.title)}</h3>
          <p>${placeLine(a)}${a.text ? (placeLine(a) ? " — " : "") + esc(a.text) : ""}</p>
        </div>
      </div>
      <div class="photo-grid">
        ${a.photos.map(([f, cap], j) => `<figure class="photo" data-i="${j}">
            <img src="${thumb(a, f)}" alt="${esc(cap || a.title)}" loading="lazy" />
            ${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}
          </figure>`).join("")}
      </div>`;
    $("#backAlbums").onclick = () => { renderAlbums(); $("#travels").scrollIntoView(); };
    $("#travels").scrollIntoView();
  }

  gallery.addEventListener("click", (e) => {
    const card = e.target.closest(".album");
    if (card) return renderAlbum(+card.dataset.album);
    const ph = e.target.closest(".photo");
    if (ph) open(+ph.dataset.i);
  });
  renderAlbums();

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox");
  let cur = 0;
  function show(i) {
    const a = albums[curAlbum];
    cur = (i + a.photos.length) % a.photos.length;
    const [f, cap] = a.photos[cur];
    $("#lbMedia").innerHTML = `<img src="${full(a, f)}" alt="${esc(cap || a.title)}" />`;
    $("#lbCaption").innerHTML = `<b>${esc(cap || a.title)}</b>${placeLine(a)} <span class="lb-count">${cur + 1} / ${a.photos.length}</span>`;
  }
  const open = (i) => { show(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; };
  const close = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  $("#lbClose").onclick = close;
  $("#lbPrev").onclick = () => show(cur - 1);
  $("#lbNext").onclick = () => show(cur + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });

  /* ---------- theme ---------- */
  $("#themeToggle").onclick = () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
  };

  /* ---------- mobile menu ---------- */
  const links = $("#navLinks");
  $("#menuBtn").onclick = () => links.classList.toggle("open");
  links.addEventListener("click", (e) => { if (e.target.tagName === "A") links.classList.remove("open"); });

  /* ---------- nav state: shadow + active section ---------- */
  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });
  const navAnchors = [...links.querySelectorAll("a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

  /* ---------- reveal on scroll ---------- */
  const rev = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => rev.observe(el));
})();
