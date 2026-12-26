# Mejoras de conversión

26 de diciembre de 2026. Trabajo hecho sobre `version-la-lista`. No se usó nada de `seo-google-2026-12` ni de `rediseno-visual`.

## Qué encontramos y qué cambiamos

| Prioridad | Lo que pasaba | Qué hicimos |
|---|---|---|
| P0 | En el celular la portada empezaba con la foto. El botón quedaba a 696 px de alto (pantalla de 390 px) y en teléfonos chicos no se veía sin bajar. | El mensaje va primero y la foto abajo. Medidas en `MOBILE_UX_AUDIT.md`. |
| P0 | La portada no decía que no hay compra online. | "Sin compra online: armás tu pedido y recibís el presupuesto por WhatsApp." Se agregó "Cómo se pide", en tres pasos. |
| P0 | `/productos/` decía "50 productos" y el título de Google decía 22. | Los dos números eran reales: 22 modelos disponibles, 26 ideas y 2 conceptos. Ahora van en tres grupos con título, explicación y cantidad. La cuenta inicial dice "22 modelos disponibles", también sin JavaScript. |
| P0 | Los modelos disponibles no tenían ninguna marca. | La ficha dice "Disponible para pedir" y "Desde 25 unidades". Las ideas siguen con "A confirmar" o "Concepto". |
| P0 | Seis prendas tienen una imagen que no coincide con el texto. Tres avisaban en letra gris chica y dos no avisaban. | Cinco muestran un aviso amarillo: "La imagen no es exacta". La sexta, la gorra, no tiene un error visible: falta su lista de colores. |
| P1 | El título no nombraba a los colegios. | "Indumentaria personalizada con tu logo para empresas, clubes, colegios y egresados." |
| P1 | "Empresas y eventos" llevaba a una página de ideas sin confirmar. | Lleva a `/indumentaria-para-empresas/`, que tiene modelos disponibles. |
| P1 | "Colecciones" ocupaba una de las cuatro fotos con conceptos. | Ese lugar es para "Colegios y egresados" (`/ropa-para-colegios/`). Colecciones sigue en el menú y en el pie. |
| P1 | El nombre del producto quedaba debajo de todas las fotos en el celular. | Va después de la foto grande. "Agregar al presupuesto" subió 187 px. |
| P2 | Todas las consultas de WhatsApp llegaban con el mismo texto. | El mensaje dice qué página se estaba viendo. |

Las cuatro fotos de la portada son ahora Indumentaria, Colegios y egresados, Empresas y eventos, y Clubes.

## Medición de WhatsApp

**Qué hay hoy:** en el código no hay analítica. El dominio tiene solo Cloudflare Web Analytics, que cuenta visitas y no botones.

**Qué se hizo, sin servicios nuevos ni cookies:** el origen viaja en el mensaje que la persona manda. Ejemplo: `Hola CustomBrand, vi "Colegios" en la web y quiero hacer una consulta.` Las fichas ya mandaban el producto y "Tu pedido" ya mandaba la lista. No se guarda ni se envía nada a otro lado.

| Mensaje que llega | De dónde viene |
|---|---|
| "quiero hacer una consulta", sin página | Portada, Contacto o Pedido |
| "vi "X" en la web" | La página X |
| Con producto, color y cantidad | Una ficha |
| Con lista completa y nombre | Tu pedido |

**Lo que no mide:** los toques que no terminan en un mensaje, el uso de la lista sin enviar y las visitas por categoría. La persona también puede borrar el texto.

**Para medir los toques** hace falta que el dueño elija una herramienta. Eventos sugeridos, uno por toque y sin nombre, notas ni teléfono: `whatsapp_click` (página, ubicación), `lista_agregar` (producto), `lista_enviar` (cantidad de modelos), `categoria_ver`. Falta comparar costo, cookies y aviso de privacidad. No se instaló nada.

## Pruebas

| Prueba | Resultado |
|---|---|
| Compilación y `revisar.mjs`, las dos versiones | 83 páginas, sin problemas |
| `probar.cjs` (filtros, colores, lista, mensaje, menú, probador) | 54 de 54. Nueve son nuevas |
| Desborde en 82 páginas y 5 anchos | Ninguno |
| Direcciones, títulos, descripciones, canónicas, `robots.txt`, redirecciones y mapa del sitio | Iguales a lo publicado |

No se envió ningún mensaje real. Se revisó el texto del enlace.

Durante el trabajo apareció un error propio: las fotos de Empresas se achicaban a 40 px en el celular. Se corrigió y quedó una prueba que lo controla.

**Movimiento al cargar**, con las letras demoradas a propósito: el máximo es 0,108 en la pechera a 320 px (ya estaba) y 0,099 en Nosotros a 1366 px (subió con el texto nuevo). Google considera bueno hasta 0,1.

## Qué es dato y qué es suposición

- **Verificado:** las cantidades del catálogo, las medidas y las pruebas de arriba.
- **Dicho por el sitio, falta que el dueño lo confirme:** mínimo de 25, hasta 20 días hábiles, envíos a todo el país, talles y medios de pago.
- **Suposición:** que estos cambios traigan más consultas. No hay datos de antes para comparar.

## Falta

1. Que el dueño decida qué manda en las prendas con imagen distinta (`CUSTOMBRAND_ASSET_GAPS.md`).
2. Fotos reales (`FOTOS_NECESARIAS.md`).
3. Elegir si se instala una herramienta de medición.
4. Contar durante un mes de qué página llegan los mensajes.
