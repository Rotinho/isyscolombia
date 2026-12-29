// Cada zona deslizable marca hacia qué lado queda contenido; las flechas son opcionales.
for (const scroller of document.querySelectorAll<HTMLElement>("[data-scroller]")) {
  const track = scroller.querySelector<HTMLElement>(".track");
  if (!track) {
    continue;
  }
  const arrows = scroller.parentElement?.querySelectorAll<HTMLButtonElement>("[data-step]") ?? [];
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
      const card = track.firstElementChild?.getBoundingClientRect().width ?? 0;
      const gap = Number.parseFloat(getComputedStyle(track).columnGap);
      track.scrollBy({ left: Number(arrow.dataset.step) * (card + gap) });
    });
  }
}
