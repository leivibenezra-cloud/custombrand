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
// La misma foto está en la portada y arriba de la página a la que lleva.
// categoría: [foto, descripción, foco en la portada, foco en la página]
export const FOTOS = {
  "camperas-personalizadas": ["colectivo", "Un hombre y una mujer con camperas bomber azul marino en un colectivo vacío", "86% 50%", "85% 40%"],
  "buzos-personalizados": ["escalones", "Tres personas con buzos canguro celestes y pantalones grises en unos escalones de hormigón", "88% 50%", "90% 4%"],
  "remeras-personalizadas": ["camioneta", "Un hombre y una mujer con remeras mostaza y gorras negras junto a una camioneta blanca", "38% 50%", "50% 60%"],
  "gorras-y-pilusos-personalizados": ["m-nico", "Un hombre con gorra negra sentado frente a una persiana amarilla", "50% 10%", "50% 7%"],
  "ropa-deportiva-personalizada": ["niebla", "Tres jugadores de fútbol con camisetas lisas y abrigos al hombro frente a un arco, con niebla", "18% 50%", "20% 0%"],
  "ropa-de-trabajo-personalizada": ["oficio", "Una carpintera con camisa de trabajo verde oliva midiendo una madera", "38% 50%", "50% 40%"],
  "merchandising-para-empresas": ["mesa-merch", "Buzo, remera, gorras, mochila, bufanda, medias, taza, botella, cuaderno y bolsa sobre fondo amarillo", "50% 50%", "50% 50%"],
  "merchandising-para-eventos": ["evento", "Cuatro personas del equipo de un evento con remeras verdes iguales y cintas coral, junto al escenario", "42% 50%", "50% 50%"],
};
// Puertas de la portada: [categoría, nombre]
const PUERTAS = [
  ["camperas-personalizadas", "Camperas"], ["buzos-personalizados", "Buzos"], ["remeras-personalizadas", "Remeras"], ["gorras-y-pilusos-personalizados", "Gorras y pilusos"],
  ["camperas-para-chicos", "Chicos"], ["ropa-deportiva-personalizada", "Deporte"], ["ropa-de-trabajo-personalizada", "Trabajo"], ["merchandising-para-empresas", "Merchandising"],
];

// La portada son fotos que llevan a cada página. Los productos se ven adentro.
export function inicio({ u, N, CATS, PRENDAS, RUBROS, img, ruta, esc }) {
  const cabeza = (id, titulo, enlace, texto) => `<div class="seccion-cabeza"><h2 id="${id}">${titulo}</h2>${enlace ? `<a class="enlace" href="${u(enlace)}">${texto}</a>` : ""}</div>`;
  const puerta = (enlace, foto, titulo, texto) => `<li><a href="${u(enlace)}">${foto}<h3>${titulo}</h3><p>${texto}</p></a></li>`;
  const recorte = (n, foco) => `<span class="afiche con-foto"><img src="${ruta(n)}" width="1536" height="864" alt="" loading="lazy" decoding="async" style="object-position:${foco}"></span>`;
  const categorias = PUERTAS.map(([slug, nombre]) => {
    const c = CATS.find((x) => x.slug === slug), n = PRENDAS.filter((p) => CATS[p.cat] === c).length;
    return puerta(slug + "/", FOTOS[slug] ? recorte(FOTOS[slug][0], FOTOS[slug][2]) : `<span class="afiche con-foto">${img("p-k-sherpa", "", { chica: "(max-width: 900px) 50vw, 25vw" })}</span>`, nombre, n ? (n === 1 ? "1 disponible" : `${n} disponibles`) : "Ideas para consultar");
  });
  const colecciones = ["tercer-tiempo", "viento-sur", "esquina", "turno-noche"].map((s) => COLECCIONES.find((c) => c.slug === s));
  const grupos = [[RUBROS[0], "gol", "50% 50%", "Los colores de la camiseta"], [RUBROS[1], "paraguas", "42% 50%", "Buzos y camperas con el escudo"], [RUBROS[2], "cafe", "42% 50%", "Uniformes, eventos y regalos"], [{ nav: "Eventos", slug: "merchandising-para-eventos" }, "evento", "42% 50%", "Ideas para festivales y congresos"]];
  const ayuda = [["como-comprar/", "Cómo comprar", "El pedido, paso a paso"], ["tecnicas-de-estampado/", "Técnicas", "Serigrafía, DTF, bordado y sublimación"], ["probador/", "Probar mi logo", "Subilo y miralo en la prenda"], ["preguntas-frecuentes/", "Preguntas frecuentes", "Mínimos, plazos y talles"]];
  return `<section class="tapa" aria-labelledby="t-tapa">
<div class="tapa-texto"><h1 id="t-tapa">Ropa y merchandising personalizado para equipos, empresas y eventos</h1>
<p>Solo por mayor. El mínimo habitual es de ${N.minimo} por modelo.</p>
<p class="acciones"><a class="boton" href="${u("productos/")}">Ver productos</a><a class="enlace" href="${u("pedido/")}">Pedir presupuesto</a></p>
<label class="equipo-tapa"><span>Escribí el nombre de tu equipo y miralo en las espaldas</span><input id="equipo-tapa" maxlength="14" placeholder="Los Halcones" autocomplete="off" spellcheck="false"></label></div>
<div class="lista-marco"><div class="lista">
<img src="/assets/campana/col-la-lista.jpg" width="1536" height="864" alt="Seis personas de espaldas con buzos negros iguales frente a una pared amarilla" fetchpriority="high">
<ul class="espaldas" aria-hidden="true">${ESPALDAS.map(([n, num, x]) => `<li style="left:${x}%"><span class="del-equipo"></span><span class="apodo">${n}</span><b>${num}</b></li>`).join("")}</ul>
</div></div></section>

<section class="ancho bloque" aria-labelledby="t-cats">${cabeza("t-cats", "Productos", "productos/", "Ver todos")}<ul class="puertas">${categorias.join("")}</ul></section>

<section class="ancho bloque" aria-labelledby="t-colec">${cabeza("t-colec", "Colecciones", "colecciones/", `Ver las ${COLECCIONES.length}`)}<ul class="puertas">${colecciones.map((c) => puerta(`colecciones/${c.slug}/`, arte(c), c.nombre, esc(c.bajada))).join("")}</ul></section>

<section class="ancho bloque" aria-labelledby="t-quien">${cabeza("t-quien", "Para quién")}<ul class="puertas">${grupos.map(([r, f, foco, d]) => puerta(r.slug + "/", recorte(f, foco), r.nav, d)).join("")}</ul></section>

<section class="ancho bloque" aria-labelledby="t-ayuda">${cabeza("t-ayuda", "Antes de pedir")}<ul class="grupos">${ayuda.map(([r, t, d]) => puerta(r, "", t, d)).join("")}</ul></section>`;
}
