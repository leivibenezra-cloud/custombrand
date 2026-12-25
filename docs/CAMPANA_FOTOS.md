# Campaña nueva: plan de fotos

Base: rama `version-la-lista` (la publicada). No publicar sin un sí del usuario.
Destino: `sitio/public/assets/campana/2026/`. Modelo: gpt-image-2.5-sunburst; adultos; sin texto ni logos en las prendas.
Las fotos nuevas reemplazan a todas las actuales de `campana/` en las secciones rediseñadas.

## Elenco (repetir la descripción palabra por palabra en cada foto)
- A: hombre, 28, piel morena clara, pelo negro rizado corto, barba corta.
- B: mujer, 25, piel oscura, trenzas largas recogidas.
- C: hombre, 34, piel clara, pelo castaño hasta la mandíbula, sin barba.
- D: mujer, 30, piel oliva, pelo negro lacio con corte bob, pecas.

## Tomas, en orden de prioridad
| Archivo | Toma | Sección | Formato |
|---|---|---|---|
| portada-grupo.jpg | A, B, C, D juntos, prendas negras y amarillas, azotea de hormigón, cielo libre arriba | Portada | 16:9 |
| portada-grupo-movil.jpg | La misma escena en vertical | Portada celular | 4:5 |
| remera-oversize.jpg | A, remera oversize blanca | Categoría remeras | 4:5 |
| buzo-premium.jpg | B, buzo con capucha amarillo | Categoría buzos | 4:5 |
| campera.jpg | C, campera bomber negra | Categoría camperas | 4:5 |
| grupo-prendas.jpg | A a D con prendas distintas, escalera de hormigón | Colecciones | 16:9 |
| taller-bordado.jpg | Macro de bordado amarillo sobre tela negra | El Taller | 3:2 |
| taller-estampa.jpg | Macro de estampado sobre algodón | El Taller | 3:2 |
| calle.jpg | B y D caminando, calle con arquitectura | Para quién | 16:9 |
| accesorios.jpg | Gorra, mochila, tote, botella y medias, producto | Mucho más que ropa | 3:2 |

## Límite conocido
El generador de Figma crea cada imagen desde texto, sin foto de referencia: las caras pueden variar entre tomas.
Para asegurar que sean las mismas personas, sacar retratos como recortes de las tomas grupales cuando haya resolución.
Revisar cada foto a tamaño completo y descartar las que parezcan ilustración.

## Resultado del 25/12/2026
- Personas: descartadas. Los modelos probados en Figma (gpt-image-2.5-sunburst y gemini-3.1-flash-image; con flare solo se vio la miniatura) devuelven personas dibujadas sobre fondo de foto. Se mantienen las fotos con personas que ya tenía el sitio. Las tomas grupales siguen pendientes por otra vía.
- En uso: `taller-bordado`, `taller-estampa`, `accesorios` y cuatro portadas de colección sin gente: `col-turno-noche`, `col-esquina`, `col-sobremesa`, `col-prueba-de-sonido`.
- Los archivos están en `sitio/public/assets/campana/`, no en `2026/`, porque el generador toma de ahí las portadas `col-<slug>.jpg`.
- `mesa-merch.jpg` se mantiene en la portada: muestra más productos que `accesorios.jpg`.

## Ropa deportiva y remeras en color (25/12/2026)

- 18 fotos de prenda sola (`p-de01` a `p-de12`, `p-re02` a `p-re07`) y `vestuario.jpg`, generadas en Figma.
- Una idea muestra foto cuando existe `p-<id>.jpg` y `p-<id>-s.jpg`; si no, queda el cuadro con el nombre.
- Ideas nuevas: vóley, rugby, hockey, running y remera ranglan. Todas "a confirmar".
- Pendiente: más escenas con personas al estilo de Tercer Tiempo. Figma dibuja a las personas, no sirve para eso.
