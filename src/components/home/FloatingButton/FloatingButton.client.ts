// El botón flotante sobra mientras se ve el de la portada.
const fab = document.querySelector("[data-fab]");
const heroActions = document.querySelector("[data-hero-actions]");

if (fab && heroActions) {
  new IntersectionObserver(([entry]) => {
    fab.classList.toggle("is-away", entry?.isIntersecting ?? false);
  }).observe(heroActions);
}
