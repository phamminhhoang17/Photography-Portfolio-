(function () {
  const grid = document.getElementById("gallery");
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  const photos = typeof PHOTOS !== "undefined" ? PHOTOS : [];
  let index = 0;

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function label(p) {
    return [p.project, p.location].filter(Boolean).join(" · ");
  }

  photos.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = "card";
    fig.tabIndex = 0;
    const meta = label(p);
    const hasLabel = p.project || p.location || p.caption;
    fig.innerHTML = `
      ${hasLabel ? `<figcaption class="label">
        ${p.project ? `<strong>${esc(p.project)}</strong>` : ""}
        ${p.location ? `<span>${esc(p.location)}</span>` : ""}
        ${p.caption ? `<span>${esc(p.caption)}</span>` : ""}
      </figcaption>` : ""}
      <div class="frame"><img src="${esc(p.src)}" alt="${esc(p.caption || meta || "IFAD field photograph")}" loading="lazy"></div>`;
    const open = () => openLightbox(i);
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
    grid.appendChild(fig);
  });

  function show() {
    const p = photos[index];
    lbImg.src = p.src;
    lbImg.alt = p.caption || label(p);
    lbCap.textContent = [label(p), p.caption].filter(Boolean).join(" — ");
  }
  function openLightbox(i) {
    index = i;
    show();
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }
  function close() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  }
  function step(d) {
    index = (index + d + photos.length) % photos.length;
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

  const y = new Date().getFullYear();
  document.getElementById("year").textContent = y;
  document.getElementById("year-top").textContent = y;
})();
