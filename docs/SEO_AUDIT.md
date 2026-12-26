# Auditoría SEO

Hecha el 26/12/2026 sobre https://custombrand.com.ar, en el commit `bb07bfd`, **antes** de los cambios. Todo lo que figura acá se comprobó con pedidos al sitio en vivo, la configuración de Cloudflare o una medición. Los arreglos están en `SEO_IMPLEMENTATION_REPORT.md`.

## Problemas encontrados

| # | Problema | Gravedad | Evidencia | Estado |
|---|---|---|---|---|
| 1 | `www` mostraba una copia completa del sitio | Alta | Cloudflare: `www` y el dominio principal servían el mismo worker, sin reglas de redirección | Resuelto |
| 2 | Fotos pesadas: solo JPG, y las escenas sin tamaños para celular | Alta | Inicio 1.042 KiB, Empresas 1.236 KiB en celular; 41 MB de fotos | Resuelto |
| 3 | El logo informado a Google era blanco sobre transparente, invisible | Media | `logo-cb.png` en los datos de Organization | Resuelto |
| 4 | No había favicon | Media | `/favicon.ico` no existía | Resuelto |
| 5 | Direcciones sin barra final con redirección temporal | Media | `/productos` → 307 | Resuelto: 301 |
| 6 | Copias visibles para Google: vistas previas y `workers.dev` | Media | 200 sin `noindex` en `custombrand.correocustombrand.workers.dev` | Resuelto |
| 7 | Datos estructurados mínimos | Media | Solo ruta de navegación, y Organization/WebSite en el inicio | Resuelto |
| 8 | Clubes, Colegios y Empresas con las mismas preguntas | Media | `contenido.mjs` | Resuelto |
| 9 | Nosotros con 48 palabras y sin enlaces desde el contenido | Media | Recuento de cada página | Resuelto |
| 10 | Contacto (59 palabras) y Probador (64) tienen poco texto | Baja | Recuento | Se deja: son páginas de uso, no de búsqueda |
| 11 | El navegador volvía a pedir letras, estilos y fotos en cada visita | Media | `max-age=0` en todos los archivos | Resuelto |
| 12 | Sin encabezados de seguridad; se aceptaba TLS 1.0 | Baja | Respuesta del sitio y configuración de la zona | Resuelto |
| 13 | Search Console sin acceso desde este trabajo | Alta | Sin conexión ni permiso | **Pendiente del dueño** |

## Lo que ya estaba bien
- 39 páginas para Google: todas en el sitemap, con canonical propio, un solo H1 y título y descripción sin repetir.
- 44 páginas con `noindex` (ideas "A confirmar", colecciones, pedido, 404): ninguna en el sitemap.
- `robots.txt` no bloquea estilos, scripts ni fotos.
- Sin enlaces internos rotos. Una dirección inexistente responde 404.
- HTTP pasa a HTTPS con 301.
- Compresión, HTTP/3 y TLS 1.3 activos.

## Sitio viejo de Google Sites
Los registros de `www` apuntan a Cloudflare y no a Google, así que el sitio viejo ya no se ve por esa dirección. Si todavía existe su dirección propia de Google Sites, solo la cuenta dueña puede despublicarla.

## Velocidad antes de los cambios
Lighthouse 13.9.1, celular simulado, sitio en vivo. Rendimiento / LCP / peso:

| Página | Puntaje | LCP | Peso |
|---|---|---|---|
| Inicio | 99 | 2,1 s | 1.042 KiB |
| Camperas | 98 | 2,4 s | 677 KiB |
| Buzo canguro | 100 | 1,8 s | 708 KiB |
| Productos | 100 | 1,5 s | 848 KiB |
| Egresados | 99 | 2,1 s | 722 KiB |
| Empresas | 99 | 2,2 s | 1.236 KiB |
| Clubes | 99 | 2,2 s | 757 KiB |

CLS 0 en todas. INP no se puede medir con Lighthouse: sale de visitas reales.
