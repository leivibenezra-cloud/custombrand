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

export const pie = ({ u, wa, N, CATS, RUBROS }) => `<footer class="pie"><p class="ancho firma" aria-hidden="true">Hecho para ir juntos.</p><div class="ancho pie-grilla">
<div><img class="logo-pie" src="/assets/logo-cb.png" width="653" height="362" alt="CustomBrand"><p>Indumentaria y merchandising personalizado por mayor. Buenos Aires, con envíos a todo el país.</p></div>
<nav aria-label="Productos"><h2>Productos</h2>${CATS.filter((c) => c.disponibles).map((c) => `<a href="${u(c.slug + "/")}">${c.nav}</a>`).join("")}<a href="${u("productos/")}">Todos, con ideas</a></nav>
<nav aria-label="Para quién"><h2>Para quién</h2>${RUBROS.map((r) => `<a href="${u(r.slug + "/")}">${r.nav}</a>`).join("")}<a href="${u("merchandising-para-eventos/")}">Eventos</a><a href="${u("colecciones/")}">Colecciones</a></nav>
<nav aria-label="Ayuda"><h2>Ayuda</h2><a href="${u("como-comprar/")}">Cómo comprar</a><a href="${u("tecnicas-de-estampado/")}">Técnicas de estampado</a><a href="${u("probador/")}">Probar mi logo</a><a href="${u("preguntas-frecuentes/")}">Preguntas frecuentes</a><a href="${u("nosotros/")}">Nosotros</a><a href="${u("contacto/")}">Contacto</a></nav>
<div><h2>Contacto</h2><a href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">WhatsApp ${N.whatsappVisible}</a><a href="mailto:${N.email}">${N.email}</a><a href="https://www.instagram.com/${N.instagram}/">@${N.instagram}</a><p>Lunes a jueves de 10 a 18<br>Viernes de 10 a 14</p></div>
</div><p class="ancho aviso-fotos">Las imágenes de este sitio son conceptuales, generadas con inteligencia artificial. Las personas no son reales y el producto final puede variar.</p></footer>`;

// Portada editorial. Las imágenes de campaña son conceptos, no trabajos de clientes.
export function inicio({ u, N, CATS, RUBROS, TECNICAS, porId, tarjeta, img, wa, esc }) {
  const cats = CATS.filter((c) => c.disponibles);
  const covers = ["p-bomber", "p-canguro", "p-remera", "p-gorra", "p-k-corte"];
  const editorial = [
    ["tercer-tiempo", "Tercer Tiempo", "Clubes y equipos"],
    ["primer-dia", "Primer Día", "Empresas y equipos de trabajo"]
  ];
  return `<div class="portada-editorial">
<section class="camp-portada" aria-labelledby="lema-portada">
  <div class="camp-imagen">
    <picture><source media="(max-width: 600px)" srcset="/assets/campana/m-cata.jpg">
    <img src="/assets/campana/col-la-lista.jpg" width="1536" height="864" alt="Imagen conceptual de campaña de indumentaria personalizada" fetchpriority="high"></picture>
    <p class="camp-lema" id="lema-portada">Hecho para ir juntos.</p>
    <span class="camp-sello">Imagen conceptual</span>
  </div>
  <div class="camp-pie">
    <div><h1>Ropa y merchandising personalizado</h1><p>Para equipos, empresas y eventos. Trabajamos por mayor.</p></div>
    <div class="camp-acciones"><a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="enlace" href="${u("productos/")}">Explorar productos</a></div>
  </div>
</section>
<section class="explorar ancho" aria-labelledby="titulo-explorar">
  <div class="seccion-cabeza"><h2 id="titulo-explorar">Explorá por categoría</h2><a class="enlace" href="${u("productos/")}">Ver catálogo completo</a></div>
  <ul class="explorar-lista">${cats.map((c, i) => `<li><a href="${u(c.slug + "/")}"><span class="explorar-foto">${img(covers[i], "")}</span><span class="explorar-nombre">${esc(c.nav)} <span aria-hidden="true">↗</span></span></a></li>`).join("")}</ul>
  <p class="nota">Imágenes conceptuales. Los colores se eligen al consultar.</p>
</section>
<section class="ed-colecciones" aria-labelledby="titulo-colecciones">
  <div class="ancho seccion-cabeza"><h2 id="titulo-colecciones">Colecciones</h2><a class="enlace" href="${u("colecciones/")}">Ver todas</a></div>
  <div class="ed-pares">${editorial.map(([slug, nombre, para]) => `<article><a href="${u("colecciones/" + slug + "/")}"><div class="ed-foto">${img("col-" + slug, "Imagen conceptual de " + nombre)}</div><div class="ed-titulo"><h3>${nombre}</h3><p>${para}</p></div></a></article>`).join("")}</div>
</section>
<section class="seleccion ancho" aria-labelledby="titulo-seleccion">
  <div class="seccion-cabeza"><h2 id="titulo-seleccion">Selección de prendas</h2><a class="enlace" href="${u("productos/")}">Ver productos</a></div>
  <ul class="grilla cuatro">${["canguro", "bitono", "bomber", "piluso"].map((id) => tarjeta(porId(id))).join("")}</ul>
  <p class="nota">Imágenes conceptuales de referencia.</p>
</section>
<section class="taller ed-taller" aria-labelledby="titulo-taller">
  <div class="ed-taller-foto">${img("detalle-bordado", "Imagen conceptual: detalle de bordado sobre tela negra")}<span>Imagen conceptual</span></div>
  <div class="ed-taller-texto"><h2 id="titulo-taller">El Taller</h2><p>Del archivo a la prenda. Conocé las técnicas y elegí cómo aplicar tu diseño.</p>
  <ul>${TECNICAS.map(([t]) => `<li>${esc(t)}</li>`).join("")}</ul>
  <a class="boton claro" href="${u("tecnicas-de-estampado/")}">Ver técnicas</a></div>
</section>
<section class="ed-publicos ancho" aria-labelledby="titulo-publicos">
  <h2 id="titulo-publicos">Para quién</h2>
  <div>${RUBROS.map((r) => `<a href="${u(r.slug + "/")}">${esc(r.nav)} <span aria-hidden="true">↗</span></a>`).join("")}<a href="${u("merchandising-para-eventos/")}">Eventos <span aria-hidden="true">↗</span></a></div>
</section>
<section class="pano"><div class="ancho"><h2>Contanos qué necesitás</h2><p>Armá tu lista o escribinos para pedir presupuesto.</p><p class="acciones"><a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="enlace" href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">Escribir por WhatsApp</a></p></div></section>
</div>`;
}
