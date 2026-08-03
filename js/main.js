document.getElementById("nav-toggle").addEventListener("click", () => {
  document.getElementById("site-nav").classList.toggle("open");
});

document.querySelectorAll("#site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("site-nav").classList.remove("open");
  });
});
