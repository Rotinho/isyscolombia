import { LOOP_DELAY_MS, PX_PER_SECOND } from "./TextMarquee.constants";

// Da una vuelta, para un momento y vuelve a empezar: con `infinite` no habría pausa igual
// para textos de largo distinto. Sin movimiento (preferencia del sistema) no hace nada.
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

for (const marquee of still ? [] : document.querySelectorAll<HTMLElement>("[data-marquee]")) {
  const track = marquee.querySelector<HTMLElement>("[data-marquee-track]");
  const text = marquee.querySelector<HTMLElement>("[data-marquee-text]");
  const copy = marquee.querySelector<HTMLElement>("[data-marquee-copy]");
  if (!track || !text || !copy) {
    continue;
  }
  let timer: ReturnType<typeof setTimeout> | undefined;

  const stop = () => {
    clearTimeout(timer);
    marquee.removeAttribute("data-moving");
  };
  const schedule = () => {
    stop();
    timer = setTimeout(() => marquee.setAttribute("data-moving", ""), LOOP_DELAY_MS);
  };
  // Se mide al cambiar el ancho o el texto, también cuando pasa de oculto a visible.
  const measure = () => {
    const overflow = text.scrollWidth > marquee.clientWidth + 1;
    marquee.toggleAttribute("data-overflow", overflow);
    copy.hidden = !overflow;
    if (!overflow) {
      stop();
      return;
    }
    const distance = text.scrollWidth + (Number.parseFloat(getComputedStyle(track).columnGap) || 0);
    marquee.style.setProperty("--marquee-distance", `${distance}px`);
    marquee.style.setProperty("--marquee-duration", `${distance / PX_PER_SECOND}s`);
    schedule();
  };
  const observer = new ResizeObserver(measure);
  observer.observe(marquee);
  observer.observe(text);
  track.addEventListener("animationend", schedule);
}
