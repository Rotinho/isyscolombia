import { isActive, todayInColombia } from "./PromoBanner.utils";

const promos = [...document.querySelectorAll<HTMLElement>("[data-promo]")];
const today = todayInColombia();
// Cerrada, no vuelve a salir en este navegador; una promoción distinta sí.
const storageKey = "promo-cerrada";
const idOf = (promo: HTMLElement) => `${promo.dataset.from} ${promo.textContent?.trim()}`;
const dismissed = () => {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
};
const preview = new URLSearchParams(window.location.search).has("promo");
const current = promos.find((promo) => {
  if (promo.dataset.example !== undefined) {
    return false;
  }
  return isActive(promo.dataset.from ?? "", promo.dataset.until ?? "", today);
});
const shown = preview ? promos.find((promo) => promo.dataset.example !== undefined) : current;
if (shown && (preview || dismissed() !== idOf(shown))) {
  shown.hidden = false;
  shown.querySelector("[data-promo-close]")?.addEventListener("click", () => {
    shown.hidden = true;
    try {
      localStorage.setItem(storageKey, idOf(shown));
    } catch {
      // Sin almacenamiento (modo privado): se cierra solo por esta visita.
    }
  });
}
