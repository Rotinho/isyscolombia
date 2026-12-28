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

// El botón flotante sobra mientras se ve el de la portada.
const fab = document.querySelector(".fab");
new IntersectionObserver(([entry]) => {
  fab.classList.toggle("is-away", entry.isIntersecting);
}).observe(document.querySelector(".hero .actions"));
