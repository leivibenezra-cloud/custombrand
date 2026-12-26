// Encabezado, pie y portada. Las páginas interiores están en armar.mjs.
import { COLECCIONES, arte } from "./colecciones.mjs";

// Productos en cinco grupos. "prendas" son las categorías que muestran sus modelos disponibles.
const GRUPOS = [
  { t: "Camperas", prendas: "camperas-personalizadas", otras: ["camperas-para-chicos"] },
  { t: "Buzos", prendas: "buzos-personalizados" },
  { t: "Remeras", prendas: "remeras-personalizadas", otras: ["ropa-deportiva-personalizada"] },
  { t: "Gorras y accesorios", prendas: "gorras-y-pilusos-personalizados", otras: ["medias-personalizadas", "mochilas-y-bolsos-personalizados"] },
  { t: "Otros productos", otras: ["ropa-de-trabajo-personalizada", "merchandising-para-empresas", "kits-de-bienvenida", "banderas-bufandas-y-pins", "merchandising-para-eventos"] },
];

// <details> abre y cierra sin JavaScript y Google lee todos los enlaces.
export const encabezado = ({ u, esc, CATS, PRENDAS, RUBROS, urlPrenda, wa }) => {
  const cat = (slug) => CATS.find((c) => c.slug === slug);
  const nombre = { "ropa-deportiva-personalizada": "Camisetas y deporte", "ropa-de-trabajo-personalizada": "Ropa de trabajo", "camperas-para-chicos": "Camperas para chicos" };
  return `<header class="cabeza"><div class="cabeza-fila">
<a class="marca" href="${u()}" aria-label="CustomBrand, inicio"><span class="logo"></span></a>
<nav id="menu" class="menu" aria-label="Principal">
<details name="menu" class="ancho-total"><summary>Productos</summary><div class="panel panel-productos">
${GRUPOS.map((g) => `<div class="grupo">${g.prendas ? `<a class="grupo-titulo" href="${u(g.prendas + "/")}">${g.t}</a>` : `<p class="grupo-titulo">${g.t}</p>`}<ul>${g.prendas ? PRENDAS.filter((p) => CATS[p.cat] === cat(g.prendas)).map((p) => `<li><a href="${urlPrenda(p)}">${esc(p.breve || p.nombre)}</a></li>`).join("") : ""}</ul>${g.otras ? `<ul class="mas">${g.otras.map((x) => `<li><a href="${u(x + "/")}">${nombre[x] || cat(x).nav}${cat(x).disponibles ? "" : ' <small>Ideas</small>'}</a></li>`).join("")}</ul>` : ""}</div>`).join("")}
<a class="ver-todo" href="${u("productos/")}">Ver todos los productos</a></div></details>
<details name="menu" class="corto"><summary>Colecciones</summary><div class="panel"><ul>${COLECCIONES.map((c) => `<li><a href="${u(`colecciones/${c.slug}/`)}">${c.nombre}</a></li>`).join("")}<li><a href="${u("colecciones/")}">Ver todas</a></li></ul></div></details>
<details name="menu" class="corto"><summary>Para quién</summary><div class="panel"><ul>${RUBROS.map((r) => `<li><a href="${u(r.slug + "/")}">${r.nav}</a></li>`).join("")}<li><a href="${u("merchandising-para-eventos/")}">Eventos</a></li></ul></div></details>
<a href="${u("tecnicas-de-estampado/")}">Técnicas</a><a href="${u("como-comprar/")}">Cómo comprar</a><a class="solo-movil menor" href="${u("productos/")}#buscar">Buscar</a><a class="solo-movil menor" href="${u("probador/")}">Probar mi logo</a><a class="solo-movil menor" href="${u("nosotros/")}">Nosotros</a><a class="solo-movil menor" href="${u("contacto/")}">Contacto</a>
<div class="menu-pie solo-movil"><a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="boton claro" href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">WhatsApp</a></div></nav>
<div class="cabeza-der"><a class="solo-compu" href="${u("productos/")}#buscar">Buscar</a><a class="ver-pedido" href="${u("pedido/")}">Pedir presupuesto <span class="cuenta" hidden></span></a><button type="button" class="abrir-menu" aria-expanded="false" aria-controls="menu">Menú</button></div>
</div></header>`;
};

export const pie = ({ u, wa, N, CATS, RUBROS }) => `<footer class="pie"><div class="ancho pie-grilla">
<div><img class="logo-pie" src="/assets/logo-cb.png" width="653" height="362" alt="CustomBrand"><p class="lema">Hecho para ir juntos.</p><p>Indumentaria y merchandising personalizado por mayor. Buenos Aires, con envíos a todo el país.</p></div>
<nav aria-label="Productos"><h2>Productos</h2>${CATS.filter((c) => c.disponibles).map((c) => `<a href="${u(c.slug + "/")}">${c.nav}</a>`).join("")}<a href="${u("productos/")}">Todos, con ideas</a></nav>
<nav aria-label="Para quién"><h2>Para quién</h2>${RUBROS.map((r) => `<a href="${u(r.slug + "/")}">${r.nav}</a>`).join("")}<a href="${u("merchandising-para-eventos/")}">Eventos</a><a href="${u("colecciones/")}">Colecciones</a></nav>
<nav aria-label="Ayuda"><h2>Ayuda</h2><a href="${u("como-comprar/")}">Cómo comprar</a><a href="${u("tecnicas-de-estampado/")}">Técnicas de estampado</a><a href="${u("probador/")}">Probar mi logo</a><a href="${u("preguntas-frecuentes/")}">Preguntas frecuentes</a><a href="${u("nosotros/")}">Nosotros</a><a href="${u("contacto/")}">Contacto</a></nav>
<div><h2>Contacto</h2><a href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">WhatsApp ${N.whatsappVisible}</a><a href="mailto:${N.email}">${N.email}</a><a href="https://www.instagram.com/${N.instagram}/">@${N.instagram}</a><p>Lunes a jueves de 10 a 18<br>Viernes de 10 a 14</p></div>
</div><p class="ancho aviso-fotos">Imágenes ilustrativas. El producto final puede variar.</p></footer>`;

// La Lista: seis espaldas (imagen conceptual) con nombre y número puestos con HTML.
// x = centro de cada espalda, en % del ancho de la foto.
const ESPALDAS = [["Martu", 4, 6.3], ["Juani", 7, 23.4], ["Sofi", 10, 40.1], ["Cande", 1, 57.1], ["Toto", 9, 74.9], ["Agus", 5, 92]];
// Categorías de la portada: [foto, nombre, dirección, nota]
const ACCESOS = [
  ["m-tomi", "Camperas", "camperas-personalizadas/"], ["m-cata", "Buzos", "buzos-personalizados/"], ["m-luz", "Remeras", "remeras-personalizadas/"],
  ["m-nico", "Gorras", "gorras-y-pilusos-personalizados/"], ["p-k-sherpa", "Chicos", "camperas-para-chicos/"], ["basquet", "Deportiva", "ropa-deportiva-personalizada/", "Ideas"],
];
const EN_PORTADA = ["canguro", "bomber", "remera", "gorra", "bitono", "redondo", "cire", "piluso"];

// La portada funciona como la entrada de un catálogo: categorías, productos y después lo demás.
export function inicio({ u, N, PRENDAS, RUBROS, TECNICAS, porId, grilla, preguntas, PREGUNTAS, extras, img, esc }) {
  const cabeza = (id, titulo, enlace, texto) => `<div class="seccion-cabeza"><h2 id="${id}">${titulo}</h2><a class="enlace" href="${u(enlace)}">${texto}</a></div>`;
  const foto = (n, alt, foco) => `<img src="/assets/campana/${n}.jpg" width="1536" height="864" alt="${alt}" loading="lazy" decoding="async" style="object-position:${foco}">`;
  const mundos = [
    ["escalones", "Tres personas con buzos canguro celestes y pantalones grises en unos escalones de hormigón", "78% 50%", "Buzos para todo el grupo", "Canguro o cuello redondo, con tu logo.", "buzos-personalizados/", "Ver los buzos"],
    ["niebla", "Tres jugadores de fútbol con camisetas lisas y abrigos al hombro frente a un arco, con niebla", "20% 50%", "Ropa para cada deporte", "Son ideas: te confirmamos qué se puede hacer.", "ropa-deportiva-personalizada/", "Ver las camisetas"],
    ["mesa-merch", "Buzo, remera, gorras, mochila, bufanda, medias, taza, botella, cuaderno y bolsa sobre fondo amarillo", "50% 50%", "Bolsos, tazas y regalos", "Muchas son ideas: te confirmamos qué se puede hacer.", "productos/?estado=concepto", "Ver las ideas"],
  ];
  const grupos = [[RUBROS[0].nav, RUBROS[0].slug, "Los colores de la camiseta, en todos los talles"], [RUBROS[1].nav, RUBROS[1].slug, "Buzos y camperas con el escudo"], [RUBROS[2].nav, RUBROS[2].slug, "Uniformes, eventos y regalos"], ["Eventos", "merchandising-para-eventos", "Ideas para festivales y congresos"]];
  const colecciones = ["tercer-tiempo", "viento-sur", "esquina", "turno-noche"].map((s) => COLECCIONES.find((c) => c.slug === s));
  return `<section class="tapa" aria-labelledby="t-tapa">
<div class="tapa-texto"><h1 id="t-tapa">Ropa y merchandising personalizado para equipos, empresas y eventos</h1>
<p>Solo por mayor. El mínimo habitual es de ${N.minimo} por modelo.</p>
<p class="acciones"><a class="boton" href="${u("productos/")}">Ver productos</a><a class="enlace" href="${u("pedido/")}">Pedir presupuesto</a></p>
<label class="equipo-tapa"><span>Escribí el nombre de tu equipo y miralo en las espaldas</span><input id="equipo-tapa" maxlength="14" placeholder="Los Halcones" autocomplete="off" spellcheck="false"></label></div>
<div class="lista-marco"><div class="lista">
<img src="/assets/campana/col-la-lista.jpg" width="1536" height="864" alt="Seis personas de espaldas con buzos negros iguales frente a una pared amarilla" fetchpriority="high">
<ul class="espaldas" aria-hidden="true">${ESPALDAS.map(([n, num, x]) => `<li style="left:${x}%"><span class="del-equipo"></span><span class="apodo">${n}</span><b>${num}</b></li>`).join("")}</ul>
</div></div></section>

<section class="ancho accesos" aria-labelledby="t-cats"><h2 id="t-cats" class="oculto">Categorías</h2>
<ul>${ACCESOS.map(([f, t, r, nota]) => `<li><a href="${u(r)}">${img(f, "")}<span>${t}${nota ? ` <small>${nota}</small>` : ""}</span></a></li>`).join("")}</ul></section>

<section class="ancho bloque" aria-labelledby="t-eleg">${cabeza("t-eleg", "Disponibles para pedir", "productos/", `Ver los ${PRENDAS.length}`)}${grilla(EN_PORTADA.map(porId))}</section>

<section class="ancho bloque" aria-labelledby="t-pasos"><div class="seccion-cabeza"><h2 id="t-pasos">Cómo se pide</h2><a class="enlace" href="${u("como-comprar/")}">Ver el paso a paso</a></div>
<ol class="tres-pasos"><li><b>Elegís la prenda</b><span>Con el color, la técnica y los talles.</span></li><li><b>Pedís el presupuesto</b><span>Nos mandás la lista por WhatsApp. En el sitio no se compra ni se paga.</span></li><li><b>Confirmamos juntos</b><span>Diseño, talles y precio, antes de producir.</span></li></ol></section>

<section class="ancho bloque" aria-labelledby="t-mundos"><h2 id="t-mundos" class="oculto">Más para tu grupo</h2>
<ul class="fichas-foto tres">${mundos.map(([f, alt, foco, t, d, r, e]) => `<li><a href="${u(r)}">${foto(f, alt, foco)}<h3>${t}</h3><p>${d}</p><span class="ir">${e}</span></a></li>`).join("")}</ul></section>

<section class="ancho bloque" aria-labelledby="t-deporte">${cabeza("t-deporte", "Ideas para tu equipo", "ropa-deportiva-personalizada/", "Ver todas")}${grilla(["DE01", "DE06", "DE09", "DE10"].map((id) => extras.find((p) => p.id === id)))}</section>

<section class="ancho bloque" aria-labelledby="t-colec">${cabeza("t-colec", "Colecciones", "colecciones/", `Ver las ${COLECCIONES.length}`)}
<ul class="fichas-foto cuatro">${colecciones.map((c) => `<li><a href="${u(`colecciones/${c.slug}/`)}">${arte(c)}<h3>${c.nombre}</h3><p>${esc(c.bajada)}</p></a></li>`).join("")}</ul></section>

<section class="ancho bloque" aria-labelledby="t-quien"><h2 id="t-quien">Para quién</h2>
<ul class="grupos">${grupos.map(([n, s, d]) => `<li><a href="${u(s + "/")}"><h3>${n}</h3><p>${d}</p></a></li>`).join("")}</ul></section>

<div class="ancho bloque ayuda-inicio">
<section aria-labelledby="t-tec">${cabeza("t-tec", "Técnicas", "tecnicas-de-estampado/", "Comparar")}<ul class="tecnicas">${TECNICAS.map(([t, , p]) => `<li><b>${t}</b><span>${p}</span></li>`).join("")}</ul></section>
<section aria-labelledby="t-dudas">${cabeza("t-dudas", "Antes de pedir", "preguntas-frecuentes/", "Ver todas las preguntas")}${preguntas(PREGUNTAS.slice(0, 4))}</section></div>`;
}
