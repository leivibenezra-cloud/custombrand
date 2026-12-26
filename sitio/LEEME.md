# Sitio de CustomBrand

- `contenido.mjs`: todos los textos, prendas, colores y datos del negocio. Es lo que se edita.
- `diseno.mjs`: encabezado, pie y portada. `colecciones.mjs`: las 8 colecciones. `catalogo.mjs`: productos por confirmar y conceptos.
- `public/assets/marca.css`: todo el aspecto (colores, letras, tamaños, estructura).
- `armar.mjs`: arma las páginas. `node armar.mjs` crea la muestra en `dist/`, oculta para Google.
- `revisar.mjs`: controla enlaces, títulos y fotos. `node revisar.mjs`.
- `node armar.mjs --publicar`: crea el sitio final en `publicar/`, con sitemap y visible para Google. Antes hay que poner el dominio real en `contenido.mjs`.

## Qué página busca cada consulta

Consultas tomadas del autocompletado de Google Argentina (muestra qué se escribe, no cuántas veces).

| Página | Búsqueda principal |
| --- | --- |
| `/camperas-personalizadas/` | camperas personalizadas |
| `/buzos-personalizados/` | buzos personalizados |
| `/remeras-personalizadas/` | remeras personalizadas por mayor |
| `/gorras-y-pilusos-personalizados/` | gorras personalizadas, pilusos personalizados |
| `/indumentaria-para-empresas/` | uniformes para empresas, indumentaria corporativa, camperas para empresas con logo |
| `/camperas-para-clubes/` | camperas para clubes deportivos, camperas para equipos |
| `/ropa-para-colegios/` | buzos para colegios |

Fichas de prenda: "<prenda> personalizada con logo" (por ejemplo "campera bomber personalizada"). Lo arman `tituloPrenda` y `descPrenda` en `armar.mjs`.

Pendiente de confirmar: camperas de egresados (es muy buscado; solo conviene la página si el negocio las hace).


Portada de cada prenda: lista `PORTADA` en `armar.mjs`. Estado del desarrollo: `../docs/IMPLEMENTATION_PROGRESS.md`.
