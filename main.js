const header = document.querySelector(".header");
const shade = () => header.classList.toggle("is-scrolled", window.scrollY > 0);
window.addEventListener("scroll", shade, { passive: true });
shade();

// El botón flotante sobra mientras se ve el de la portada.
const fab = document.querySelector(".fab");
new IntersectionObserver(([entry]) => {
  fab.classList.toggle("is-away", entry.isIntersecting);
}).observe(document.querySelector(".hero .actions"));

// Cada zona deslizable marca hacia qué lado queda contenido; las flechas son opcionales.
for (const scroller of document.querySelectorAll(".scroller")) {
  const track = scroller.querySelector(".track");
  const arrows = scroller.parentElement.querySelectorAll(".arrow");
  const edges = () => {
    const end = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 1;
    const atEnd = track.scrollLeft >= end - 1;
    scroller.classList.toggle("has-before", !atStart);
    scroller.classList.toggle("has-after", !atEnd);
    for (const arrow of arrows) {
      arrow.disabled = Number(arrow.dataset.step) < 0 ? atStart : atEnd;
    }
  };
  track.addEventListener("scroll", edges, { passive: true });
  new ResizeObserver(edges).observe(track);
  for (const arrow of arrows) {
    arrow.addEventListener("click", () => {
      const card = track.firstElementChild.getBoundingClientRect().width;
      const gap = Number.parseFloat(getComputedStyle(track).columnGap);
      track.scrollBy({ left: Number(arrow.dataset.step) * (card + gap) });
    });
  }
}

// En celular el botón del menú dice en qué sección estás.
const menu = document.querySelector(".nav");
const current = document.querySelector(".menu-current");
const links = [...menu.querySelectorAll(".nav-link")];
const locate = () => {
  const line = header.getBoundingClientRect().bottom + window.innerHeight / 4;
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const active = bottom
    ? links.at(-1)
    : links.findLast(
        (link) => document.querySelector(link.hash).getBoundingClientRect().top <= line,
      );
  const chosen = active ?? links[0];
  current.textContent = chosen.textContent;
  for (const link of links) {
    link.toggleAttribute("aria-current", link === chosen);
  }
};
window.addEventListener("scroll", locate, { passive: true });
locate();
menu.addEventListener("click", (event) => {
  if (event.target.closest(".nav-link") && menu.matches(":popover-open")) {
    menu.hidePopover();
  }
});

// El recorrido se llena al llegar a él; sin JS se ve completo.
const route = document.querySelector(".route");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  route.classList.add("is-waiting");
  // Empieza con el recorrido bien a la vista; al salir del todo se rearma para la próxima vez.
  new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio >= 0.6) {
        route.classList.remove("is-waiting");
      } else if (!entry.isIntersecting) {
        route.classList.add("is-waiting");
      }
    },
    { threshold: [0, 0.6] },
  ).observe(route);
}

// El año sube desde 2000 cada vez que entra en vista; sin JS se lee el definitivo.
const year = document.querySelector(".since-year");
const last = Number(year.textContent);
const first = Number(year.dataset.from);
const countDuration = 1400;
let frame = 0;
const count = () => {
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / countDuration, 1);
    const eased = 1 - (1 - progress) ** 3;
    year.textContent = Math.round(first + (last - first) * eased);
    if (progress < 1) {
      frame = requestAnimationFrame(step);
    }
  };
  frame = requestAnimationFrame(step);
};
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let ready = true;
  new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio >= 0.6 && ready) {
        ready = false;
        count();
      } else if (!entry.isIntersecting) {
        ready = true;
        cancelAnimationFrame(frame);
        year.textContent = first;
      }
    },
    { threshold: [0, 0.6] },
  ).observe(year);
}
