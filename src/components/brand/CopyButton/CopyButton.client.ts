// Copia al portapapeles; si el navegador no lo permite (sin https), avisa.
for (const button of document.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
  // El texto vive en las dos copias del marquee: se cambia en ambas.
  const parts = button.querySelectorAll("[data-marquee-text], [data-marquee-copy]");
  const label = parts[0]?.textContent?.trim() ?? "";
  const show = (value: string) => {
    for (const part of parts) {
      part.textContent = value;
    }
  };
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? "");
      show("Copiado");
    } catch {
      show("Mantén presionado el texto para copiarlo");
    }
    setTimeout(() => {
      show(label);
    }, 2000);
  });
}
