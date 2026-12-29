// El recorrido se llena al llegar a él; sin JS se ve completo.
const route = document.querySelector("[data-route]");
if (route && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  route.classList.add("is-waiting");
  // Empieza con el recorrido bien a la vista; al salir del todo se rearma para la próxima vez.
  new IntersectionObserver(
    ([entry]) => {
      if (!entry) {
        return;
      }
      if (entry.intersectionRatio >= 0.6) {
        route.classList.remove("is-waiting");
      } else if (!entry.isIntersecting) {
        route.classList.add("is-waiting");
      }
    },
    { threshold: [0, 0.6] },
  ).observe(route);
}
