(function () {
  const grid = document.getElementById("project-grid");
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  let current = { photos: [], index: 0 };

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  (window.PROJECTS || PROJECTS || []).forEach((p, i) => {
    const photos = p.photos || [];
    const card = document.createElement("article");
    card.className = "project-card";
    const cover = photos.length
      ? `<img src="${esc(photos[0].src)}" alt="${esc(photos[0].caption || p.title)}" loading="lazy">`
      : `<div class="placeholder"><span>Photos coming soon</span></div>`;
    card.innerHTML = `
      <div class="cover">${cover}
        ${photos.length > 1 ? `<span class="count">${photos.length} photos</span>` : ""}
      </div>
      <div class="meta">
        <p class="num">${String(i + 1).padStart(2, "0")}</p>
        <h3>${esc(p.title)}</h3>
        <p class="loc">${esc(p.location)}${p.year ? " · " + esc(p.year) : ""}</p>
        ${p.summary ? `<p class="summary">${esc(p.summary)}</p>` : ""}
      </div>`;
    if (photos.length) {
      card.classList.add("clickable");
      card.tabIndex = 0;
      const open = () => openLightbox(photos, 0);
      card.addEventListener("click", open);
      card.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
    }
    grid.appendChild(card);
  });

  function show() {
    const ph = current.photos[current.index];
    lbImg.src = ph.src;
    lbImg.alt = ph.caption || "";
    lbCap.textContent = ph.caption || "";
  }
  function openLightbox(photos, index) {
    current = { photos, index };
    show();
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }
  function close() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  }
  function step(d) {
    const n = current.photos.length;
    current.index = (current.index + d + n) % n;
    show();
  }

  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", () => step(-1));
  lb.querySelector(".lb-next").addEventListener("click", () => step(1));
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
