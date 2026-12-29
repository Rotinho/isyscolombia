const header = document.querySelector<HTMLElement>("[data-header]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
const current = document.querySelector<HTMLElement>("[data-menu-current]");

if (header && menu && current) {
  const links = [...menu.querySelectorAll<HTMLAnchorElement>("[data-nav-link]")];
  const top = (link: HTMLAnchorElement) =>
    document.querySelector(link.hash)?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;

  // En celular el botón del menú dice en qué sección estás.
  const locate = () => {
    const line = header.getBoundingClientRect().bottom + window.innerHeight / 4;
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const active = bottom ? links.at(-1) : links.findLast((link) => top(link) <= line);
    const chosen = active ?? links[0];
    current.textContent = chosen?.textContent ?? "";
    for (const link of links) {
      link.toggleAttribute("aria-current", link === chosen);
    }
  };
  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 0);
    locate();
  };
  window.addEventListener("scroll", update, { passive: true });
  update();

  menu.addEventListener("click", (event) => {
    const picked = event.target instanceof Element && event.target.closest("[data-nav-link]");
    if (picked && menu.matches(":popover-open")) {
      menu.hidePopover();
    }
  });
}
