# CustomBrand: informe de pruebas

25/12/2026. Navegador: Chromium de escritorio, con pantallas simuladas de 375, 390, 430, 768 y 1366 px. **No se publicó nada.**

Para repetirlas, desde `sitio/`:

```
node armar.mjs && node revisar.mjs
NODE_PATH=$(npm root -g) node probar.cjs
```

`revisar.mjs`: 156 páginas sin problemas, en la muestra y en la versión para publicar. `probar.cjs`: 45 pruebas bien en la muestra. En la versión de GitHub Pages pasan las 40 de funcionamiento; ahí no se repitió la recorrida por anchos.

## Arreglos verificados

- Buzo canguro: el color inicial es azul marino, igual que la foto.
- 86 colores en 22 prendas: imagen, texto, descripción y mensaje coinciden. 5 no tienen imagen y lo avisan.
- Al filtrar por color, cada tarjeta muestra ese color o dice de cuál es la imagen.
- El color elegido queda en la dirección y se puede elegir con el teclado.
- Se quitaron los falsos detalles de la galería. Hay imagen ampliada, con Escape y vuelta del foco.
- Una sola tarjeta en todo el sitio: estado, categoría, nombre, mínimo y colores.
- La ficha muestra "Tu elección" y WhatsApp recibe esos mismos datos.
- La técnica y el lugar del logo se guardan por color.
- Pedido: avisa qué falta, lleva al campo, no borra lo escrito y aclara que no es una compra.
- "Mi pedido" ahora es "Pedir presupuesto". Productos tiene cinco grupos.
- Las 8 colecciones comparten estructura y ninguna queda sin productos para pedir. En cuatro (Tercer Tiempo, Esquina, Primer Día y Prueba de Sonido) son sugerencias elegidas entre las prendas disponibles.
- Logo del pie visible, textos de la portada con su espacio y grillas de productos sin huecos forzados.
- "Buscar" deja el cursor en el campo. Antes se perdía al entrar al catálogo; lo encontró la prueba.
- La remera blanca avisaba por error que no tenía imagen en blanco. Fue un error de este cambio, encontrado al mirar la página, y la prueba ahora lo cubre.
- Imagen para compartir correcta en rubros, colecciones e ideas.

## Funciona y se conservó

- Las 156 páginas mantienen su dirección. El sitemap es idéntico al anterior (38 páginas).
- Probador: carga un logo, cambia a la espalda y descarga la imagen.
- Nombre del equipo en la portada y en las fichas que ya lo tenían.
- Pedidos guardados con el formato anterior.
- Sin errores de consola ni archivos faltantes. Sin desborde horizontal en los cinco anchos.
- Botones, opciones y colores de al menos 44 px. Un H1 por página, sin saltos de nivel, todos los campos con etiqueta.
- Contraste de los textos principales: entre 6 y 14,7 a 1. El texto de ejemplo de los campos: 4,5 a 1.

## No se pudo reproducir

- Enlaces rotos o imágenes faltantes: no había.
- Metadatos repetidos: no había.

## Necesita material o datos reales

Ver `CUSTOMBRAND_ASSET_GAPS.md`.

## Necesita prueba a mano

- iPhone y Android reales, Safari y Firefox.
- Lector de pantalla y zoom al 200 %.
- Enviar un WhatsApp y un mail de verdad. Se comprobó el mensaje, no el envío.
- Vista previa al compartir un enlace, cuando el dominio funcione.
