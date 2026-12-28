export default {
  server: {
    port: 4226,
    strictPort: true,
    host: true,
    // conversacion.txt es privada: que el servidor no la entregue por la red.
    fs: { deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "conversacion.txt"] },
  },
};
