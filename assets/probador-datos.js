// Datos del sitio. Para agregar una prenda alcanza con editar este archivo.

// hex = color de la muestra, field = fondo de la primera pantalla con esa prenda
const COLORS = {
  rojo:   { name: "Rojo",         hex: "#d5171d", field: "#ff9b8c" },
  azul:   { name: "Azul", hex: "#0f5ccf", field: "#8fbcff" },
  marino: { name: "Azul marino",  hex: "#1b2747", field: "#a3b4e4" },
  negro:  { name: "Negro",        hex: "#141414", field: "#d8d8d4" },
  gris:   { name: "Gris",         hex: "#808285", field: "#e4e5e4" },
  verde:  { name: "Verde",   hex: "#7bb7a1", field: "#cfe8dd" },
  crudo:  { name: "Crudo",        hex: "#f6e9d9", field: "#cfae84" },
};

// Prendas que se pueden probar con el logo. backs = colores con foto de espalda.
const MODELS = {
  cire:     { name: "Campera ciré liviana",         short: "Campera ciré", colors: ["rojo", "azul", "marino", "gris", "negro"], backs: ["negro"] },
  camperon: { name: "Camperón liso con capucha",    short: "Camperón",     colors: ["azul", "rojo", "marino", "gris", "negro"], backs: ["negro"] },
  anorak:   { name: "Rompeviento anorak",           short: "Anorak",       colors: ["azul", "rojo", "marino", "gris", "negro"], backs: ["marino"] },
  redondo:  { name: "Buzo cuello redondo",          short: "Buzo",         colors: ["verde", "rojo", "azul", "marino"], backs: ["verde", "rojo", "azul", "marino"] },
  canguro:  { name: "Buzo canguro con capucha",     short: "Canguro",      colors: ["crudo", "rojo", "azul", "marino"], backs: [] },
  kids:     { name: "Rompeviento liso para chicos", short: "Chicos",        colors: ["rojo", "azul", "marino", "gris", "negro"], backs: [] },
};

// Catálogo completo. Textos tomados de las descripciones del sitio anterior.
const ITEMS = [
  { id: "bomber",      type: "campera", kids: false, photo: "bomber",         name: "Campera bomber impermeable",   detail: "Forro matelaseado, puños tejidos y bolsillos con cierre." },
  { id: "cire",        type: "campera", kids: false, photo: "cire",           name: "Campera ciré liviana",         detail: "Unisex, forrada, con capucha." },
  { id: "camperon",    type: "campera", kids: false, photo: "camperon",       name: "Camperón liso con capucha",    detail: "Impermeable, con forro interno." },
  { id: "anorak",      type: "campera", kids: false, photo: "anorak",         name: "Rompeviento anorak",           detail: "Impermeable, bolsillo canguro al frente." },
  { id: "puffer",      type: "campera", kids: false, photo: "puffer-recorte", name: "Puffer con recorte de color",  detail: "Ciré acolchado, impermeable." },
  { id: "rompeviento", type: "campera", kids: false, photo: "rompeviento",    name: "Rompeviento unisex",           detail: "Liviano, de secado rápido, capucha ajustable." },
  { id: "bitono",      type: "campera", kids: false, photo: "bitono",         name: "Camperón bitono",              detail: "Cierre a contratono, completamente forrado." },
  { id: "tricolor",    type: "campera", kids: false, photo: "tricolor",       name: "Camperón con recortes",        detail: "Vos elegís la combinación de colores." },
  { id: "canguro",     type: "buzo",    kids: false, photo: "canguro",        name: "Buzo canguro con capucha",     detail: "En frisa o rústico." },
  { id: "redondo",     type: "buzo",    kids: false, photo: "redondo",        name: "Buzo cuello redondo",          detail: "En frisa o rústico, manga pegada." },
  { id: "largo",       type: "buzo",    kids: false, photo: "largo",          name: "Buzo largo con capucha",       detail: "Corte relajado, bolsillo canguro." },
  { id: "remera",      type: "buzo",    kids: false, photo: "remera",         name: "Remera unisex",                detail: "Algodón o poliéster. Serigrafía o DTF." },
  { id: "piluso",      type: "gorro",   kids: false, photo: "piluso",         name: "Gorro pescador",               detail: "Personalizado con bordado.", oneSize: true },
  { id: "visera",      type: "gorro",   kids: false, photo: "viseras",        name: "Gorra con visera",             detail: "Curva o plana. Bordado o estampado.", oneSize: true },
  { id: "beanie",      type: "gorro",   kids: false, photo: "beanie",         name: "Gorro de lana",                detail: "Personalizado con bordado.", oneSize: true },
  { id: "k-corte",     type: "campera", kids: true,  photo: "kids-corte",     name: "Rompeviento bomber con corte", detail: "Liviano, impermeable, de secado rápido." },
  { id: "kids",        type: "campera", kids: true,  photo: "kids-lisa",      name: "Rompeviento liso para chicos", detail: "Vivo blanco en el corte, impermeable." },
  { id: "k-abrigo",    type: "campera", kids: true,  photo: "kids-abrigo",    name: "Campera de abrigo",            detail: "Interior acolchado, capucha fija." },
  { id: "k-bitono",    type: "campera", kids: true,  photo: "kids-bitono",    name: "Camperón bitono matelaseado",  detail: "Relleno liviano, impermeable." },
  { id: "k-sherpa",    type: "campera", kids: true,  photo: "kids-sherpa",    name: "Campera ciré con sherpa",      detail: "Interior de sherpa, puños elastizados." },
  { id: "k-bomber",    type: "campera", kids: true,  photo: "kids-bomber",    name: "Rompeviento bomber",           detail: "Liviano, con bolsillos, impermeable." },
];

// A CONFIRMAR con el negocio: el sitio anterior no lista los talles
const ADULT_SIZES = ["S", "M", "L", "XL", "XXL"];
const KIDS_SIZES = ["6", "8", "10", "12", "14"];

// Dibujo de cada prenda (no son fotos): medidas y punto donde va el logo (0 a 1)
const GARMENTS = {};
for (const [m, d] of Object.entries(MODELS)) {
  for (const c of d.colors) GARMENTS[`${m}-${c}`] = { w: 600, h: 700, x: 0.61, y: 0.4 };
  for (const c of d.backs) GARMENTS[`${m}-${c}-espalda`] = { w: 600, h: 700, x: 0.5, y: 0.45 };
}
function dibujo(clave) {
  const [m, c, espalda] = clave.split("-"), largo = m === "camperon" ? 660 : 570;
  const capucha = m !== "redondo", cierre = !espalda && ["cire", "camperon", "kids"].includes(m);
  const linea = c === "negro" || c === "marino" ? "#6d6d72" : "rgba(0,0,0,.45)";
  const trazo = (p, extra = "") => `<path d="${p}" fill="none" ${extra}/>`;
  const forma = (p) => `<path d="${p}" fill="${COLORS[c].hex}"/>`;
  let s = forma("M178 196C120 210 100 250 82 330L44 520L108 536L170 350Z") + forma("M422 196C480 210 500 250 518 330L556 520L492 536L430 350Z")
    + forma(`M178 196Q240 168 300 168Q360 168 422 196L438 340L432 ${largo}Q300 ${largo + 22} 168 ${largo}L162 340Z`)
    + trazo("M50 496L114 512M550 496L486 512") + trazo(`M170 ${largo - 30}Q300 ${largo - 10} 430 ${largo - 30}`);
  if (m === "cire") s += trazo("M172 262Q300 280 428 262M166 340Q300 358 434 340M168 418Q300 436 432 418M168 494Q300 512 432 494");
  if (capucha && espalda) s += forma("M222 182Q228 90 300 90Q372 90 378 182Q370 262 300 292Q230 262 222 182Z");
  else if (capucha) s += forma("M218 190Q214 72 300 72Q386 72 382 190Q346 228 300 236Q254 228 218 190Z") + trazo("M252 184Q250 112 300 112Q350 112 348 184Q326 206 300 210Q274 206 252 184Z");
  else s += trazo("M250 174Q300 222 350 174M242 178Q300 240 358 178");
  if (cierre) s += trazo(`M300 210L300 ${largo + 10}`, 'stroke-width="6"');
  if (!espalda && m === "anorak") s += trazo("M300 232L300 330", 'stroke-width="6"');
  if (!espalda && (m === "anorak" || m === "canguro")) s += trazo("M228 430L372 430L400 525L200 525Z");
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="700" viewBox="0 0 600 700" stroke="${linea}" stroke-width="3" stroke-linejoin="round">${s}</svg>`)}`;
}
