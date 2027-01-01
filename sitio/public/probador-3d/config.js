// Productos del probador 3D. Para agregar o sacar uno alcanza con editar este archivo.
// modelo: tshirt, hoodie, bomber, cap, tote, mug (también hay thermo, bag, cards, pen, power y keys)
// prenda: id en PRENDAS (se suma al presupuesto con cantidad). idea: id en EXTRAS (se suma "Para consultar").
// tec: técnica que se anota en el pedido (si falta: "No sé, recomendame").
// muestra: true = los colores son de ejemplo y se piden "a confirmar".
window.PROBADOR_3D = [
  { modelo: "tshirt", corto: "Remera", prenda: "remera", zona: "Pecho", colores: { "Blanco": "#ffffff" } },
  { modelo: "hoodie", corto: "Buzo canguro", prenda: "canguro", zona: "Pecho",
    colores: { "Azul marino": "#1b2747", "Negro": "#151515", "Marrón": "#5b4640", "Blanco": "#ffffff", "Azul": "#1557c8", "Rojo": "#cf1f24", "Crudo": "#efe3d0" } },
  { modelo: "bomber", corto: "Campera bomber", prenda: "bomber", zona: "Pecho", tec: "Bordado",
    colores: { "Azul marino": "#1b2747", "Negro": "#151515", "Azul": "#1557c8", "Topo": "#8a7f74", "Bordó": "#6d1f27" } },
  { modelo: "cap", corto: "Gorra", prenda: "gorra", zona: "Frente", muestra: true,
    colores: { "Negro": "#141414", "Azul marino": "#1b2747", "Azul": "#0f5ccf", "Rojo": "#d5171d", "Gris": "#808285", "Blanco": "#ffffff" } },
  { modelo: "tote", corto: "Tote bag", idea: "BO02", muestra: true,
    colores: { "Crudo": "#f6e9d9", "Blanco": "#ffffff", "Negro": "#141414" } },
  { modelo: "mug", corto: "Taza", idea: "ES03", muestra: true,
    colores: { "Blanco": "#ffffff", "Negro": "#141414", "Azul": "#0f5ccf", "Rojo": "#d5171d" } },
];
window.PROBADOR_3D_LOGO = "/assets/logo-cb.png"; // logo de ejemplo, hasta que el visitante sube el suyo
