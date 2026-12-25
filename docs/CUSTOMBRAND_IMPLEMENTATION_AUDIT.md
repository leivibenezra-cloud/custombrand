# CustomBrand: auditoría de base

Fecha: 25/12/2026. Escrita antes de los cambios, sobre el commit `49de515`. Cada punto se verificó en el código o en la página armada.

## Arquitectura

Generador estático propio, en Node, sin dependencias. No hay framework, base de datos ni servidor.

| Archivo | Qué hace |
| --- | --- |
| `sitio/contenido.mjs` | Datos del negocio, 5 categorías disponibles, 22 prendas, rubros, técnicas, pasos y preguntas |
| `sitio/catalogo.mjs` | 99 ideas (`a-confirmar` o `concepto`) y las zonas y técnicas de las prendas disponibles |
| `sitio/colecciones.mjs` | 8 colecciones y su portada |
| `sitio/diseno.mjs` | Encabezado, pie y portada del sitio |
| `sitio/armar.mjs` | Plantillas de todas las demás páginas, sitemap y robots |
| `sitio/public/assets/marca.css` | Todo el estilo |
| `sitio/public/assets/sitio.js` | Menú, filtros, ficha y pedido |
| `sitio/public/assets/probador.js` | Probador de logo |
| `sitio/revisar.mjs` | Control de enlaces, títulos, H1, descripciones, imágenes y datos estructurados |

156 páginas: portada, catálogo, 13 categorías, 22 fichas disponibles, 99 fichas de ideas, 3 rubros, 9 de colecciones, 5 de ayuda, pedido, probador y 404.

- **Colores:** `fotos` en cada prenda, como `f(número, color, qué se ve)`. Los números son de fotos del sitio anterior, que ya no se usan. `armar.mjs` las reemplaza a todas por `p-<id>.jpg`.
- **Estado:** las prendas de `contenido.mjs` son disponibles; las de `catalogo.mjs` llevan `estado`.
- **WhatsApp:** función `wa()`, botón `#enviar` del pedido y enlaces de las fichas. **Mail:** botón `#mail`. No hay formularios que manden datos a un servidor.
- **Letras:** Special Gothic (400 a 700), Special Gothic Condensed One, Special Gothic Expanded One y Graduate. Archivos `woff2` propios, subconjunto latino.
- **Cortes de pantalla:** 700, 900, 1100/1101, 1200 y 1440 px. Menú de pantalla completa hasta 1100 px.
- **SEO:** título, descripción, canónica, Open Graph, `BreadcrumbList`, `Organization`, `WebSite`, sitemap y robots. Solo en `--publicar`; la muestra lleva `noindex`. Ideas y colecciones llevan `noindex` siempre.
- **Accesibilidad que ya había:** `lang="es-AR"`, enlace para saltar al contenido, foco visible, etiquetas en los campos, Escape en los menús, `prefers-reduced-motion`.

## Componentes compartidos

`tarjeta`, `grilla`, `img`, `migas`, `preguntas`, `cierre`, `arte` (portada de colección), `encabezado` y `pie`.

La tarjeta ya era una sola función, pero mostraba datos distintos: las disponibles sin estado ni categoría, y las ideas sin categoría.

## Errores confirmados

1. **Buzo canguro:** la foto es azul marino y el color inicial decía "Rojo". Causa: `PORTADA.canguro` apuntaba a 160 (Rojo) en vez de 157 (Azul marino). Se compararon las 22 fotos con su color inicial: es el único caso.
2. **Ninguna prenda cambia de imagen al cambiar de color.** Todos los colores apuntan al mismo archivo. Al filtrar el catálogo por color pasa lo mismo.
3. **La galería repite la foto:** los dos recuadros de detalle son recortes ampliados de la misma imagen.
4. **Logo del pie invisible:** el archivo ya es blanco y el filtro `invert(1)` lo volvía negro sobre negro.
5. **Portada:** en "Cada deporte, sus colores" y "Mucho más que ropa" el texto queda pegado a la foto. `.mundo-texto` no tenía estilos.
6. **Huecos en las grillas:** la primera tarjeta ocupaba 2 x 2 sin mirar cuántas había. Con 4, 6 u 8 productos quedaban espacios vacíos.
7. **"Consultar por WhatsApp" en la ficha** mandaba solo el nombre de la prenda, sin lo elegido.
8. **Técnica y lugar del logo** se guardaban por prenda y no por color: al agregar un segundo color se pisaba lo elegido para el primero.
9. **Pedido sin control:** se podía enviar vacío, no marcaba campos obligatorios y al recargar se perdía lo escrito.
10. **"Mi pedido"** lleva a un pedido de presupuesto, no a un seguimiento.
11. **Celular:** el menú no tenía "Buscar". El campo de búsqueda está dentro de "Filtros", que arranca cerrado.
12. **Open Graph de los rubros:** se pasaba un número de foto vieja, así que los tres compartían la imagen por defecto.
13. **Compartir una ficha:** la dirección no guardaba el color al cambiarlo.

## A verificar a mano

- iPhone y Android reales, lector de pantalla y zoom al 200 %.
- Envío real de un mensaje de WhatsApp y de un mail.
- Textos que no coinciden con la imagen conceptual (rompeviento, con corte y matelaseado de chicos): el dueño tiene que decir cuál manda.

## Riesgos

- `pages.mjs` reescribe rutas con expresiones regulares: un atributo nuevo con una ruta hay que probarlo también en GitHub Pages.
- Pedidos ya guardados en `localStorage`: el formato nuevo tiene que leer el anterior.
- Las direcciones no se tocan, así que no hay redirecciones que hacer.

## Orden

Ver `CUSTOMBRAND_FIX_PLAN.md`.
