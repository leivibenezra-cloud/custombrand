// Las 8 colecciones concepto (Blueprint, capítulo 5) y su portada.
// Si existe public/assets/campana/col-<slug>.jpg se usa esa imagen; si no, un afiche con tipografía y productos.
// Todas las imágenes son conceptuales (generadas con IA) y van rotuladas.
import fs from "node:fs";

// base: prendas disponibles para sugerir cuando la colección no incluye ninguna.
export const COLECCIONES = [
  { slug: "la-lista", cta: "Armá la lista de tu grupo", nombre: "La Lista", para: "Colegios, cursos y promociones", bajada: "Nadie va adelante: todos están escritos.",
    historia: "El buzo de fin de curso lleva todos los nombres. La Lista pone esa lista en el centro, para que cada uno encuentre el suyo y vea a los demás.",
    ids: ["BU08", "BU01", "CA07", "RE01", "BO01", "HI05", "HI04", "KI07"], grafica: "Columna de nombres en letra angosta. En cada prenda, tu nombre va en negro pleno y los demás en contorno.",
    arte: "lista", layout: "fila" },
  { slug: "tercer-tiempo", cta: "Vestí a tu equipo", base: ["rompeviento", "tricolor", "bitono", "camperon"], nombre: "Tercer Tiempo", para: "Clubes, ligas y equipos", bajada: "Lo que pasa después del partido.",
    historia: "Termina el partido y arranca lo mejor: el banco, el agua, la charla. Ropa para el equipo cuando la pelota ya está quieta.",
    ids: ["CA10", "DE01", "DE03", "ME02", "HI01", "HI02", "BO08", "HI08", "KI06"], grafica: "Un escudo propio de tres arcos, uno por cada tiempo, y números anchos.",
    arte: "tiempo", layout: "pano" },
  { slug: "turno-noche", cta: "Equipá a tu turno", nombre: "Turno Noche", para: "Gastronomía, logística y producción", bajada: "La ciudad trabaja aunque esté dormida.",
    historia: "Para los que cierran cuando otros recién se levantan. Ropa de trabajo con el nombre de cada uno y la hora de su turno.",
    ids: ["CA04", "BU02", "TR01", "TR06", "GO03", "ES01", "ES18"], grafica: "La hora del turno como etiqueta cosida y el nombre en tamaño legible.",
    arte: "noche", layout: "detalle" },
  { slug: "esquina", cta: "Hacela con tu grupo", base: ["bomber", "canguro", "gorra", "piluso"], nombre: "Esquina", para: "Marcas, bandas y grupos de amigos", bajada: "Todo grupo empieza en una esquina.",
    historia: "La esquina es donde se decide a dónde ir. Prendas sueltas, con dos palabras que se encuentran en la costura.",
    ids: ["BU06", "RE02", "CA11", "GO04", "GO08", "BO04", "ME01", "ME03"], grafica: "Dos palabras a noventa grados, como carteles de calle, sin calles reales.",
    arte: "esquina", layout: "fila" },
  { slug: "primer-dia", cta: "Preparen el primer día", base: ["redondo", "remera", "gorra", "cire"], nombre: "Primer Día", para: "Empresas y equipos nuevos", bajada: "Algo con tu nombre dice: te estábamos esperando.",
    historia: "El primer día en un trabajo se recuerda. Un kit ordenado por las horas de la jornada, para recibir a quien llega.",
    ids: ["KI01", "KI08", "KI04", "BU05", "RE04", "ES05", "ES01", "ES07", "BO07"], grafica: "El horario del primer día: 9:00 café, 10:00 presentaciones, 13:00 almuerzo.",
    arte: "dia", layout: "pano" },
  { slug: "sobremesa", cta: "Llevala a tu mesa", nombre: "Sobremesa", para: "Familias, restaurantes y regalos", bajada: "Se terminó la comida y nadie se levanta.",
    historia: "Objetos para la hora larga alrededor de la mesa: el mate, las cartas, el mantel con las frases de siempre.",
    ids: ["ES17", "ES16", "ES14", "ES15", "ES03", "ES11", "BO10", "KI05", "TR01", "BU02"], grafica: "Frases de la mesa corriendo por los bordes del mantel.",
    arte: "mesa", layout: "detalle" },
  { slug: "prueba-de-sonido", cta: "Vestí a quienes arman el evento", base: ["remera", "largo", "puffer", "piluso"], nombre: "Prueba de Sonido", para: "Festivales, productoras y congresos", bajada: "Antes de que entre la gente, ya hay un equipo.",
    historia: "Merchandise para quienes arman el evento y para quienes van. El rol en la espalda, grande, para encontrarse de lejos.",
    ids: ["EV07", "EV06", "EV01", "EV02", "EV04", "BO02", "ES08", "GO04"], grafica: "Los roles en la espalda: sonido, luces, prensa.",
    arte: "sonido", layout: "fila" },
  { slug: "viento-sur", cta: "Preparen el viaje", nombre: "Viento Sur", para: "Viajes grupales y aire libre", bajada: "Un micro, viento y una foto que guardan todos.",
    historia: "Para el viaje en grupo hacia el sur: rompevientos que se ven de lejos y un parche por cada parada.",
    ids: ["CA09", "CA06", "CA05", "GO06", "GO03", "ES15", "BO03", "HI10"], grafica: "Curvas de altura dibujadas y un parche por parada.",
    arte: "sur", layout: "pano" },
];

const panel = (id, rotulo = "") => `<span class="panel-foto"><img src="/assets/campana/${id}.jpg" width="900" height="1125" alt="" loading="lazy" decoding="async">${rotulo}</span>`;

const ARTES = {
  noche: () => panel("p-canguro") + panel("p-beanie") + `<span class="turno">22 a 06</span>`,
  esquina: () => panel("p-bomber") + panel("p-gorra") + `<span class="cartel c1">La esquina</span><span class="cartel c2">de siempre</span>`,
  mesa: () => panel("p-redondo") + panel("p-remera") + `<span class="centro">Sobremesa</span>`,
  sonido: () => [["p-largo", "Sonido"], ["p-puffer", "Luces"], ["p-piluso", "Prensa"]].map(([p, r]) => panel(p, `<span class="rol">${r}</span>`)).join(""),
};

// Qué parte de la foto se ve cuando la pantalla la recorta (celular).
const FOCO = { "turno-noche": "86% 50%", esquina: "68% 50%", "prueba-de-sonido": "18% 50%" };

export function arte(c, { prioridad = false } = {}) {
  if (fs.existsSync(new URL(`./public/assets/campana/col-${c.slug}.jpg`, import.meta.url))) {
    const [w, h] = c.slug === "primer-dia" ? [1200, 939] : [1536, 864];
    return `<span class="afiche con-foto"><img src="/assets/campana/col-${c.slug}.jpg" width="${w}" height="${h}" alt="Imagen conceptual de la colección ${c.nombre}"${FOCO[c.slug] ? ` style="object-position:${FOCO[c.slug]}"` : ""} ${prioridad ? 'fetchpriority="high"' : 'loading="lazy"'}><span class="sello">Concepto. Imagen conceptual</span></span>`;
  }
  return `<div class="afiche af-${c.arte}" role="img" aria-label="Boceto de la colección ${c.nombre}">${ARTES[c.arte]()}<span class="sello">Concepto. Imagen conceptual</span></div>`;
}
