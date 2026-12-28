const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const format = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ".");

function count(node) {
  const target = Number(node.dataset.count);
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(Math.max((now - start) / 1200, 0), 1);
    node.textContent = format(Math.round(target * (1 - (1 - t) ** 3)));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function onFirstView(nodes, run) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      run(entry.target);
    }
  });
  for (const node of nodes) observer.observe(node);
}

if (!still) {
  // Solo se oculta lo que aún no está en pantalla: sin JS todo se ve.
  const below = [...document.querySelectorAll(".section > .wrap")].filter(
    (node) => node.getBoundingClientRect().top > window.innerHeight,
  );
  for (const node of below) node.classList.add("reveal", "is-hidden");
  onFirstView(below, (node) => node.classList.remove("is-hidden"));
  onFirstView(document.querySelectorAll("[data-count]"), count);
}

// El botón flotante sobra mientras se ve el de la portada.
const fab = document.querySelector(".fab");
new IntersectionObserver(([entry]) => {
  fab.classList.toggle("is-away", entry.isIntersecting);
}).observe(document.querySelector(".hero .actions"));
