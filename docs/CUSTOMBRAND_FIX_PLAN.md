# CustomBrand: plan de arreglos

| Fase | Qué | Archivos |
| --- | --- | --- |
| 1 | Auditoría y plan | `docs/` |
| 2 | Color e imagen, galería, tarjeta única, configuración con resumen y mensaje completo | `contenido`, `armar`, `sitio.js`, `herramientas/colorear.py` |
| 3 | Colecciones, menú, portada, formulario y textos de los botones | `colecciones`, `diseno`, `armar`, `sitio.js` |
| 4 | Letras, estados, espacios, celular y accesibilidad | `marca.css` |
| 5 | SEO, control automático y prueba completa | `revisar.mjs`, `probar.cjs` |

## Decisiones

- **Imagen por color:** se crea a partir de la imagen conceptual de cada prenda, con un programa que cambia solo la tela. El sitio lo aclara como "color simulado". Si una combinación no queda bien, no se usa y la ficha avisa que la imagen es de otro color.
- **Galería:** solo vistas reales y distintas. No se inventan espaldas ni detalles.
- **Sin carrito ni pago:** sigue siendo un pedido de presupuesto.
- **Sin fuentes ni íconos nuevos.** Las flechas y los signos ya se dibujan con CSS y mantienen un solo trazo.
- **Direcciones:** ninguna cambia. "Mi pedido" pasa a llamarse "Pedir presupuesto" y sigue en `/pedido/`.
- **Nada se publica** sin la aprobación del dueño.
