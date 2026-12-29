# IS&S Colombia — web y manual de marca

Astro 7 + TypeScript, salida estática. Páginas: `/` (`src/pages/index.astro`) y `/marca.html` (manual de marca, `noindex`, fuera del menú).

Antes de tocar interfaz, lee [`DESIGN.md`](DESIGN.md): marca, voz, componentes que ya existen con ejemplos de uso, y cómo poner una promoción.

## Comandos

- `bun run dev` — puerto **4226** (fijado en `astro.config.mjs`; registro en `~/Code/Shared/dev-proxy/REGISTRO.md`). Lanzado por un agente, Astro puede quedar en segundo plano: `bunx astro dev stop | status | logs`.
- `bun run lint` · `bun run typecheck` · `bun run build` · `bun run piezas`

## Dónde está cada cosa

```
src/
  data/            contenido: textos, servicios, teléfonos, mensajes de WhatsApp
  components/ui/   piezas reutilizables (Button, Card, Icon, Section, Scroller, OfferSection…)
  components/home/ secciones de la web
  components/brand/ piezas del manual de marca
  layouts/         <head> común
  styles/          tokens.css (todo valor visual), global.css (utilidades), tiles.css (mosaico)
  utils/           funciones puras
public/            se copia tal cual (logos, fuente, PNG de marca)
```

## Recetas

| Para agregar…                                                     | Haz esto                                                                                                                                                                                |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Un problema, servicio o producto                                  | Un objeto en `src/data/problems.ts`, `services.ts` o `shop.ts`. Los datos para buscadores salen de ahí.                                                                                 |
| Un paso, opinión, red social, enlace de menú o palabra del título | Su archivo en `src/data/`. La animación del título está calculada para **seis** palabras.                                                                                               |
| Una promoción en la franja                                        | Un objeto en `src/data/promos.ts`; pasos en `DESIGN.md`, «Promociones».                                                                                                                 |
| Una sección del manual                                            | `<BrandSection title lead>` en `pages/marca.astro`.                                                                                                                                     |
| Un texto listo o un color del manual                              | `src/data/brand.ts`                                                                                                                                                                     |
| Un ícono                                                          | Su dibujo (interior de un SVG 24×24, trazo) en `components/ui/Icon/Icon.constants.ts`; el nombre queda tipado solo.                                                                     |
| Una sección nueva                                                 | `components/home/<Nombre>/<Nombre>.astro` + `.module.css`, usando `<Section>`, y súmala a `pages/index.astro`. Si va al menú, `data/navigation.ts` (el `id` de la sección = el `href`). |
| Una sección de tarjetas                                           | `<OfferSection>` con su lista en `data/`.                                                                                                                                               |

## Reglas de código

- Una carpeta por componente; sus estilos en su `.module.css`. Lógica de navegador en `<Nombre>.client.ts`, enganchada con atributos `data-*`, nunca por clase de módulo.
- Importa con el alias `@/`.
- Todo valor visual sale de una variable de `styles/tokens.css`.
- Estilos por clase, nunca por etiqueta. Espaciado con `gap`.
- `global.css` va en `@layer base`: cualquier estilo de componente le gana.
- `conversacion.txt` es privado: nunca al repo, al build ni a la red.
- Si agregas o cambias un componente, una regla de marca o un color, actualiza `DESIGN.md`.

## Imágenes

`bun run piezas` (solo macOS) regenera los logos blancos, los PNG de `public/marca/`, `og.png` y `apple-touch-icon.png`. Córrelo si cambian el logo, el teléfono, las figuras o los textos de `src/data/pieces.ts`, y revisa las imágenes antes de guardarlas.
