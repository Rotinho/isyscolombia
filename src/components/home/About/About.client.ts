// El año sube desde 2000 cada vez que entra en vista; sin JS se lee el definitivo.
const duration = 1400;
const year = document.querySelector<HTMLElement>("[data-since-year]");

if (year && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const last = Number(year.textContent);
  const first = Number(year.dataset.from);
  let frame = 0;
  let ready = true;
  const count = () => {
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      year.textContent = String(Math.round(first + (last - first) * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };
    frame = requestAnimationFrame(step);
  };
  new IntersectionObserver(
    ([entry]) => {
      if (!entry) {
        return;
      }
      if (entry.intersectionRatio >= 0.6 && ready) {
        ready = false;
        count();
      } else if (!entry.isIntersecting) {
        ready = true;
        cancelAnimationFrame(frame);
        year.textContent = String(first);
      }
    },
    { threshold: [0, 0.6] },
  ).observe(year);
}
