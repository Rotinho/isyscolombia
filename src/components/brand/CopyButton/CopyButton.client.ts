// Copia al portapapeles; si el navegador no lo permite (sin https), avisa.
for (const button of document.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
  const label = button.textContent;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? "");
      button.textContent = "Copiado";
    } catch {
      button.textContent = "Mantén presionado el texto para copiarlo";
    }
    setTimeout(() => {
      button.textContent = label;
    }, 2000);
  });
}
