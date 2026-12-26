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
<a href="${u("tecnicas-de-estampado/")}">Técnicas</a><a href="${u("como-comprar/")}">Cómo comprar</a><a class="solo-movil" href="${u("productos/")}#buscar">Buscar</a><a class="solo-movil" href="${u("probador/")}">Probar mi logo</a><a class="solo-movil" href="${u("nosotros/")}">Nosotros</a><a class="solo-movil" href="${u("contacto/")}">Contacto</a>
<div class="menu-pie solo-movil"><a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="boton claro" href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">WhatsApp</a></div></nav>
<div class="cabeza-der"><a class="solo-compu" href="${u("productos/")}#buscar">Buscar</a><a class="ver-pedido" href="${u("pedido/")}">Pedir presupuesto <span class="cuenta" hidden></span></a><button type="button" class="abrir-menu" aria-expanded="false" aria-controls="menu">Menú</button></div>
</div></header>`;
};

export const pie = ({ u, wa, N, CATS, RUBROS }) => `<footer class="pie"><p class="ancho firma" aria-hidden="true">Hecho para ir juntos.</p><div class="ancho pie-grilla">
<div><img class="logo-pie" src="/assets/logo-cb.png" width="653" height="362" alt="CustomBrand"><p>Indumentaria y merchandising personalizado por mayor. Buenos Aires, con envíos a todo el país.</p></div>
<nav aria-label="Productos"><h2>Productos</h2>${CATS.filter((c) => c.disponibles).map((c) => `<a href="${u(c.slug + "/")}">${c.nav}</a>`).join("")}<a href="${u("productos/")}">Todos, con ideas</a></nav>
<nav aria-label="Para quién"><h2>Para quién</h2>${RUBROS.map((r) => `<a href="${u(r.slug + "/")}">${r.nav}</a>`).join("")}<a href="${u("merchandising-para-eventos/")}">Eventos</a><a href="${u("colecciones/")}">Colecciones</a></nav>
<nav aria-label="Ayuda"><h2>Ayuda</h2><a href="${u("como-comprar/")}">Cómo comprar</a><a href="${u("tecnicas-de-estampado/")}">Técnicas de estampado</a><a href="${u("probador/")}">Probar mi logo</a><a href="${u("preguntas-frecuentes/")}">Preguntas frecuentes</a><a href="${u("nosotros/")}">Nosotros</a><a href="${u("contacto/")}">Contacto</a></nav>
<div><h2>Contacto</h2><a href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">WhatsApp ${N.whatsappVisible}</a><a href="mailto:${N.email}">${N.email}</a><a href="https://www.instagram.com/${N.instagram}/">@${N.instagram}</a><p>Lunes a jueves de 10 a 18<br>Viernes de 10 a 14</p></div>
</div><p class="ancho aviso-fotos">Imágenes ilustrativas. El producto final puede variar.</p></footer>`;

// La Lista: seis espaldas (imagen conceptual) con nombre y número puestos con HTML.
// x = centro de cada espalda, en % del ancho de la foto.
const ESPALDAS = [["Martu", 4, 6.3], ["Juani", 7, 23.4], ["Sofi", 10, 40.1], ["Cande", 1, 57.1], ["Toto", 9, 74.9], ["Agus", 5, 92]];
// Índice visual de productos: [foto, nombre, dirección, nota]
const MOSAICO = [
  ["m-tomi", "Camperas", "camperas-personalizadas/"], ["m-cata", "Buzos", "buzos-personalizados/"], ["m-luz", "Remeras", "remeras-personalizadas/"],
  ["m-nico", "Gorras", "gorras-y-pilusos-personalizados/"], ["p-k-sherpa", "Chicos", "camperas-para-chicos/"], ["basquet", "Deportiva", "ropa-deportiva-personalizada/", "Idea"],
];

export function inicio({ u, N, CATS, RUBROS, TECNICAS, porId, grilla, preguntas, PREGUNTAS, extras, img, ruta, wa, esc }) {
  const dos = ["tercer-tiempo", "viento-sur"].map((s) => COLECCIONES.find((c) => c.slug === s));
  const taller = [["det-union", "Unión de dos colores"], ["det-capucha", "Capucha y costuras"], ["det-sherpa", "Interior de sherpa"]];
  return `<section class="tapa" aria-labelledby="t-tapa">
<div class="lista-marco"><div class="lista">
<img src="/assets/campana/col-la-lista.jpg" width="1536" height="864" alt="Seis personas de espaldas con buzos negros iguales frente a una pared amarilla" fetchpriority="high">
<ul class="espaldas" aria-hidden="true">${ESPALDAS.map(([n, num, x]) => `<li style="left:${x}%"><span class="del-equipo"></span><span class="apodo">${n}</span><b>${num}</b></li>`).join("")}</ul>
</div></div>
<div class="tapa-texto"><p class="lema">Hecho para ir juntos.</p>
<label class="equipo-tapa"><span>Escribí el nombre de tu equipo y miralo en las espaldas</span><input id="equipo-tapa" maxlength="14" placeholder="Los Halcones" autocomplete="off" spellcheck="false"></label></div>
<div class="tapa-pie"><h1 id="t-tapa">Ropa y merchandising personalizado para equipos, empresas y eventos</h1>
<div><p class="acciones"><a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="enlace" href="${u("productos/")}">Ver productos</a></p>
<p class="nota">Trabajamos solo por mayor.</p></div></div>
<ol class="ancho tres-pasos"><li><b>Elegís la prenda</b><span>Con el color, la técnica y los talles. El mínimo habitual es de ${N.minimo} por modelo.</span></li><li><b>Pedís el presupuesto</b><span>Nos mandás la lista por WhatsApp. En el sitio no se compra ni se paga.</span></li><li><b>Confirmamos juntos</b><span>Diseño, talles y precio, antes de producir.</span></li></ol>
</section>

<section class="mosaico" aria-labelledby="t-cats"><div class="ancho seccion-cabeza"><h2 id="t-cats">Qué hacemos</h2><a class="enlace" href="${u("productos/")}">Ver todo el catálogo</a></div>
<ul>${MOSAICO.map(([f, t, r, nota]) => `<li><a href="${u(r)}">${img(f, "")}<span>${t}${nota ? ` <small>${nota}</small>` : ""}</span></a></li>`).join("")}</ul></section>

`.trimEnd() + `

<section class="mundo" aria-labelledby="t-buzos"><img src="/assets/campana/escalones.jpg" width="1536" height="864" alt="Tres personas con buzos canguro celestes y pantalones grises en unos escalones de hormigón" loading="lazy" style="object-position:100% 50%">
<div class="ancho mundo-texto"><h2 id="t-buzos">El mismo buzo para todos</h2><p>Canguro o cuello redondo, con el logo de tu grupo.</p><a class="boton" href="${u("buzos-personalizados/")}">Ver los buzos</a></div></section>

<section class="mundo" aria-labelledby="t-deporte"><img src="/assets/campana/niebla.jpg" width="1536" height="864" alt="Tres jugadores de fútbol con camisetas lisas y abrigos al hombro frente a un arco, con niebla" loading="lazy" style="object-position:10% 50%">
<div class="ancho mundo-texto"><h2 id="t-deporte">Cada deporte, sus colores</h2><p>Fútbol, básquet, vóley, rugby, hockey y running. Son ideas: te confirmamos qué se puede hacer.</p><a class="boton" href="${u("ropa-deportiva-personalizada/")}">Ver las camisetas</a></div>
<div class="ancho deporte-lista">${grilla(["DE01", "DE06", "DE09", "DE10", "DE11"].map((id) => extras.find((p) => p.id === id)))}</div></section>

<section class="mundo" aria-labelledby="t-mundo"><img src="/assets/campana/mesa-merch.jpg" width="1536" height="864" alt="Buzo, remera, gorras, mochila, bufanda, medias, taza, botella, cuaderno y bolsa sobre fondo amarillo" loading="lazy">
<div class="ancho mundo-texto"><h2 id="t-mundo">Mucho más que ropa</h2><p>Bolsos, gorras, medias, botellas, cuadernos y kits. Muchas son ideas: te confirmamos qué se puede hacer.</p><a class="boton" href="${u("productos/")}?estado=concepto">Ver las ideas</a></div></section>

<section class="campanas" aria-labelledby="t-colec"><div class="ancho seccion-cabeza"><h2 id="t-colec">Colecciones</h2><a class="enlace" href="${u("colecciones/")}">Ver las ${COLECCIONES.length}</a></div>
${dos.map((c) => `<a class="campana-grande" href="${u(`colecciones/${c.slug}/`)}">${arte(c)}<span class="campana-texto"><h3>${c.nombre}</h3><span>${esc(c.bajada)}</span></span></a>`).join("")}</section>

<section class="elegidos ancho" aria-labelledby="t-eleg"><h2 id="t-eleg">Disponibles para pedir</h2>${grilla(["canguro", "bitono", "bomber", "piluso"].map(porId))}</section>

<section class="taller" aria-labelledby="t-taller"><div class="ancho taller-grilla">
<div class="taller-fotos"><figure class="grande">${img("taller-bordado", "Tres arcos bordados en hilo amarillo sobre tela negra")}<figcaption>Bordado</figcaption></figure><figure>${img("taller-estampa", "Franjas y un círculo negros estampados sobre algodón claro")}<figcaption>Estampado</figcaption></figure>${taller.map(([n, t]) => `<figure>${img(n, t)}<figcaption>${t}</figcaption></figure>`).join("")}</div>
<div class="taller-texto"><h2 id="t-taller">Se nota de cerca</h2><p>Antes de producir definimos con vos cómo se aplica el logo.</p><ul>${TECNICAS.map(([t, , p]) => `<li><b>${t}</b><span>${p}</span></li>`).join("")}</ul><a class="enlace" href="${u("tecnicas-de-estampado/")}">Comparar las técnicas</a></div></div></section>

<section class="quienes ancho" aria-labelledby="t-quien"><h2 id="t-quien">Para quién</h2>
<ul>${[[RUBROS[0].nav, RUBROS[0].slug, "Los colores de la camiseta, en todos los talles"], [RUBROS[1].nav, RUBROS[1].slug, "Buzos y camperas con el escudo"], [RUBROS[2].nav, RUBROS[2].slug, "Uniformes, eventos y regalos"], ["Eventos", "merchandising-para-eventos", "Ideas para festivales y congresos"]].map(([n, s, d]) => `<li><a href="${u(s + "/")}"><h3>${n}</h3><p>${d}</p></a></li>`).join("")}</ul></section>

<section class="dudas ancho" aria-labelledby="t-dudas"><div class="seccion-cabeza"><h2 id="t-dudas">Antes de pedir</h2><a class="enlace" href="${u("preguntas-frecuentes/")}">Ver todas las preguntas</a></div>${preguntas(PREGUNTAS.slice(0, 4))}</section>

<section class="pano"><div class="ancho"><h2>Contanos qué tienen en mente</h2><p>Armá la lista con lo que ya sabés, o contanos la idea y la pensamos juntos.</p><p class="acciones"><a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="enlace" href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">Escribir por WhatsApp</a></p></div></section>`;
}
