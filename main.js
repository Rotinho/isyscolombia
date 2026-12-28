const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
}

// El botón flotante sobra mientras se ve el de la portada.
const fab = document.querySelector(".fab");
new IntersectionObserver(([entry]) => {
  fab.classList.toggle("is-away", entry.isIntersecting);
}).observe(document.querySelector(".hero .actions"));

// Sin JS el formulario igual abre WhatsApp con lo escrito.
document.querySelector(".form").addEventListener("submit", (event) => {
  event.preventDefault();
  const kind = document.querySelector("#order-kind").value;
  const technician = document.querySelector("#order-technician").checked ? " Soy técnico." : "";
  const detail = document.querySelector("#order-detail").value.trim();
  const text = `Hola, necesito: ${kind}.${technician} ${detail}`;
  window.open(`${event.target.action}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

const header = document.querySelector(".header");
const shade = () => header.classList.toggle("is-scrolled", window.scrollY > 0);
window.addEventListener("scroll", shade, { passive: true });
shade();
