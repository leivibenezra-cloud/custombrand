# Informe de cambios SEO

26/12/2026. Publicado con el pull request #7 (commit de unión `5579f6f`). Sin cambios de diseño, de marca ni de funciones.

## Cambios

| Cambio | Dónde | Para qué |
|---|---|---|
| `www` → `https://custombrand.com.ar` con 301, conserva ruta y parámetros | Cloudflare, regla "www a la direccion principal". DNS sin tocar | Una sola dirección para Google |
| TLS mínimo 1.2 | Cloudflare | Seguridad |
| 301 para direcciones sin barra final | `armar.mjs` → `_redirects` | Antes eran 307 |
| `noindex` en vistas previas y `workers.dev` | `armar.mjs` → `_headers` | Que no compitan copias |
| Caché de un año para letras, estilos y scripts (con versión en la dirección) y de un día para fotos | `armar.mjs` → `_headers` | Visitas siguientes más rápidas |
| `nosniff`, `Referrer-Policy`, `X-Frame-Options`, HSTS de 180 días | `armar.mjs` → `_headers` | Seguridad |
| Fotos WebP en varios tamaños. No se cambió ninguna foto | `herramientas/webp.py`, `armar.mjs`, `sitio.js` | Páginas más livianas |
| Favicon, ícono para iPhone y logo negro sobre blanco | `public/` | Que Google muestre la marca |
| Datos estructurados por página | `armar.mjs` | Que Google entienda cada página |
| Etiquetas de Twitter completas y fotos en el sitemap | `armar.mjs` | Compartir y Google Imágenes |
| Descripción de las fotos en las tarjetas que no la tenían | `diseno.mjs` | Accesibilidad e imágenes |
| Preguntas propias en Clubes, Colegios y Empresas; pregunta sobre camperas estampadas | `contenido.mjs` | Contenido distinto en cada página |
| Más texto en Nosotros, y enlaces entre Cómo comprar, Preguntas, Técnicas, Contacto y Nosotros | `armar.mjs` | Páginas menos aisladas |
| Títulos de Productos, Técnicas, Colegios y Nosotros | `armar.mjs`, `contenido.mjs` | Ver `SEO_KEYWORD_MAP.md` |
| Controles nuevos que frenan la publicación | `revisar.mjs` | Que no se rompa después |

## Datos estructurados
WebPage, CollectionPage con ItemList, ItemPage, AboutPage, ContactPage, BreadcrumbList, Organization, WebSite y FAQPage.

- **No se usa Product.** Para mostrar un producto enriquecido, Google pide precio, opiniones o valoración. El sitio no publica ninguno y no se inventan.
- **FAQPage** solo en `/preguntas-frecuentes/`. Google limitó mucho ese resultado: no hay que esperar que aparezca.
- Se validó que el JSON se lea, que sus direcciones existan y que las preguntas sean visibles. No se usó la prueba de resultados enriquecidos de Google.

## Pruebas antes de publicar
- `revisar.mjs`: 83 páginas sin problemas, en las dos versiones.
- `probar.cjs`: 45 de 45 (WhatsApp, formularios, filtros, probador).
- Sin desborde a 320, 1024 y 1920 px en 82 páginas.
- Redirecciones y encabezados con el servidor local de Cloudflare y con la vista previa.

## Comprobado en vivo después de publicar
- 39 direcciones del sitemap: 200, canonical propio, sin `noindex`, un H1, sin títulos ni descripciones repetidos.
- 82 enlaces internos: todos 200.
- Las 38 direcciones sin barra final responden 301 a la correcta.
- `https://www.custombrand.com.ar/productos/?color=Rojo&utm_source=x` → 301 a la misma página sin `www`.
- Dirección inexistente: 404. `workers.dev`: `noindex`.
- 714 archivos en línea iguales a los generados.

### Velocidad
Lighthouse 13.9.1, celular simulado, sitio en vivo. Una medición por página.

| Página | Puntaje | LCP | Peso |
|---|---|---|---|
| Inicio | 99 → 100 | 2,1 → 1,4 s | 1.042 → 407 KiB |
| Camperas | 98 → 100 | 2,4 → 1,5 s | 677 → 367 KiB |
| Buzo canguro | 100 → 100 | 1,8 → 1,4 s | 708 → 310 KiB |
| Productos | 100 → 100 | 1,5 → 1,2 s | 848 → 525 KiB |
| Egresados | 99 → 100 | 2,1 → 1,4 s | 722 → 395 KiB |
| Empresas | 99 → 100 | 2,2 → 1,5 s | 1.236 → 604 KiB |
| Clubes | 99 → 100 | 2,2 → 1,8 s | 757 → 411 KiB |

- SEO 100 y accesibilidad 100 en todas. Buenas prácticas 96: el único error es el contador de Cloudflare, que la red de esta prueba bloquea.
- CLS 0, salvo una medición de Clubes con 0,05, al cargar la letra; repetida dio 0. El límite es 0,1.
- Visitas reales (Cloudflare, 25 y 26/12): son muy pocas y anteriores a los cambios. INP de 16 a 64 ms donde hubo dato. No alcanza para sacar conclusiones.

## Límites y pendientes
1. **Search Console:** no hubo acceso, así que no se revisaron indexación ni consultas, y **el sitemap no se envió**. La verificación del dominio ya está en el DNS. Pasos en `SEO_MONITORING_PLAN.md`.
2. No se afirma que Google haya indexado las páginas ni que vayan a subir de posición.
3. Dos saltos quedan como están: `/index.html` responde 307 (lo hace Cloudflare) y una dirección con `http` y sin barra final pasa por dos redirecciones.
4. Los productos sin foto redirigen con 302 a su categoría, porque van a volver (`productos-sin-foto.md`).
5. Falta material real: fotos de pedidos, opiniones, tabla de talles, precios orientativos y perfil de empresa en Google.

## Cómo volver atrás
- Sitio: revertir el pull request #7 en `version-la-lista`.
- `www`: apagar la regla en Cloudflare → Rules → Redirect Rules.

## Al agregar una foto
Guardar el `.jpg` en `public/assets/campana/` y correr `python3 herramientas/webp.py nombre`. Si falta, el armado se frena y avisa.
