// Encabezado, pie y portada. Las páginas interiores están en armar.mjs.
import { COLECCIONES, arte } from "./colecciones.mjs";

const GRUPOS = [
  ["Ropa", ["ropa-deportiva-personalizada", "ropa-de-trabajo-personalizada"]],
  ["Accesorios", ["medias-personalizadas", "mochilas-y-bolsos-personalizados", "banderas-bufandas-y-pins"]],
  ["Empresas y eventos", ["merchandising-para-empresas", "kits-de-bienvenida", "merchandising-para-eventos"]],
];

// <details> abre y cierra sin JavaScript y Google lee todos los enlaces.
export const encabezado = ({ u, esc, CATS, PRENDAS, RUBROS, urlPrenda, wa }) => {
  const reales = CATS.filter((c) => c.disponibles);
  return `<header class="cabeza"><div class="cabeza-fila">
<a class="marca" href="${u()}" aria-label="CustomBrand, inicio"><span class="logo"></span></a>
<nav id="menu" class="menu" aria-label="Principal">
<details name="menu" class="ancho-total"><summary>Productos</summary><div class="panel panel-productos">
${reales.map((c) => `<div class="grupo"><a class="grupo-titulo" href="${u(c.slug + "/")}">${c.nav}</a><ul>${PRENDAS.filter((p) => CATS[p.cat] === c).map((p) => `<li><a href="${urlPrenda(p)}">${esc(p.breve || p.nombre)}</a></li>`).join("")}</ul></div>`).join("")}
<div class="grupo ideas"><p class="grupo-titulo">Ideas y conceptos</p>${GRUPOS.map(([t, slugs]) => `<p class="sub">${t}</p><ul>${slugs.map((s) => { const c = CATS.find((x) => x.slug === s); return `<li><a href="${u(s + "/")}">${c.nav}</a></li>`; }).join("")}</ul>`).join("")}</div>
<a class="ver-todo" href="${u("productos/")}">Ver todos los productos</a></div></details>
<details name="menu" class="corto"><summary>Colecciones</summary><div class="panel"><ul>${COLECCIONES.map((c) => `<li><a href="${u(`colecciones/${c.slug}/`)}">${c.nombre}</a></li>`).join("")}<li><a href="${u("colecciones/")}">Ver todas</a></li></ul></div></details>
<details name="menu" class="corto"><summary>Para quién</summary><div class="panel"><ul>${RUBROS.map((r) => `<li><a href="${u(r.slug + "/")}">${r.nav}</a></li>`).join("")}<li><a href="${u("merchandising-para-eventos/")}">Eventos</a></li></ul></div></details>
<a href="${u("tecnicas-de-estampado/")}">Técnicas</a><a href="${u("como-comprar/")}">Cómo comprar</a><a class="solo-movil" href="${u("probador/")}">Probar mi logo</a><a class="solo-movil" href="${u("nosotros/")}">Nosotros</a><a class="solo-movil" href="${u("contacto/")}">Contacto</a>
<div class="menu-pie solo-movil"><a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="boton claro" href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">WhatsApp</a></div></nav>
<div class="cabeza-der"><a class="solo-compu" href="${u("productos/")}#buscar">Buscar</a><a class="ver-pedido" href="${u("pedido/")}">Mi pedido <span class="cuenta" hidden></span></a><button type="button" class="abrir-menu" aria-expanded="false" aria-controls="menu">Menú</button></div>
</div></header>`;
};

export const pie = ({ u, wa, N, CATS, RUBROS }) => `<footer class="pie"><div class="ancho pie-grilla">
<div><img class="logo-pie" src="/assets/logo-cb.png" width="653" height="362" alt="CustomBrand"><p class="lema">Hecho para ir juntos.</p><p>Indumentaria y merchandising personalizado por mayor. Buenos Aires, con envíos a todo el país.</p></div>
<nav aria-label="Productos"><h2>Productos</h2>${CATS.filter((c) => c.disponibles).map((c) => `<a href="${u(c.slug + "/")}">${c.nav}</a>`).join("")}<a href="${u("productos/")}">Todos, con ideas</a></nav>
<nav aria-label="Para quién"><h2>Para quién</h2>${RUBROS.map((r) => `<a href="${u(r.slug + "/")}">${r.nav}</a>`).join("")}<a href="${u("merchandising-para-eventos/")}">Eventos</a><a href="${u("colecciones/")}">Colecciones</a></nav>
<nav aria-label="Ayuda"><h2>Ayuda</h2><a href="${u("como-comprar/")}">Cómo comprar</a><a href="${u("tecnicas-de-estampado/")}">Técnicas de estampado</a><a href="${u("probador/")}">Probar mi logo</a><a href="${u("preguntas-frecuentes/")}">Preguntas frecuentes</a><a href="${u("nosotros/")}">Nosotros</a><a href="${u("contacto/")}">Contacto</a></nav>
<div><h2>Contacto</h2><a href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">WhatsApp ${N.whatsappVisible}</a><a href="mailto:${N.email}">${N.email}</a><a href="https://www.instagram.com/${N.instagram}/">@${N.instagram}</a><p>Lunes a jueves de 10 a 18<br>Viernes de 10 a 14</p></div>
</div><p class="ancho aviso-fotos">Las imágenes de este sitio son conceptuales, generadas con inteligencia artificial. Las personas no son reales y el producto final puede variar.</p></footer>`;

// La Fila: el mismo elenco (personas generadas, no reales) en toda la portada.
const FILA = [["m-tomi", "Campera puffer negra con capucha"], ["m-cata", "Buzo canguro amarillo"], ["m-nico", "Campera bomber y gorra negras"], ["m-luz", "Remera blanca amplia"]];

export function inicio({ u, N, CATS, RUBROS, TECNICAS, porId, tarjeta, img, ruta, wa, esc }) {
  const cats = CATS.filter((c) => c.disponibles);
  const tres = ["la-lista", "tercer-tiempo", "viento-sur"].map((s) => COLECCIONES.find((c) => c.slug === s));
  const taller = [["det-union", "Unión de dos colores"], ["det-cierre", "Cierre y cuello"], ["det-capucha", "Capucha y costuras"], ["det-sherpa", "Interior de sherpa"]];
  return `<section class="tapa">
<p class="lema">Hecho para <span>ir juntos.</span></p>
<div class="fila-gente">${FILA.map(([f, t]) => `<img src="/assets/campana/${f}.jpg" width="1024" height="1280" alt="Imagen conceptual: ${t.toLowerCase()}" fetchpriority="high">`).join("")}</div>
<div class="tapa-pie"><h1>Ropa y merchandising personalizado para equipos, empresas y eventos</h1>
<div><p class="acciones"><a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="enlace" href="${u("colecciones/la-lista/")}">Ver La Lista</a></p>
<p class="nota">El mínimo habitual es de ${N.minimo} unidades por modelo. Trabajamos solo por mayor.</p></div></div>
</section>

<section class="cats ancho" aria-labelledby="t-cats"><h2 id="t-cats">Qué hacemos</h2>
<div class="cats-grilla"><ul>${cats.map((c) => `<li><a href="${u(c.slug + "/")}" data-foto="${ruta(c.foto)}">${c.nav}</a></li>`).join("")}<li><a class="ideas" href="${u("productos/")}?estado=concepto" data-foto="${ruta("p-k-bitono")}">Ideas y conceptos</a></li></ul>
<div class="cats-foto" aria-hidden="true">${img(cats[0].foto, "", { chica: "40vw" })}</div></div></section>

<section class="mundo" aria-labelledby="t-mundo"><img src="/assets/campana/mesa-merch.jpg" width="1536" height="864" alt="Imagen conceptual: buzo, remera, gorras, mochila, bufanda, medias, taza, botella, cuaderno y bolsa sobre fondo amarillo" loading="lazy">
<div class="ancho mundo-texto"><h2 id="t-mundo">Mucho más que ropa</h2><p>Bolsos, gorras, medias, botellas, cuadernos y kits. Muchas son ideas: te confirmamos qué se puede hacer.</p><a class="boton" href="${u("productos/")}?estado=concepto">Ver las ideas</a></div></section>

<section class="colec ancho" aria-labelledby="t-colec"><h2 id="t-colec">Colecciones</h2>
${tres.map((c) => `<article class="colec-item l-${c.layout}"><a href="${u(`colecciones/${c.slug}/`)}">${arte(c)}<span class="colec-texto"><h3>${c.nombre}</h3><span class="bajada">${esc(c.bajada)}</span><span class="para">${c.para}</span></span></a></article>`).join("")}
<p><a class="enlace" href="${u("colecciones/")}">Ver las ${COLECCIONES.length} colecciones</a></p></section>

<section class="elegidos ancho" aria-labelledby="t-eleg"><h2 id="t-eleg">Productos elegidos</h2><ul class="grilla cuatro">${["canguro", "bitono", "bomber", "piluso"].map((id) => tarjeta(porId(id))).join("")}</ul></section>

<section class="taller" aria-labelledby="t-taller"><div class="ancho taller-grilla">
<div class="taller-fotos"><figure class="grande">${img("detalle-bordado", "Imagen conceptual: bordado amarillo sobre tela negra")}<figcaption>Bordado</figcaption></figure>${taller.map(([n, t]) => `<figure>${img(n, `Imagen conceptual: ${t.toLowerCase()}`)}<figcaption>${t}</figcaption></figure>`).join("")}</div>
<div class="taller-texto"><h2 id="t-taller">Se nota de cerca</h2><p>Antes de producir definimos con vos cómo se aplica el logo.</p><ul>${TECNICAS.map(([t, , p]) => `<li><b>${t}</b><span>${p}</span></li>`).join("")}</ul><a class="enlace" href="${u("tecnicas-de-estampado/")}">Comparar las técnicas</a></div></div></section>

<section class="quienes ancho" aria-labelledby="t-quien"><h2 id="t-quien">Para quién</h2>
<ul><li><a href="${u(RUBROS[2].slug + "/")}">${img("col-primer-dia", "")}<h3>${RUBROS[2].nav}</h3><p>Uniformes, eventos y regalos</p></a></li><li><a href="${u(RUBROS[0].slug + "/")}">${img("m-mei", "")}<h3>${RUBROS[0].nav}</h3><p>Los colores de la camiseta, en todos los talles</p></a></li><li><a href="${u(RUBROS[1].slug + "/")}"><span class="evento escudo" aria-hidden="true">Egresados<br>Último<br>año</span><h3>${RUBROS[1].nav}</h3><p>Buzos y camperas con el escudo</p></a></li><li><a href="${u("merchandising-para-eventos/")}"><span class="evento" aria-hidden="true">Sonido<br>Luces<br>Prensa</span><h3>Eventos</h3><p>Ideas para festivales y congresos</p></a></li></ul></section>

<section class="pano"><div class="ancho"><h2>Contanos qué tienen en mente</h2><p>Armá la lista con lo que ya sabés, o contanos la idea y la pensamos juntos.</p><p class="acciones"><a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="enlace" href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">Escribir por WhatsApp</a></p></div></section>`;
}
