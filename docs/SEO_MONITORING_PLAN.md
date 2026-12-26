# Plan de seguimiento

## Primer paso: Search Console (lo hace el dueño, una sola vez)
1. Entrar a https://search.google.com/search-console con la cuenta de Google del negocio.
2. Elegir `custombrand.com.ar`. Si no aparece, agregarlo como "Dominio". En el DNS ya hay un código de verificación; si es de otra cuenta, Google va a dar uno nuevo para sumar.
3. Menú **Sitemaps** → escribir `https://custombrand.com.ar/sitemap.xml` → **Enviar**.
4. Arriba, en **Inspeccionar URL**, pegar de a una y tocar **Solicitar indexación**:
   - `https://custombrand.com.ar/`
   - `https://custombrand.com.ar/camperas-personalizadas/`
   - `https://custombrand.com.ar/buzos-de-egresados/`
   - `https://custombrand.com.ar/indumentaria-para-empresas/`
   - `https://custombrand.com.ar/camperas-para-clubes/`

Enviar el sitemap no garantiza que Google muestre las páginas. Puede tardar días o semanas.

## Primer mes, una vez por semana
- Páginas indexadas (de 39) y motivo de las que no.
- Que `www` figure como "Página con redirección".
- Consultas nuevas con impresiones.

## Todos los meses
- Search Console: consultas, clics, impresiones y posición por página, comparadas con el mes anterior.
- Consultas en posición 5 a 20: mejorar esa página, no crear otra.
- Páginas con muchas impresiones y pocos clics: revisar título y descripción.
- Core Web Vitals en Search Console y visitas reales en Cloudflare → Web Analytics.
- Lighthouse en inicio, Camperas, Productos y un producto.
- Productos en espera de foto: publicar los que ya la tengan.

## Una vez por año
- Cambiar "2027" en Egresados.

## Indicadores
| Indicador | Punto de partida (26/12/2026) | Objetivo |
|---|---|---|
| Páginas indexadas | Sin dato, falta acceso | 39 de 39 |
| Clics e impresiones | Sin dato, falta acceso | Fijarlo con el primer mes completo |
| LCP en celular (Lighthouse) | 1,2 a 1,8 s | Hasta 2,5 s |
| CLS | 0 a 0,05 | Hasta 0,1 |
| INP, visitas reales | Muy pocas visitas para medir | Hasta 200 ms |
| Consultas por WhatsApp desde el sitio | No se miden | Empezar a contarlas |

## Señales de alarma
- Baja de páginas indexadas o errores 404 nuevos en Search Console.
- LCP mayor a 2,5 s después de agregar fotos: falta correr `herramientas/webp.py`.
- `node revisar.mjs publicar` con problemas: no publicar.
