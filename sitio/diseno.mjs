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
  const nombre = { "ropa-deportiva-personalizada": "Indumentaria deportiva", "ropa-de-trabajo-personalizada": "Ropa de trabajo", "camperas-para-chicos": "Camperas para chicos" };
  return `<header class="cabeza"><div class="cabeza-fila">
<a class="marca" href="${u()}" aria-label="CustomBrand, inicio"><span class="logo"></span></a>
<nav id="menu" class="menu" aria-label="Principal">
<details name="menu" class="ancho-total"><summary>Productos</summary><div class="panel panel-productos">
${GRUPOS.map((g) => ({ ...g, otras: g.otras?.filter((x) => cat(x).publicada) })).filter((g) => g.prendas || g.otras?.length).map((g) => `<div class="grupo">${g.prendas ? `<a class="grupo-titulo" href="${u(g.prendas + "/")}">${g.t}</a>` : `<p class="grupo-titulo">${g.t}</p>`}<ul>${g.prendas ? PRENDAS.filter((p) => CATS[p.cat] === cat(g.prendas)).map((p) => `<li><a href="${urlPrenda(p)}">${esc(p.breve || p.nombre)}</a></li>`).join("") : ""}</ul>${g.otras?.length ? `<ul class="mas">${g.otras.map((x) => `<li><a href="${u(x + "/")}">${nombre[x] || cat(x).nav}${cat(x).disponibles || x === "merchandising-para-eventos" ? "" : ' <small>Ideas</small>'}</a></li>`).join("")}</ul>` : ""}</div>`).join("")}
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
</div><p class="ancho aviso-fotos">Imágenes ilustrativas. El producto final puede variar.</p></footer>
<a class="wa-fijo" href="${wa("Hola CustomBrand, quiero hacer una consulta.")}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">WhatsApp</a>`;

// La Lista: seis espaldas (imagen conceptual) con nombre y número puestos con HTML.
// x = centro de cada espalda, en % del ancho de la foto.
const ESPALDAS = [["Martu", 4, 6.3], ["Juani", 7, 23.4], ["Sofi", 10, 40.1], ["Cande", 1, 57.1], ["Toto", 9, 74.9], ["Agus", 5, 92]];
// Foto que abre cada categoría: [foto, descripción, foco]
export const FOTOS = {
  "camperas-personalizadas": ["colectivo", "Un hombre y una mujer con camperas bomber azul marino en un colectivo vacío", "85% 40%"],
  "buzos-personalizados": ["escalones", "Tres personas con buzos canguro celestes y pantalones grises en unos escalones de hormigón", "90% 4%"],
  "remeras-personalizadas": ["camioneta", "Un hombre y una mujer con remeras mostaza y gorras negras junto a una camioneta blanca", "50% 60%"],
  "gorras-y-pilusos-personalizados": ["m-nico", "Un hombre con gorra negra sentado frente a una persiana amarilla", "50% 7%"],
  "ropa-deportiva-personalizada": ["niebla", "Tres jugadores de fútbol con camisetas lisas y abrigos al hombro frente a un arco, con niebla", "20% 0%"],
  "merchandising-para-empresas": ["mesa-merch", "Buzo, remera, gorras, mochila, bufanda, medias, taza, botella, cuaderno y bolsa sobre fondo amarillo", "50% 50%"],
  "merchandising-para-eventos": ["evento", "Cuatro personas del equipo de un evento con remeras verdes iguales y cintas coral, junto al escenario", "50% 50%"],
};
// Las cuatro fotos de la portada: [foto o colección, foco, título, página, subcategorías].
const PUERTAS = [
  ["colectivo", "85% 40%", "Indumentaria", "productos/", [["camperas-personalizadas/", "Camperas"], ["buzos-personalizados/", "Buzos"], ["remeras-personalizadas/", "Remeras"], ["gorras-y-pilusos-personalizados/", "Gorras"], ["camperas-para-chicos/", "Chicos"]]],
  ["niebla", "20% 10%", "Clubes y egresados", "camperas-para-clubes/", [["camperas-para-clubes/", "Clubes"], ["buzos-de-egresados/", "Egresados"], ["ropa-para-colegios/", "Colegios"], ["ropa-deportiva-personalizada/", "Indumentaria deportiva"]]],
  ["mesa-merch", "50% 50%", "Empresas y eventos", "merchandising-para-empresas/", [["", "Empresas"], ["merchandising-para-eventos/", "Eventos"], ["mochilas-y-bolsos-personalizados/", "Bolsos"]]],
  ["col:tercer-tiempo", "", "Colecciones", "colecciones/", [["colecciones/tercer-tiempo/", "Tercer Tiempo"], ["colecciones/viento-sur/", "Viento Sur"], ["colecciones/esquina/", "Esquina"], ["colecciones/turno-noche/", "Turno Noche"], ["colecciones/", `Ver las ${COLECCIONES.length}`]]],
];

export const laLista = () => `<div class="lista-marco"><div class="lista">
<img src="/assets/campana/col-la-lista.jpg" width="1536" height="864" alt="Seis personas de espaldas con buzos negros iguales frente a una pared amarilla" fetchpriority="high">
<ul class="espaldas" aria-hidden="true">${ESPALDAS.map(([n, num, x]) => `<li style="left:${x}%"><span class="del-equipo"></span><span class="apodo">${n}</span><b>${num}</b></li>`).join("")}</ul>
</div></div>`;

// La portada: cuatro fotos y, debajo de cada una, sus subcategorías. Los productos se ven adentro.
export function inicio({ u, N, RUBROS, ruta }) {
  const foto = (n, foco) => n.startsWith("col:") ? arte(COLECCIONES.find((c) => c.slug === n.slice(4))) : `<span class="afiche con-foto"><img src="${ruta(n)}" width="1536" height="864" alt="${Object.values(FOTOS).find((f) => f[0] === n)?.[1] || ""}" loading="lazy" decoding="async" style="object-position:${foco}"></span>`;
  const puertas = PUERTAS.map(([n, foco, titulo, pagina, otras]) => `<li><a class="puerta" href="${u(pagina)}">${foto(n, foco)}<h3>${titulo}</h3></a><p class="subcategorias">${otras.map(([r, t]) => `<a href="${u(r || RUBROS[2].slug + "/")}">${t}</a>`).join("")}</p></li>`);
  return `<section class="tapa" aria-labelledby="t-tapa">
<div class="tapa-texto"><h1 id="t-tapa">Indumentaria personalizada <span>con tu logo para empresas, clubes y egresados</span></h1>
<p>Por mayor, desde ${N.minimo} unidades por modelo. Envíos a toda la Argentina.</p>
<p class="acciones"><a class="boton" href="${u("productos/")}">Ver productos</a><a class="enlace" href="${u("pedido/")}">Pedir presupuesto</a></p>
<label class="equipo-tapa"><span>Escribí el nombre de tu equipo y miralo en las espaldas</span><input id="equipo-tapa" maxlength="14" placeholder="Los Halcones" autocomplete="off" spellcheck="false"></label></div>
${laLista()}</section>

<section class="ancho bloque" aria-labelledby="t-cats"><h2 id="t-cats" class="oculto">Categorías</h2><ul class="puertas">${puertas.join("")}</ul></section>

<section class="ancho bloque dos-columnas" aria-labelledby="t-que"><div><h2 id="t-que">Indumentaria personalizada por mayor</h2></div>
<div><p>Hacemos <a href="${u("camperas-personalizadas/")}">camperas personalizadas</a>, <a href="${u("buzos-personalizados/")}">buzos</a>, <a href="${u("remeras-personalizadas/")}">remeras</a> y <a href="${u("gorras-y-pilusos-personalizados/")}">gorras con tu logo</a> para uniformes de empresas, clubes, colegios y promociones de egresados. Según la prenda, usamos <a href="${u("tecnicas-de-estampado/")}">bordado, serigrafía, DTF o sublimación</a>.</p>
<p>Si no tenés el diseño, te ayudamos a crearlo. Atendemos en Buenos Aires y enviamos a todo el país.</p></div></section>`;
}
