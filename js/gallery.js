(function () {
  const grid = document.getElementById("gallery-grid");
  const images = typeof galleryImages !== "undefined" ? galleryImages : [];

  if (!grid || !images.length) return;

  grid.innerHTML = "";

  images.forEach((item) => {
    const fig = document.createElement("figure");
    fig.className = "gallery-item photo";

    const img = document.createElement("img");
    img.src = `images/gallery/${item.file}`;
    img.alt = item.caption || "Flynn Yard Service — past work";
    img.loading = "lazy";
    fig.appendChild(img);

    if (item.caption) {
      const cap = document.createElement("figcaption");
      cap.textContent = item.caption;
      fig.appendChild(cap);
    }

    grid.appendChild(fig);
  });
})();
