import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://isyscolombia.netlify.app",
  // Espacios como en HTML normal: el modo "jsx" pegaría palabras entre líneas.
  compressHTML: true,
  // dist/marca.html, no dist/marca/index.html.
  build: { format: "file" },
  devToolbar: { enabled: false },
  server: { port: 4226, host: true },
  vite: {
    // Conserva los prefijos -webkit- que Safari anterior todavía necesita.
    build: { cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4"] },
    server: {
      strictPort: true,
      // conversacion.txt es privada: que el servidor no la entregue por la red.
      fs: { deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "conversacion.txt"] },
    },
  },
});
