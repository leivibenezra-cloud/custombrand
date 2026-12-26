# Auditoría de letras y tres propuestas

26/12/2026. **Se eligió la propuesta 3, Industrial.** Este documento guarda la comparación; las otras dos y el selector ya no están en el proyecto.

## Qué hay hoy
| | Medido en 12 páginas |
|---|---|
| Letras | Special Gothic (texto), Special Gothic Condensed (títulos), Special Gothic Expanded (colecciones y categorías con foto), Graduate (solo sobre las prendas) |
| Peso | 87 KB en cuatro archivos; tres se cargan por adelantado |
| Grosores | 400 y 600 en textos; los títulos tienen uno solo |
| Tamaños distintos | 26 en compu, 18 en celular |
| Combinaciones de letra, grosor y tamaño | 38 en compu, 30 en celular |
| Interlineado | Títulos de 0,98 a 1,1; textos 1,5 |
| Espacio entre letras | Ninguno definido, salvo en los campos de nombre |
| Título de portada | 71 caracteres a 55 px, todo con el mismo peso visual |

Problemas:
1. Los tamaños se definieron pieza por pieza, sin una escala.
2. Dos voces de título sin motivo: Camperas usa la ancha y Clubes la angosta.
3. El título de portada es largo y parejo: ninguna palabra manda.
4. Los nombres de producto usan la misma letra que los títulos y compiten con ellos.
5. Sin letra de reemplazo ajustada: si la fuente llega tarde, la página salta (hasta 0,23 en la prueba).

## Letras probadas
Se vieron 13 combinaciones con títulos reales. Inter, Manrope y Space Grotesk en negrita dan aspecto de empresa de software. Archivo Black funciona, pero es un archivo aparte y menos ancho que Archivo variable. Archivo es de Omnibus-Type, un estudio de Buenos Aires.

## Propuestas
| | 1. Editorial urbana | 2. Minimal premium | 3. Industrial |
|---|---|---|---|
| Títulos | Archivo, ancho 125, grosor 860 | Instrument Sans 500 | Big Shoulders 800 |
| Textos | Archivo 400 a 700 | Instrument Sans 400 a 600 | Archivo 400 a 700 |
| Familias | 1 | 1 | 2 |
| Peso | 37 KB | 42 KB | 37 KB |
| Portada, compu / celular (1366 / 390) | 56 / 43 px | 71 / 52 px | 82 / 66 px |
| Espacio entre letras en títulos | -4 % (portada -5 %) | -3,5 % (portada -4,5 %) | -1 % (portada -2 %) |
| Interlineado de títulos | 0,98 | 1 | 0,92 |

Comunes a las tres: una sola escala (`letras/comun.css`), 16 tamaños en vez de 26 en la propuesta 1, portada en dos niveles con el mismo texto y letra de reemplazo calculada. Mayúsculas solo en la 3, en las etiquetas de las cuatro fotos. Los campos para escribir el nombre ya eran en mayúsculas.

## Comparación (se había recomendado la 1)
| | 1 | 2 | 3 |
|---|---|---|---|
| Portada | La más reconocible, y ocupa menos alto que hoy en el celular | Elegante, poca fuerza sobre el amarillo | Muy fuerte, ocupa más |
| Tarjetas | El nombre chico deja mandar a la foto | Muy discretas | Los nombres compiten con la foto |
| Colecciones | Parecen nombres de campaña | Correctas | Afiche deportivo |
| Menú y botones | Firmes y claros | Livianos, menos visibles | Botones con mucho carácter |
| Descripciones | Muy legibles | Muy legibles | Muy legibles |
| Celular | Buena; algunos nombres pasan a dos líneas | Buena | Los títulos usan más alto |

Costos de la 1: los títulos ocupan más ancho ("Buzo canguro con capucha" pasa a dos líneas), no sirve para párrafos y pierde fuerza si se usa en todos lados. Por eso queda solo en títulos.

## Pruebas
- 82 páginas por propuesta a 320, 390, 1024, 1366 y 1920 px: ningún texto se sale.
- Con las fuentes demoradas medio segundo, salto máximo en la 1: 0,031 a 390 px y 0,047 a 1366 px. Hoy: 0,231 y 0,161. Queda una página con 0,108 a 320 px.
- `probar.cjs` 45 de 45 y `revisar.mjs` sin problemas.

## Cómo quedó
- Reglas y escala: final de `sitio/public/assets/marca.css`. Para cambiar un tamaño, tocar los valores `--t-…`, no cada pieza.
- Fuentes: `shoulders-titulo.woff2` y `archivo-texto.woff2` en `sitio/public/fonts`, precargadas. Se rehacen con `herramientas/letras.py`.
- Graduate se usa solo para los nombres sobre las prendas.
