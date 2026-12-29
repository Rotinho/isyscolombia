export default {
  // Dos páginas: la web y el manual de marca.
  build: { rolldownOptions: { input: ["index.html", "marca.html"] } },
  server: {
    port: 4226,
    strictPort: true,
    host: true,
    // conversacion.txt es privada: que el servidor no la entregue por la red.
    fs: { deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "conversacion.txt"] },
  },
};
