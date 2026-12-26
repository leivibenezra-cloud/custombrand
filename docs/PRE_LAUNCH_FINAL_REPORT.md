# Revisión final antes de publicar

26 de diciembre de 2026. **Nada está publicado.** Los cambios están en la rama de trabajo `version-la-lista-g8h7su`, que sale de `version-la-lista` y vuelve a ella con el PR 10. No se subió directo a `version-la-lista` porque esa rama publica el sitio sola.

## 1. Cantidades del catálogo

**Los números son correctos. No se cambió ninguno a mano.**

| Grupo | Datos | Tarjetas | Suma de los filtros por categoría |
|---|---|---|---|
| Modelos disponibles | 22 | 22 | 22 |
| Ideas para consultar | 26 | 26 | 26 |
| Conceptos en desarrollo | 2 | 2 | 2 |
| Total | 50 | 50 | 50 |

No hay nombres, códigos ni direcciones repetidos. La lista extraída con 21 nombres no coincide con los datos. No vimos esa extracción, así que no sabemos cuál faltó. Para comparar, los 22 son:

1. Campera bomber impermeable
2. Campera puffer con recorte de color
3. Campera ciré liviana
4. Camperón liso con capucha
5. Camperón largo con capucha
6. Campera rompeviento unisex
7. Camperón bitono con capucha
8. Camperón con recortes de color
9. Rompeviento anorak
10. Buzo canguro con capucha
11. Buzo cuello redondo
12. Buzo largo con capucha
13. Remera unisex estampada
14. Piluso personalizado
15. Gorra con visera
16. Gorro de lana
17. Rompeviento bomber con corte de color para chicos
18. Rompeviento liso con vivo blanco para chicos
19. Rompeviento bomber bicolor para chicos
20. Campera de abrigo para chicos
21. Camperón bitono matelaseado para chicos
22. Campera ciré forrada con sherpa para chicos

## 2. Promesas del negocio: falta la aprobación del dueño

**No encontramos ningún documento que las confirme.** Vienen del sitio anterior. `CUSTOMBRAND_FINAL_CREATIVE_BLUEPRINT.md`, capítulo 13, ya las tenía como preguntas abiertas y nadie las respondió. No se quitaron ni se cambiaron.

| Texto en el sitio | Pregunta abierta | Aprobado |
|---|---|---|
| Producción de hasta 20 días hábiles | Q4 | [ ] |
| Transferencia bancaria y Mercado Pago | Q14 | [ ] |
| Seña y saldo contra entrega en pedidos grandes | Q14 | [ ] |
| Retiro en Buenos Aires con cita previa | Q15 | [ ] |
| Envíos a todo el país, por el transporte que elija el cliente | Q14 | [ ] |
| Los 22 modelos se siguen fabricando | Q1 | [ ] |

El mínimo de 25 y los envíos a todo el país figuran en el pedido del dueño del 26 de diciembre. Falta confirmar si algún modelo tiene otro mínimo (Q3).

Estos textos **ya están en el sitio en vivo**, así que publicar esta versión no agrega promesas nuevas.

## 3. Problemas encontrados y corregidos

| Problema | Corrección |
|---|---|
| A 320 px, con prendas en la lista, el contador empujaba el botón "Menú" fuera de la pantalla. La revisión anterior no lo vio porque probó con la lista vacía. | Menos espacio entre los elementos en pantallas de hasta 374 px. |
| En `/pedido/`, "Enviar por WhatsApp" era un botón más, al lado de otras dos opciones. | Botón verde de ancho completo en el celular y de 60 px de alto. Es el verde del botón flotante. |
| "Enviar por mail" competía con WhatsApp. | Pasa abajo: "¿No usás WhatsApp? Mandalo por mail". |
| "Uniformes con logo de empresas" sonaba forzado (portada). | "Uniformes de trabajo". |
| "Para vestir al equipo, a tu gente en eventos o regalar a clientes" (empresas). | "Para tu equipo de trabajo, para eventos o para regalar a clientes". |
| `/pedido/` mezclaba "ustedes" y "vos". | "Qué querés hacer" y "Fecha en que lo necesitás". |

**Por qué se dejó el mail:** funciona, usa el mismo mensaje y la misma validación, y sirve a quien pide desde una computadora de trabajo sin WhatsApp. Si el dueño no lo quiere, se saca.

`/productos/` y `/como-comprar/` se leyeron completas y no necesitaron cambios de redacción.

## 4. Celular

Medido con Chromium simulando un teléfono táctil a 390, 375 y 320 px, en 14 pantallas y con prendas en la lista.

| Control | Resultado |
|---|---|
| Desborde horizontal y textos cortados | Ninguno |
| Botones, campos y enlaces de menú y pie | 44 px de alto o más |
| Menú | Abre y entra en los tres anchos |
| WhatsApp flotante | No tapa enlaces al final de la página. No aparece en fichas ni en `/pedido/` |
| De la ficha a la lista y al mensaje | Completo en los tres anchos |

**Límite:** no se probó en un iPhone real ni en Safari. Prueba manual, cinco minutos:

1. Abrir la vista previa en el iPhone y mirar la portada. El botón "Ver productos" se tiene que ver sin bajar.
2. Entrar a un buzo, elegir rojo, 30 unidades y tocar "Agregar al presupuesto".
3. Ir a "Pedir presupuesto", escribir un nombre y tocar "Enviar por WhatsApp".
4. Mirar que WhatsApp se abra con el mensaje escrito. **No tocar Enviar.**
5. Volver y comprobar que la lista sigue ahí.

## 5. Pruebas

| Prueba | Resultado |
|---|---|
| `revisar.mjs`: enlaces internos, títulos, canónicas, mapa | 83 páginas, sin problemas |
| `probar.cjs`: filtros, colores, cantidades, lista guardada, mensaje, menú | 59 de 59. Cinco son nuevas |
| Los 86 colores: imagen, texto y mensaje | Coinciden. 5 no tienen imagen y lo avisan |
| Desborde en 82 páginas y 5 anchos | Ninguno |
| Títulos, descripciones, canónicas, `robots` y mapa contra el sitio en vivo | Iguales |

No se envió ningún mensaje real. Por debajo de 25 unidades el sitio avisa y deja consultar igual. No bloquea, y es a propósito.

**Detalle menor:** con las letras demoradas a propósito, la pechera de entrenamiento se mueve 0,108 al cargar a 320 px. Google pide hasta 0,1. Ya pasaba antes y es una página que no va a Google.

## 6. Archivos modificados en esta revisión

- `sitio/armar.mjs`: botones y textos de `/pedido/`
- `sitio/contenido.mjs`: texto de empresas
- `sitio/diseno.mjs`: texto de la portada
- `sitio/public/assets/marca.css`: encabezado chico y botón de WhatsApp
- `sitio/probar.cjs`: cinco pruebas nuevas
- `docs/PRE_LAUNCH_FINAL_REPORT.md`: este informe

## 7. Qué falta para publicar

**Terminado:** cantidades, página de pedido, celular simulado, textos y pruebas.

**Necesita al dueño:**

1. Aprobar la publicación. **Es lo único que la frena.**
2. Marcar la tabla del punto 2. No frena, porque esos textos ya están en vivo, pero conviene hacerlo pronto.
3. Hacer la prueba en el iPhone. Recomendado.
4. Decidir qué vale en las cinco prendas con imagen distinta del texto (`FOTOS_NECESARIAS.md`). El sitio ya lo avisa.
