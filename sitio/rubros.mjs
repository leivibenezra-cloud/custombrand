// Una página distinta para cada grupo. El texto está en contenido.mjs (RUBROS); acá, el orden y las fotos.
import { laLista } from "./diseno.mjs";

const COLORES = ["Rojo", "Azul", "Azul marino", "Negro", "Gris", "Blanco", "Celeste", "Amarillo", "Bordó"];
// Para empresas: [título, texto, foto, descripción, foco, prendas]
const PUESTOS = [
  ["Atención al público", "Prolijo y cómodo para estar todo el día frente a la gente. El logo va chico, en el pecho.", "m-nico", "Un hombre con campera bomber negra con un logo de ejemplo bordado en el pecho", "50% 30%", ["bomber", "redondo", "cire"]],
  ["Trabajo afuera", "Rompevientos para media estación y camperón para el invierno.", "camioneta", "Dos personas con remeras mostaza iguales, con un logo de ejemplo, junto a una camioneta", "38% 50%", ["anorak", "rompeviento", "camperon"]],
  ["Eventos y regalos", "Remeras para el día del evento, y gorras y gorros que se siguen usando después.", "m-luz", "Una mujer con remera blanca con un diseño de ejemplo estampado", "50% 45%", ["remera", "gorra", "beanie"]],
];

export function rubro(r, ctx) {
  const { u, wa, esc, img, ruta, grilla, porId, preguntas, cierre, CATS, PREGUNTAS, fondo } = ctx;
  const consultar = `<a class="enlace" href="${wa(`Hola CustomBrand, busco indumentaria para: ${r.nav.toLowerCase()}.`)}">Consultar por WhatsApp</a>`;
  const botones = `<p class="acciones"><a class="boton" href="#prendas">Ver prendas</a>${consultar}</p>`;
  const puntos = `<section class="guia"><div class="ancho guia-grilla">${r.puntos.map(([h, t]) => `<div><h2>${esc(h)}</h2><p>${esc(t)}</p></div>`).join("")}</div></section>`;
  const cats = [...new Set(r.prendas.map((x) => porId(x).cat))];
  const verTodo = `<p class="chips-enlaces">Ver toda la categoría: ${cats.map((i) => `<a class="chip" href="${u(CATS[i].slug + "/")}">${CATS[i].nav}</a>`).join("")}</p>`;
  const prendas = (lista, titulo, id = "") => `<section class="ancho bloque"${id && ` id="${id}"`}><h2>${titulo}</h2>${grilla(lista.map(porId))}`;
  const dudas = `<section class="ancho bloque"><h2>Preguntas antes de pedir</h2>${preguntas(r.faq || PREGUNTAS.slice(0, 5))}</section>${cierre}`;
  const marca = (foto, alt, titulo, texto, enlace) => `<section class="ancho bloque marca-cerca"><figure>${img(foto, alt)}<figcaption>Diseño de ejemplo</figcaption></figure><div><h2>${titulo}</h2>${texto.map((t) => `<p>${t}</p>`).join("")}<p class="acciones">${enlace}</p></div></section>`;

  if (r.slug === "indumentaria-para-empresas") return `<div class="ancho rubro-tapa"><div><h1>${r.h1}</h1><p>${esc(r.intro)}</p>${botones}</div><div class="kit">${img("cafe", "Dos personas con remeras y delantales iguales atienden una cafetería", { prioridad: true })}</div></div>
<div id="prendas">${PUESTOS.map(([t, x, f, a, foco, l], i) => `<section class="ancho bloque puesto${i % 2 ? " al-reves" : ""}"><figure><img src="${ruta(f)}" ${f.startsWith("m-") ? 'width="1024" height="1280"' : 'width="1536" height="864"'} alt="${a}" loading="lazy" decoding="async" style="object-position:${foco}"></figure><div><h2>${t}</h2><p>${x}</p>${grilla(l.map(porId), "h3", "n-3 de-tres")}</div></section>`).join("")}</div>
<div class="ancho bloque">${verTodo}</div>${puntos}${dudas}`;

  if (r.slug === "camperas-para-clubes") return `<header class="tapa-foto"><img src="${ruta("niebla")}" width="1536" height="864" alt="Tres jugadores de fútbol en una cancha con niebla" fetchpriority="high"><div class="ancho"><h1>${r.h1}</h1><p>${esc(r.intro)}</p><p class="acciones"><a class="boton" href="#prendas">Ver prendas</a>${consultar}</p></div></header>
<section class="ancho bloque colores-club"><h2>Empezá por los colores de tu club</h2><ul>${COLORES.map((c) => `<li><a href="${u("productos/")}?color=${encodeURIComponent(c)}"><i style="background:${fondo(c)}"></i>${c}</a></li>`).join("")}</ul></section>
${marca("ej-bitono", "Un escudo de ejemplo bordado en blanco y amarillo sobre una campera roja", "El escudo, bordado", ["Va en el pecho, en la espalda o en los dos lados. Mandanos el escudo como lo tengas: lo adaptamos a la prenda.", esc(r.puntos[0][1])], `<a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="enlace" href="${u("tecnicas-de-estampado/")}">Ver las técnicas</a>`)}
${prendas(r.prendas, "Camperas y accesorios para clubes", "prendas")}${verTodo}</section>
<section class="ancho bloque aviso-linea"><p>¿Buscás camisetas, shorts o conjuntos? Son productos a confirmar.</p><a class="enlace" href="${u("ropa-deportiva-personalizada/")}">Ver indumentaria deportiva</a></section>${dudas}`;

  if (r.slug === "ropa-para-colegios") {
    const chicos = r.prendas.filter((x) => x.startsWith("k-")), grandes = r.prendas.filter((x) => !x.startsWith("k-"));
    return `<div class="tapa-prendas"><div class="ancho"><div><h1>${r.h1}</h1><p>${esc(r.intro)}</p>${botones}</div><ul>${["k-lisa", "redondo", "k-abrigo"].map((x) => `<li>${img(`p-${x}`, `${porId(x).nombre} con un diseño de ejemplo`, { prioridad: true, chica: "(max-width: 900px) 33vw, 20vw" })}</li>`).join("")}</ul></div></div>
${prendas(chicos, "Para los más chicos, talles 6 a 14", "prendas")}</section>
${prendas(grandes, "Para secundaria, docentes y personal, S a XXL")}${verTodo}</section>
${puntos}${dudas}`;
  }

  // Egresados: la foto de la portada con el nombre del curso en las espaldas
  return `<div class="tapa-curso">${laLista()}<div class="ancho"><div><h1>${r.h1}</h1><p>${esc(r.intro)}</p>${botones}</div><label class="equipo-tapa"><span>Escribí el nombre de tu curso y miralo en las espaldas</span><input id="equipo-tapa" maxlength="14" placeholder="Sexto A" autocomplete="off" spellcheck="false"></label></div></div>
<section class="ancho bloque"><h2>De la idea al buzo</h2><ol class="tiempos">${[["Diseño", "Mandan una idea, un dibujo o una frase. Si no tienen nada, los ayudamos a crearlo desde cero."], ["Talles", "Les enviamos la tabla de medidas y cada uno elige el suyo."], ["Producción", "Hasta 20 días hábiles. Si tienen una fecha, avisen al consultar."], ["Entrega", "Enviamos a todo el país, o retiran en Buenos Aires con cita previa."]].map(([t, x]) => `<li><h3>${t}</h3><p>${x}</p></li>`).join("")}</ol></section>
${marca("ej-canguro", "Estampa de ejemplo que dice Promo 27, en blanco y amarillo sobre un buzo azul marino", "Su diseño, no una plantilla", ["Frase, dibujo, apodos o el número de la promo. Lo preparamos para la prenda y los colores que elijan.", "En los buzos va estampado y en las camperas, bordado."], `<a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="enlace" href="${u("probador/")}">Probar un diseño</a>`)}
${prendas(r.prendas, "Prendas para egresados", "prendas")}${verTodo}</section>${dudas}`;
}
