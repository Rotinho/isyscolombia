# Diseño de IS&S Colombia

Cómo se ve y cómo habla la marca, y con qué piezas está hecha la web. Léelo antes de tocar interfaz.

- **Para el equipo de IS&S:** la página [`/marca.html`](src/pages/marca.astro), con descargas y textos para copiar.
- **Para quien programa (persona o agente):** este documento.
- **Los valores mandan en el código:** `src/styles/tokens.css`. Si algo aquí no coincide, gana el código y se corrige este archivo.

## Idea

Moderno y minimalista: poco texto, mucho aire, el azul de la marca y un mosaico de figuras simples. Cada sección lleva a una conversación por WhatsApp.

## Logo

| Forma      | Archivo en `public/`  | Cuándo                                  |
| ---------- | --------------------- | --------------------------------------- |
| Símbolo    | `logo.svg`            | El nombre ya está cerca, o es un avatar |
| Horizontal | `logo-horizontal.svg` | Espacios anchos                         |
| Vertical   | `logo-vertical.svg`   | Espacios altos                          |

Cada uno tiene su versión `-blanco.svg` para fondos azules, y su PNG en `public/marca/`.

- Aire alrededor: al menos un cuarto de su alto.
- No estirar, no recolorear, sin sombras ni contornos.

## Color

| Nombre        | Token        | Valor     | Uso                                |
| ------------- | ------------ | --------- | ---------------------------------- |
| Azul de marca | `--brand`    | `#03298C` | Logo, botones, títulos y franjas   |
| Azul noche    | `--fg`       | `#010C2A` | Texto (`--brand` al 30 % en negro) |
| Gris texto    | `--muted`    | `#525A6E` | Texto secundario (mezcla)          |
| Gris fondo    | `--tint`     | `#F4F4F5` | Secciones alternas                 |
| Blanco        | `--bg`       | `#FFFFFF` | Fondo base                         |
| Sobre azul    | `--on-brand` | `#FFFFFF` | Texto y botones sobre azul         |

`--accent` (`#3F95EA`) solo tiñe las superficies de las tarjetas (`--surface`); no es un color de marca para textos ni botones. Las sombras llevan el azul (`--shadow`); sobre azul, blancas (`--shadow-light`).

## Tipografía

**Instrument Sans** (400–700), alojada en `public/fonts/` con su licencia OFL. Sin fuente monoespaciada: las cifras usan `.number` (ancho fijo).

| Tamaño              | Dónde                                |
| ------------------- | ------------------------------------ |
| `--font-size-title` | Título del hero y `.statement-large` |
| `--font-size-xl`    | `.heading` y `.statement`            |
| `--font-size-lg`    | `.lead` y `.card-title`              |
| `--font-size-md`    | Texto corrido                        |
| `--font-size-sm`    | Menú y etiquetas                     |

Títulos en 700; botones y enlaces en 500. No agregar tamaños nuevos sin necesidad: la coherencia entre títulos importa más que el énfasis.

## Espacio y forma

- Escala: `--space-xs` · `sm` · `md` · `lg` · `xl`.
- Por función: `--section-pad` (arriba y abajo de cada sección), `--gap-block` (entre título, contenido y botones), `--gap-title` (título y bajada), `--pad-card`.
- Esquinas: `--radius` en tarjetas, `--radius-pill` en botones y encabezado.
- Ancho máximo `--width-page`. No hay contenedor con margen: cada elemento a ancho completo pone su `gutter`.
- Área táctil mínima: `--size-touch`.

## Mosaico

Rejilla de cuadros, círculos y triángulos (`ui/Tiles`).

- Casi todo en gris muy suave; **máximo dos figuras azules**, lejos del texto.
- En el hero se mueve y se desvanece hacia abajo; en contacto, sobre azul, entra por la derecha.
- En las demás secciones, un pedazo quieto en una esquina, alternando arriba-derecha y abajo-izquierda. Intensidad: variables `--art-*`.
- Nunca tapa contenido ni clics.

## Movimiento

Sutil y con un motivo: el título rota palabras, las figuras saltan de celda, el recorrido se llena y el año cuenta al entrar en vista, las tarjetas y botones suben al pasar el cursor, y la promoción baja desde el encabezado. Todo se apaga con `prefers-reduced-motion`, y la página se lee completa sin JavaScript.

## Voz

- De tú, frases cortas, sin tecnicismos.
- Decir qué hacemos y qué sigue.
- Nada que no se pueda cumplir: sin cifras inventadas ni plazos sin confirmar.
- Sin dirección física. La cobertura (Ibagué, Tolima, Bogotá) va solo en los datos para buscadores.
- Teléfonos: `(320) 444 1838`.
- Cada enlace de WhatsApp llega con un mensaje que dice qué se tocó.

Textos listos: `src/data/brand.ts`.

## Promociones (banners)

Pestaña azul translúcida que baja desde el encabezado y se queda arriba con él. Más angosta que el encabezado, con su mismo radio y sin sombra.

### Poner una

1. Agrega un objeto en `src/data/promos.ts`:

   ```ts
   export const promos: Promo[] = [
     {
       text: "Este diciembre, descuentos en accesorios.",
       message: "Hola, quiero saber de los descuentos en accesorios.",
       from: "2027-12-01",
       until: "2027-12-31",
     },
   ];
   ```

2. `bun run dev` y mira la página. Antes de su fecha no se ve: para probar el texto, pon `from` en hoy y devuélvelo después.
3. Publica la web.

| Campo           | Qué es                                                                              |
| --------------- | ----------------------------------------------------------------------------------- |
| `text`          | Qué y cuándo, en una frase corta. La flecha se agrega sola. Si no cabe, se desliza. |
| `message`       | Lo que llega escrito a WhatsApp.                                                    |
| `from`, `until` | `AAAA-MM-DD`, hora de Colombia, ambos días incluidos.                               |

- Se ve **una sola**: la primera vigente de la lista.
- Vencida, se oculta sola. Las vencidas se pueden borrar cuando quieras.
- Quien la cierra no vuelve a verla en ese navegador, salvo que cambie el texto o `from`.
- Una promo programada no se ve, pero sí está en el código de la página: nada secreto.
- Solo promociones reales y confirmadas, con fecha de fin.
- En desarrollo, `/?promo` muestra una de ejemplo sin tocar los datos.

### Publicación para acompañarla

Cambia `promo` en `src/data/pieces.ts`, corre `bun run piezas` y descarga `public/marca/publicacion-promo.png` (o desde `/marca.html`).

## Componentes

Antes de crear uno, revisa esta tabla.

### Base (`components/ui/`)

| Componente     | Para qué                                           | Props                                                                 |
| -------------- | -------------------------------------------------- | --------------------------------------------------------------------- |
| `Section`      | Toda sección: espaciado, fondo y figura de esquina | `id`, `tint`, `art`, `class`                                          |
| `SectionArt`   | La figura de esquina (lo usa `Section`)            | `viewBox`, `position`, `onBrand`                                      |
| `Button`       | Botón o enlace con forma de botón                  | `variant` (`solid`, `ghost`, `light`), `icon`, `iconPosition`, `href` |
| `Card`         | Superficie de tarjeta                              | `as` (`a`, `li`, `div`)                                               |
| `Icon`         | Íconos propios                                     | `name`, `size` (`md`, `lg`), `label`                                  |
| `OfferSection` | Sección de tarjetas que llevan a WhatsApp          | `id`, `title`, `offers`, `action`, `art`                              |
| `OfferCard`    | Una de esas tarjetas                               | `offer`, `action`                                                     |
| `Scroller`     | Fila deslizable con sombra donde queda contenido   | El hijo lleva `.track`; flechas opcionales con `data-step`            |
| `TextMarquee`  | Una línea que se desliza si no cabe                | `text`, `class`                                                       |
| `Tiles`        | Definición del mosaico (`<use href="#tiles">`)     | Una sola vez por página                                               |

- **Botones:** `solid` sobre claro, `light` sobre azul, `ghost` para acciones secundarias. Un solo ícono por botón. El texto nunca parte en dos líneas: si no cabe, se desliza. Flecha al final solo si lleva a ver algo; WhatsApp al inicio.
- **Tarjetas que se tocan:** deben notarse (enlace con flecha, o tarjeta blanca sobre azul que sube).
- **`Scroller`:** la sombra es del color del fondo (`--shade`).

### Cómo se usan

Los textos que se repiten en listas van en `src/data/`, no dentro del componente.

**Sección nueva** (`art` es opcional; alterna la esquina respecto a la sección anterior):

```astro
<Section id="garantia" tint art={{ viewBox: "600 0 300 300", position: "top-right" }}>
  <div class="title-group gutter">
    <h2 class="heading">Garantía</h2>
    <p class="lead">Una frase que explique la sección.</p>
  </div>
  <p class="actions gutter">
    <Button href={whatsappUrl("Hola, quiero preguntar por la garantía.")} icon="whatsapp">
      Preguntar por WhatsApp
    </Button>
  </p>
</Section>
```

Para que salga en el menú, agrega su `href` en `src/data/navigation.ts`. Para una franja azul, sigue el ejemplo de `Problems`: define `--section-bg`, `--lead-color`, `--shade` y `--focus-ring`, y usa `art.onBrand`.

**Sección de tarjetas** (la lista es `Offer[]`: `icon`, `title`, `text`, `message`):

```astro
<OfferSection
  id="cursos"
  title="Cursos"
  offers={courses}
  action="Más información"
  art={{ viewBox: "900 100 300 300", position: "bottom-left" }}
/>
```

**Botones**

```astro
<Button href={url} icon="whatsapp">Escríbenos</Button>
<Button variant="light" href={url} icon="whatsapp">Sobre azul</Button>
<Button variant="ghost" href={url} icon="arrowRight" iconPosition="end">Ver más</Button>
<Button data-accion>Sin href es un &lt;button&gt;</Button>
```

**Tarjeta e ícono**

```astro
<Card as="li">
  <Icon name="network" size="lg" />
  <h3 class="card-title">Título</h3>
  <p class="muted">Texto.</p>
</Card>
<Icon name="facebook" label="Facebook" /> <!-- label solo si el ícono va solo -->
```

**Fila deslizable** (las flechas son opcionales y van junto al `Scroller`, no dentro):

```astro
<Scroller>
  <ul class="grid track swipe">…</ul>
</Scroller>
```

**Encabezado:** lo que pongas dentro de `<Header>` cuelga de su borde inferior (hoy, `PromoBanner`).

**Sección del manual**

```astro
<BrandSection title="Fotos" lead="Cómo deben verse." tint>
  <BrandGrid>…</BrandGrid>
</BrandSection>
```

### Secciones (`components/home/`)

En orden: `Header`, `Hero`, `Problems`, `Process`, `OfferSection` (Servicios y Tienda), `About`, `Clients`, `Contact`. Aparte: `PromoBanner` (cuelga de `Header`, solo con promoción vigente; ver «Promociones»), `FloatingButton` (WhatsApp en celular) y `SeoHead`.

### Manual (`components/brand/`)

`BrandSection` (`title`, `lead`, `tint`), `BrandGrid`, `LogoCard` (`label`, `color`), `ColorSwatch` (`color`), `TextCard` (`title`, `text`), `PieceCard` (`file`, `alt`, `download`), `CopyButton` (`text`, `label`).

### Clases globales (`styles/global.css`)

| Clase                                                                          | Para qué                                 |
| ------------------------------------------------------------------------------ | ---------------------------------------- |
| `.wrap`, `.gutter`                                                             | Ancho máximo y margen lateral            |
| `.stack`, `.split`, `.grid`                                                    | Columna, dos columnas, rejilla           |
| `.title-group`                                                                 | Título con su bajada                     |
| `.heading`, `.statement`, `.statement-large`, `.lead`, `.card-title`, `.muted` | Texto                                    |
| `.actions`, `.link`, `.button-with-icon`                                       | Fila de botones, enlace, ícono con texto |
| `.number`                                                                      | Cifras de ancho fijo                     |
| `.swipe`                                                                       | Rejilla que en celular se desliza        |

## Accesibilidad

Foco visible, enlace «Saltar al contenido», nombre accesible en botones de solo ícono, y el sitio usable con teclado.

## Piezas para redes

Publicación 1080×1080 y estado 1080×1920, en blanco y en azul: mosaico arriba, logo horizontal, título, dos líneas y WhatsApp. Están en `public/marca/`. Se regeneran con `bun run piezas` (textos en `src/data/pieces.ts`).
