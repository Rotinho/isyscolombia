# Web de IS&S Colombia

Página de una sola vista más un manual de marca. Astro + TypeScript, salida estática.

```sh
bun install
bun run dev        # http://localhost:4226 (manual en /marca.html)
bun run build      # deja el sitio en dist/
bun run lint
bun run typecheck
```

Netlify lo publica con `netlify.toml`.

| Documento                | Qué tiene                                 |
| ------------------------ | ----------------------------------------- |
| [`DESIGN.md`](DESIGN.md) | Marca, color, letra, voz y componentes    |
| [`CLAUDE.md`](CLAUDE.md) | Estructura, recetas para agregar y reglas |

El manual para el equipo está en `/marca.html`: no aparece en el menú ni en buscadores, pero cualquiera con la dirección puede verlo.

El logo es `public/logo.svg` y sus variantes. Las imágenes para redes, para compartir y los PNG del logo se regeneran con `bun run piezas` (solo macOS).
