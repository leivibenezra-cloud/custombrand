// Arma el sitio completo en HTML estático (así Google lee todo sin ejecutar nada).
//   node armar.mjs             -> la muestra, en dist/ (oculta para Google)
//   node armar.mjs --publicar  -> el sitio final, en publicar/
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NEGOCIO as N, TALLES, CATEGORIAS, PRENDAS, RUBROS, TECNICAS, PASOS, PREGUNTAS, hex } from "./contenido.mjs";
import { encabezado, FOTOS, inicio, pie } from "./diseno.mjs";
import { rubro } from "./rubros.mjs";
import { COLECCIONES, arte } from "./colecciones.mjs";
import { EXTRA, FICHA_DISPONIBLES } from "./catalogo.mjs";

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const PUBLICAR = process.argv.includes("--publicar");
// Google Analytics 4 (propiedad "custombrand"). Solo en el sitio publicado, no en la muestra.
const ANALYTICS = "G-N166PHVF59";
if (PUBLICAR && N.dominio.includes("example.com")) throw new Error("Falta el dominio real en contenido.mjs (NEGOCIO.dominio).");
const SALIDA = path.join(RAIZ, PUBLICAR ? "publicar" : "dist");

/* ---------- Ayudas ---------- */
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const wa = (texto) => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(texto)}`;
const esChico = (p) => p.talle === "chico";
const nombreLargo = (p) => (esChico(p) && !/chicos/.test(p.nombre) ? `${p.nombre} para chicos` : p.nombre);
const coloresDe = (p) => p.fotos.filter((x) => x.color).filter((x, i, a) => a.findIndex((y) => y.color === x.color) === i);

// "Rojo, blanco y gris" -> ["Rojo","Blanco","Gris"]
export const partes = (c) => c.split(/, | y /).map((t) => ({ marino: "Azul marino", celeste: "Celeste", amarillo: "Amarillo" }[t.toLowerCase()] || t[0].toUpperCase() + t.slice(1)));
const tono = (t) => ({ Celeste: "#6db9e8", Amarillo: "#e8b51f" }[t] || hex(t));
const fondo = (c) => {
  const p = partes(c).map(tono);
  return p.length === 1 ? p[0] : `linear-gradient(135deg, ${p.map((h, i) => `${h} ${(i * 100) / p.length}% ${((i + 1) * 100) / p.length}%`).join(", ")})`;
};
// Imágenes: todas en assets/campana, conceptuales. Una por producto; los colores se siguen eligiendo aparte.
const ruta = (n, suf = "") => `/assets/campana/${n}${suf}.jpg`;
// Segunda foto, después de los productos: [foto, descripción]
const FOTO_CAT = {
  "ropa-deportiva-personalizada": ["voley", "Tres jugadoras de vóley con camisetas violeta y turquesa, una en pleno salto"],
};
// Cada foto .jpg tiene versiones .webp (herramientas/webp.py). Las páginas usan esas; el .jpg queda para compartir en redes.
const hayWebp = (n) => fs.existsSync(path.join(RAIZ, `public/assets/campana/${n}.webp`));
const livianas = (html) => html.replace(/<img ([^>]*?)src="\/assets\/campana\/([\w-]+)\.jpg"([^>]*)>/g, (_, antes, n, resto) => {
  if (!hayWebp(n)) throw new Error(`Falta la versión liviana de ${n}: python3 herramientas/webp.py ${n}`);
  const attrs = (antes + resto).replace(/ srcset="[^"]*"/, "").trim(), ancho = medida(n)[0], src = `/assets/campana/${n}`;
  const set = hayWebp(`${n}-640`) ? `${src}-640.webp 640w, ${src}-1024.webp 1024w, ${src}.webp ${ancho}w` : `${src}-s.webp 480w, ${src}.webp ${ancho}w`;
  const medidas = /sizes="/.test(attrs) ? "" : ` sizes="${/loading="lazy"/.test(attrs) ? "auto, " : ""}${n.startsWith("ej-") || n.startsWith("det-") || n.startsWith("liso-") ? "(max-width: 900px) 33vw, 20vw" : "100vw"}"`;
  return `<img src="${src}.webp" srcset="${set}"${medidas} ${attrs}>`;
});
const MEDIDAS = { basquet: [1100, 1008], "col-primer-dia": [1200, 939], "taller-bordado": [1536, 1024], "taller-estampa": [1536, 1024], accesorios: [1536, 1024] };
const medida = (n) => MEDIDAS[n] || (n.startsWith("p-") ? [900, 1125] : n.startsWith("m-") ? [1024, 1280] : n.startsWith("det-") ? [700, 700] : n.startsWith("ej-") ? [900, 900] : n.startsWith("tec-") ? [1200, 900] : n.startsWith("liso-") ? [900, 1125] : [1536, 864]);
const portada = (p) => `p-${p.id}`;
const PORTADA = { bomber: 21, puffer: 29, cire: 39, camperon: 46, "camperon-largo": 76, rompeviento: 53, bitono: 61, tricolor: 69, anorak: 85, canguro: 157, redondo: 0, largo: 152, remera: 164, piluso: 172, gorra: 169, beanie: 171, "k-corte": 121, "k-lisa": 135, "k-bomber": 128, "k-abrigo": 93, "k-bitono": 102, "k-sherpa": 109 };
const slugColor = (c) => (c === "Azul marino" ? "marino" : c.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]+/g, "-"));
const hayFoto = (n) => (fs.existsSync(new URL(`./public${ruta(n)}`, import.meta.url)) ? n : null);
for (const p of PRENDAS) {
  // El color de la foto va primero, así el color elegido por defecto coincide con la imagen
  const de = p.fotos.find((x) => x.n === PORTADA[p.id]) || p.fotos[0];
  // Cada color usa su propia imagen (p-<prenda>--<color>.jpg, ver herramientas/colorear.py).
  // Si no existe queda en null y el sitio avisa que la imagen es de otro color.
  const base = de.color || p.fotos.find((x) => x.color)?.color;
  p.fotos = [de, ...p.fotos.filter((x) => x !== de)].map((x) => ({ ...x, n: !x.color || x.color === base ? portada(p) : hayFoto(`${portada(p)}--${slugColor(x.color)}`) }));
}
// Las ideas muestran foto solo si existe p-<id>.jpg
// Estas son recortes de escenas (herramientas/recortar.sh): alcanzan para la tarjeta, no para verlas muy grandes
const RECORTES = ["ES01", "ES03", "ES05", "ES07", "ES08", "ES14", "ES15", "ES16", "HI01"];
const fotoIdea = (p) => hayFoto(`p-${p.id.toLowerCase()}`);
const enColor = (p) => (coloresDe(p)[0] ? ` en ${coloresDe(p)[0].color.toLowerCase()}` : "");
const alt = (p) => `${nombreLargo(p)}${enColor(p)}`;
// Otras vistas que existen de verdad: [imagen, qué se ve]
// El texto de estos modelos no coincide con su foto: no se muestra en la tarjeta hasta confirmarlo
const TEXTO_DUDOSO = ["rompeviento", "k-corte", "k-bomber", "k-bitono"];
const PUESTAS = { bomber: ["m-nico", "Puesta, en negro"], remera: ["m-luz", "Puesta"], gorra: ["m-nico", "Puesta, en negro"], canguro: ["det-capucha", "Capucha"], bitono: ["det-union", "Unión de colores"], "k-sherpa": ["det-sherpa", "Interior de sherpa"] };
// La foto principal lleva un diseño de ejemplo (herramientas/estampar.py); liso-* es la misma prenda sin nada
const vistasDe = (p, tecnicas) => [[`ej-${p.id}`, tecnicas.includes("Bordado") ? "El bordado, de cerca" : "La estampa, de cerca"], PUESTAS[p.id], [`liso-${p.id}`, "Sin diseño"]].filter((x) => x && hayFoto(x[0]));
// Dónde va el nombre del equipo sobre la imagen: centro x, centro y y ancho, en %
const ESTAMPA = { cire: [59, 36, 12], camperon: [58, 35, 12], anorak: [60, 47, 14], canguro: [50, 46, 27], redondo: [51, 46, 27], kids: [59, 46, 12] };

/* ---------- Catálogo completo: disponibles + por confirmar + conceptos ---------- */
const NUEVAS = [
  ["ropa-deportiva-personalizada", "Deporte", "Indumentaria deportiva personalizada", "Camisetas, conjuntos y pecheras para equipos."],
  ["ropa-de-trabajo-personalizada", "Trabajo", "Ropa de trabajo personalizada", "Delantales, chalecos y pantalones para el turno."],
  ["medias-personalizadas", "Medias", "Medias personalizadas", "Medias con diseño propio para la calle y la cancha."],
  ["mochilas-y-bolsos-personalizados", "Bolsos", "Mochilas y bolsos personalizados", "Mochilas y bolsas de tela."],
  ["banderas-bufandas-y-pins", "Bufandas", "Bufandas personalizadas", "Para la cancha y para el invierno, con los colores del grupo."],
  ["merchandising-para-empresas", "Escritorio y mesa", "Merchandising para empresas", "Botellas, tazas, cuadernos y objetos para el día a día."],
  ["kits-de-bienvenida", "Kits", "Kits de bienvenida y regalos", "Varias piezas pensadas para entregar juntas."],
  ["merchandising-para-eventos", "Eventos", "Merchandising para eventos", "Para festivales, congresos y fiestas de fin de año."],
];
const CATS = [...CATEGORIAS.map((c, i) => ({ ...c, foto: ["p-bomber", "p-canguro", "p-remera", "p-gorra", "p-k-corte"][i] || "mesa-merch" })), ...NUEVAS.map(([slug, nav, h1, intro]) => ({ slug, nav, h1, intro, guia: [], titulo: `${h1} | CustomBrand`, desc: slug === "merchandising-para-eventos" ? `${intro} Prendas con el logo de tu evento.` : `${intro} Ideas para consultar con CustomBrand: te confirmamos qué se puede hacer y en qué cantidad.` }))];
// Solo se publica lo que tiene una foto completa. El resto espera en catalogo.mjs y en docs/productos-sin-foto.md:
// al agregar p-<id>.jpg (y sacarlo de FOTO_CORTADA, si está) el producto vuelve solo a su categoría, al menú y a las colecciones.
const FOTO_CORTADA = ["TR01", "ES15", "KI08"];
const todasLasIdeas = EXTRA.map((p) => ({ ...p, cat: CATS.findIndex((c) => c.slug === p.cat) }));
const extras = todasLasIdeas.filter((p) => fotoIdea(p) && !FOTO_CORTADA.includes(p.id)), sinFoto = todasLasIdeas.filter((p) => !extras.includes(p));
// Categorías sin productos propios que muestran prendas disponibles
const PRESTADAS = { "merchandising-para-eventos": ["remera", "largo", "puffer", "piluso"] };
CATS.forEach((c, i) => {
  c.disponibles = PRENDAS.filter((p) => p.cat === i).length;
  c.publicada = Boolean(c.disponibles || PRESTADAS[c.slug] || extras.some((p) => p.cat === i));
});
// Cada colección muestra solo lo publicado
const PENDIENTES = sinFoto.map((p) => p.id);
COLECCIONES.forEach((c) => (c.ids = c.ids.filter((x) => !PENDIENTES.includes(x))));
const ESTADOS = { "a-confirmar": { rotulo: "A confirmar", accion: "Consultar si se puede" }, concepto: { rotulo: "Concepto", accion: "Quiero algo así" } };
const MENSAJE = "Lo consultamos y te confirmamos si se puede hacer, en qué cantidad y con qué técnica.";
const ZONAS = { P: "Pecho", E: "Espalda", M: "Manga", K: "Capucha", F: "Frente", L: "Lateral", V: "Visera o vuelta", D: "Dorso", T: "Toda la superficie", Et: "Etiqueta", B: "Borde", I: "Interior", Tp: "Tapa" };
const TEC = { BOR: "Bordado", SER: "Serigrafía", DTF: "DTF", SUB: "Sublimación", PAR: "Parche" };
const fichaDe = (p) => FICHA_DISPONIBLES[["CA01", "CA02", "CA03", "CA04", "CA05", "CA06", "CA07", "CA08", "CA09", "BU01", "BU02", "BU03", "RE01", "GO01", "GO02", "GO03", "CH01", "CH02", "CH03", "CH04", "CH05", "CH06"][PRENDAS.indexOf(p)]];
const ID_BP = Object.fromEntries([...PRENDAS.map((p, i) => [["CA01", "CA02", "CA03", "CA04", "CA05", "CA06", "CA07", "CA08", "CA09", "BU01", "BU02", "BU03", "RE01", "GO01", "GO02", "GO03", "CH01", "CH02", "CH03", "CH04", "CH05", "CH06"][i], p]), ...extras.map((p) => [p.id, p])]);

const version = (f) => createHash("sha256").update(fs.readFileSync(path.join(SALIDA, "assets", f))).digest("hex").slice(0, 8);
/* ---------- Un sitio por diseño ---------- */
function armarSitio() {
  const base = "/";
  const u = (ruta = "") => base + ruta;
  const urls = [], rutas = [], compartidas = new Set();

  const img = (n, a, { chica, prioridad, clase = "" } = {}) => {
    const [w, h] = medida(n);
    const set = n.startsWith("p-") ? ` srcset="${ruta(n, "-s")} 480w, ${ruta(n)} 900w" sizes="${chica || "(max-width: 700px) 50vw, 25vw"}"` : "";
    return `<img src="${ruta(n)}"${set} width="${w}" height="${h}" alt="${esc(a)}"${clase && ` class="${clase}"`} ${prioridad ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  };
  const urlPrenda = (p) => u(`${CATS[p.cat].slug}/${p.slug}/`);
  const muestras = (p) => (coloresDe(p).length ? `<span class="muestras">${coloresDe(p).slice(0, 7).map((x) => `<i style="background:${fondo(x.color)}"></i>`).join("")}<span>${coloresDe(p).length === 1 ? "1 color" : `${coloresDe(p).length} colores`}</span></span>` : "");
  // Una sola tarjeta para todo el sitio: imagen, estado, categoría, nombre y lo que se sepa (mínimo y colores)
  const tarjeta = (p, nivel = "h3") => {
    const c = CATS[p.cat], idea = Boolean(p.estado), foto = idea ? fotoIdea(p) : portada(p), nombre = idea ? p.nombre : nombreLargo(p);
    const fotos = idea ? {} : Object.fromEntries(coloresDe(p).flatMap((x) => partes(x.color).map((t, i) => [t, x.n, i])).sort((a, b) => b[2] - a[2]));
    const titulo = `<${nivel}>${esc(nombre)}</${nivel}>`;
    const datos = idea ? `<span class="ficha-corta"><span class="rotulo ${p.estado}">${ESTADOS[p.estado].rotulo}</span></span>` : "";
    return `<li class="tarjeta${idea ? ` idea ${p.estado}` : ""}${foto ? "" : " sin"}" data-cat="${c.slug}" data-estado="${p.estado || "disponible"}" data-txt="${esc(`${nombre} ${c.nav} ${idea ? p.texto : p.corto}`.toLowerCase())}" data-fotos="${esc(JSON.stringify(fotos))}"${idea || !coloresDe(p)[0] ? "" : ` data-base="${esc(coloresDe(p)[0].color.toLowerCase())}"`}>
<a href="${urlPrenda(p)}">${foto ? `<span class="foto">${img(foto, idea ? `${nombre}` : alt(p))}</span>${datos}${titulo}` : `<div class="foto sin-foto">${titulo}</div>${datos}`}</a>
<p>${idea ? esc(p.texto) : TEXTO_DUDOSO.includes(p.id) ? "" : esc(p.corto)}</p>${idea ? "" : muestras(p)}</li>`;
  };
  // La primera tarjeta se agranda solo si así no quedan huecos en la fila
  const huecos = (n, crece) => `n-${Math.min(n, 4)}${crece && n >= 5 && n % 4 === 1 ? " d4" : ""}${crece && n >= 3 && n % 3 === 0 ? " d3" : ""}${n % 2 ? " impar" : ""}`;
  // El catálogo separa lo que se puede pedir de lo que hay que consultar
  const GRUPOS_CATALOGO = [["disponible", "Modelos disponibles", `Se pueden pedir con tu logo, desde ${N.minimo} unidades por modelo.`], ["a-confirmar", "Ideas para consultar", `Todavía no están confirmadas. ${MENSAJE}`], ["concepto", "Conceptos en desarrollo", `Son ideas de diseño, no productos listos para pedir. ${MENSAJE}`]];
  const grilla = (lista, nivel, clase = huecos(lista.length, !lista[0].estado || fotoIdea(lista[0]))) => `<ul class="grilla ${clase}">${lista.map((p) => tarjeta(p, nivel)).join("")}</ul>`;
  const porId = (id) => { const p = PRENDAS.find((x) => x.id === id); if (!p) throw new Error("Prenda inexistente: " + id); return p; };

  const migas = (items) => `<nav class="migas" aria-label="Ubicación"><ol><li><a href="${u()}">Inicio</a></li>${items.map(([t, r]) => (r ? `<li><a href="${u(r)}">${esc(t)}</a></li>` : `<li aria-current="page">${esc(t)}</li>`)).join("")}</ol></nav>`;
  const preguntas = (lista) => `<div class="preguntas">${lista.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`;
  const cierre = `<section class="pano"><div class="ancho"><h2>Contanos qué necesitás</h2><p>Armá la lista con prendas, colores y talles, o escribinos y la armamos juntos.</p><p class="acciones"><a class="boton" href="${u("pedido/")}">Pedir presupuesto</a><a class="enlace" href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">Escribir por WhatsApp</a></p></div></section>`;

  const ctx = { extras, urlPrenda, portada, nombreLargo, u, img, ruta, wa, grilla, tarjeta, porId, preguntas, cierre, esc, fondo, N, CATS, PRENDAS, RUBROS, TECNICAS, PASOS, PREGUNTAS };

  function pagina(ruta, { titulo, desc, cuerpo, camino = [], clase = "", ld = [], foto, scripts = [], carpeta = {}, indexar = true, tipo = "WebPage", lista = [], tema = camino.length && !/^(contacto|pedido)/.test(ruta) ? camino.at(-1)[0] : "" }) {
    const canonica = `${N.dominio}/${ruta}`;
    const datos = [...ld];
    if (foto && !hayFoto(foto)) throw new Error("No existe la foto para compartir: " + foto);
    const fotoOg = foto || "col-la-lista";
    compartidas.add(fotoOg);
    if (ruta.endsWith("/")) rutas.push(ruta);
    if (indexar) urls.push([canonica, [...new Set([...cuerpo.matchAll(/src="\/assets\/campana\/([\w-]+)\.jpg"/g)].map((x) => x[1]))].slice(0, 30)]);
    // Solo lo que se ve en la página. Sin "Product": Google exige precio, opiniones o valoración, y no publicamos ninguno.
    if (indexar) datos.push({
      "@type": tipo, "@id": `${canonica}#pagina`, url: canonica, name: titulo.split(" | ")[0], description: desc, inLanguage: "es-AR",
      isPartOf: { "@id": `${N.dominio}/#sitio` }, ...(ruta ? {} : { about: { "@id": `${N.dominio}/#organizacion` } }),
      primaryImageOfPage: { "@type": "ImageObject", url: `${N.dominio}/assets/campana/${fotoOg}.jpg`, width: medida(fotoOg)[0], height: medida(fotoOg)[1] },
      ...(camino.length ? { breadcrumb: { "@id": `${canonica}#migas` } } : {}),
      ...(lista.length ? { mainEntity: { "@type": "ItemList", numberOfItems: lista.length, itemListElement: lista.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: nombreLargo(p), url: `${N.dominio}${urlPrenda(p)}` })) } } : {}),
    });
    if (camino.length) datos.push({
      "@type": "BreadcrumbList", "@id": `${canonica}#migas`,
      itemListElement: [["Inicio", ""], ...camino].map(([name, r], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${N.dominio}/${r ?? ruta}` })),
    });
    // El mensaje de WhatsApp dice qué página se estaba viendo: quien atiende sabe de qué hablar y de dónde vino la consulta
    const conOrigen = (h) => (tema ? h.replaceAll(wa("Hola CustomBrand, quiero hacer una consulta."), wa(`Hola CustomBrand, vi "${tema}" en la web y quiero hacer una consulta.`)) : h);
    const html = livianas(conOrigen(`<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
${PUBLICAR && indexar ? `<link rel="canonical" href="${canonica}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website"><meta property="og:locale" content="es_AR"><meta property="og:site_name" content="CustomBrand">
<meta property="og:title" content="${esc(titulo)}"><meta property="og:description" content="${esc(desc)}">${PUBLICAR ? `<meta property="og:url" content="${canonica}"><meta property="og:image" content="${N.dominio}/assets/campana/${fotoOg}.jpg"><meta property="og:image:width" content="${medida(fotoOg)[0]}"><meta property="og:image:height" content="${medida(fotoOg)[1]}"><meta property="og:image:alt" content="${esc(titulo.split(" | ")[0])}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(titulo)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${N.dominio}/assets/campana/${fotoOg}.jpg">` : ""}
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="192x192" href="/assets/icono-192.png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/marca.css?v=${version("marca.css")}">${(carpeta.css || []).map((s) => `<link rel="stylesheet" href="/${ruta}${s}">`).join("")}${PUBLICAR ? `
<script async src="https://www.googletagmanager.com/gtag/js?id=${ANALYTICS}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${ANALYTICS}");</script>` : ""}
${datos.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": datos }).replace(/</g, "\\u003c")}</script>` : ""}
</head>
<body class="${clase}" data-base="${base}">
<a class="saltar" href="#contenido">Ir al contenido</a>
${encabezado(ctx)}
<main id="contenido">${camino.length ? `<div class="ancho">${migas(camino)}</div>` : ""}
${cuerpo}</main>
${pie(ctx)}
<script src="/assets/prendas.js?v=${version("prendas.js")}" defer></script><script src="/assets/sitio.js?v=${version("sitio.js")}" defer></script>${scripts.map((s) => `<script src="/assets/${s}?v=${version(s)}" defer></script>`).join("")}${(carpeta.js || []).map((s) => `<script src="/${ruta}${s}" defer></script>`).join("")}${(carpeta.modulos || []).map((s) => `<script src="/${ruta}${s}" type="module"></script>`).join("")}
</body>
</html>`));
    const archivo = path.join(SALIDA, base, ruta, ruta.endsWith(".html") ? "" : "index.html");
    fs.mkdirSync(path.dirname(archivo), { recursive: true });
    fs.writeFileSync(archivo, html);
  }

  const org = {
    "@type": "Organization", "@id": `${N.dominio}/#organizacion`, name: "CustomBrand", url: `${N.dominio}/`, logo: { "@type": "ImageObject", url: `${N.dominio}/assets/logo-custombrand.png`, width: 800, height: 500 }, sameAs: [`https://www.instagram.com/${N.instagram}/`], email: N.email,
    description: "Indumentaria personalizada para empresas, clubes, colegios y egresados.", areaServed: "AR", address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
    contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: "+" + N.whatsapp, availableLanguage: "es" },
  };

  /* Inicio */
  pagina("", {
    titulo: "Indumentaria personalizada con tu logo | CustomBrand",
    desc: "Camperas, buzos, remeras y gorras personalizadas con tu logo para empresas, clubes, colegios y egresados. Desde 25 unidades, envíos a toda la Argentina.",
    clase: "inicio", cuerpo: inicio(ctx),
    ld: [org, { "@type": "WebSite", "@id": `${N.dominio}/#sitio`, name: "CustomBrand", alternateName: ["Custom Brand", "custombrand.com.ar"], url: `${N.dominio}/`, inLanguage: "es-AR", publisher: { "@id": org["@id"] } }],
  });

  /* Catálogo */
  const COLORES = ["Negro", "Azul marino", "Azul", "Rojo", "Gris", "Blanco", "Verde", "Topo", "Bordó", "Crudo", "Celeste", "Amarillo"];
  const radios = (nombre, pares, marcado) => pares.map(([v, t]) => `<label class="opcion"><input type="radio" name="${nombre}" value="${v}"${v === marcado ? " checked" : ""}><span>${t}</span></label>`).join("");
  const filtros = (completo, cats = CATS.filter((c, i) => c.disponibles || extras.some((p) => p.cat === i))) => `<details class="filtrar" open><summary>Filtros</summary><form class="filtros" role="search" hidden>
<label class="campo" id="buscar">Buscar<input type="search" name="q" autocomplete="off" placeholder="Rompeviento, mochila…"></label>
${completo ? `<fieldset><legend>Estado</legend>${radios("estado", [["disponible", "Disponibles"], ["a-confirmar", "Para consultar"], ...(extras.some((p) => p.estado === "concepto") ? [["concepto", "Conceptos"]] : []), ["", "Todos"]], "disponible")}</fieldset>
<fieldset><legend>Categoría</legend>${radios("tipo", [["", "Todas"], ...cats.map((c) => [c.slug, c.nav])], "")}</fieldset>` : ""}
<fieldset><legend>Color</legend><div class="colores">${COLORES.map((c) => `<label class="color" title="${c}"><input type="radio" name="color" value="${c}"><i style="background:${tono(c)}"></i><span class="oculto">${c}</span></label>`).join("")}</div></fieldset>
<div class="filtros-pie"><button type="button" class="boton ver-resultados">Ver productos</button><button type="reset" class="enlace">Quitar filtros</button></div></form></details>`;
  const todos = [...PRENDAS, ...extras];
  pagina("productos/", {
    titulo: "Ropa personalizada con logo: catálogo | CustomBrand", camino: [["Productos"]], tipo: "CollectionPage", lista: PRENDAS,
    desc: `Catálogo de ropa personalizada con tu logo: ${PRENDAS.length} modelos de camperas, buzos, remeras y gorras, desde ${N.minimo} unidades. Envíos a toda la Argentina.`,
    cuerpo: `<div class="ancho"><header class="titular"><h1>Indumentaria personalizada</h1><p>${PRENDAS.length} modelos disponibles, desde ${N.minimo} unidades cada uno. Elegí los que te interesan y pedí el presupuesto por WhatsApp.</p></header>
<div class="listado">${filtros(true)}<div><p class="conteo" aria-live="polite">${PRENDAS.length} modelos disponibles</p>${GRUPOS_CATALOGO.map(([e, t, x]) => [e, t, x, todos.filter((p) => (p.estado || "disponible") === e)]).filter((g) => g[3].length).map(([e, t, x, l]) => `<section class="grupo-estado" data-grupo="${e}"><h2>${t} <small>${l.length}</small></h2><p class="previa">${x}</p>${grilla(l, "h3", "")}</section>`).join("")}<p class="vacio" hidden>No encontramos nada con esos filtros. Sacá alguno o contanos qué buscás.</p><p class="ver-ideas" hidden>¿No está lo que buscás? <button type="button" class="enlace">Ver ${extras.length} ideas para consultar</button></p></div></div></div>${cierre}`,
  });

  /* Categorías */
  CATS.forEach((c, i) => {
    if (!c.publicada) return;
    const prestadas = (PRESTADAS[c.slug] || []).map(porId), reales = PRENDAS.filter((p) => p.cat === i), ideas = extras.filter((p) => p.cat === i);
    // Primero la foto de la portada, después los productos. "medio" es una foto más entre medio.
    const tapa = FOTOS[c.slug], medio = { 1: ["mate", "", "Dos amigas con buzos verdes iguales tomando mate en la playa"], 3: ["accesorios", "esquina"] }[i], campana = medio;
    const corte = reales.length > 4 ? 4 : reales.length;
    const col = campana && COLECCIONES.find((x) => x.slug === campana[1]);
    pagina(c.slug + "/", {
      titulo: c.titulo, desc: c.desc, foto: tapa ? tapa[0] : c.foto, camino: [[c.nav]], indexar: reales.length > 0, tipo: "CollectionPage", lista: reales,
      cuerpo: `${tapa ? `<header class="coleccion-tapa"><span class="afiche con-foto"><img src="${ruta(tapa[0])}" width="1536" height="864" alt="${esc(tapa[1])}" fetchpriority="high" style="object-position:${tapa[2]}"></span><div class="ancho"><h1>${c.h1}</h1><p class="bajada">${esc(c.intro)}</p></div></header><div class="ancho">` : `<div class="ancho"><header class="titular"><h1>${c.h1}</h1><p>${esc(c.intro)}</p></header>`}
${reales.length ? `${grilla(reales.slice(0, corte), "h2")}
${campana ? `<figure class="campana">${img(campana[0], campana[2] || `Colección ${col.nombre}`)}${col ? `<figcaption><a class="boton" href="${u(`colecciones/${col.slug}/`)}">Ver ${col.nombre}</a></figcaption>` : ""}</figure>` : ""}
${reales.length > corte ? grilla(reales.slice(corte), "h2") : ""}` : ""}
${prestadas.length ? `<section><h2 class="previa">Prendas disponibles para tu evento</h2>${grilla(prestadas)}</section>` : ""}
${ideas.length ? `<section class="ideas-bloque${reales.length ? "" : " solas"}"><h2>Ideas y conceptos</h2><p>Todavía no están confirmados. ${MENSAJE}</p>${grilla(ideas, "h3")}</section>` : ""}
${FOTO_CAT[c.slug] ? `<figure class="campana">${img(...FOTO_CAT[c.slug])}</figure>` : ""}</div>
${c.guia.length ? `<section class="guia"><div class="ancho guia-grilla">${c.guia.map(([h, t]) => `<div><h2>${esc(h)}</h2><p>${esc(t)}</p></div>`).join("")}<div><h2>Cómo se hace el pedido</h2><p>El mínimo habitual es de ${N.minimo} unidades por modelo y la producción lleva hasta 20 días hábiles. <a href="${u("como-comprar/")}">Ver el paso a paso</a> o comparar las <a href="${u("tecnicas-de-estampado/")}">técnicas de estampado</a>.</p></div></div><p class="ancho chips-enlaces">Para quién: ${RUBROS.map((r) => `<a class="chip" href="${u(r.slug + "/")}">${r.nav}</a>`).join("")}</p></section>` : ""}
${c.faq ? `<section class="ancho bloque"><h2>Preguntas sobre ${c.nav.toLowerCase()}</h2>${preguntas(c.faq)}</section>` : ""}${cierre}`,
    });
  });

  /* Fichas de ideas: reducidas y ocultas para Google */
  for (const p of extras) {
    const c = CATS[p.cat], e = ESTADOS[p.estado];
    const enColeccion = COLECCIONES.filter((x) => x.ids.includes(p.id));
    pagina(`${c.slug}/${p.slug}/`, {
      titulo: `${p.nombre} | CustomBrand`, indexar: false, foto: fotoIdea(p) || undefined, camino: [[c.nav, c.slug + "/"], [p.nombre]],
      desc: `${p.nombre}: ${p.texto} ${MENSAJE}`.slice(0, 165),
      cuerpo: `<div class="ancho ficha idea-ficha">${fotoIdea(p) ? `<div class="galeria${RECORTES.includes(p.id) ? " chica" : ""}"><figure class="principal">${img(fotoIdea(p), `${p.nombre}`, { chica: "(max-width: 900px) 100vw, 55vw", prioridad: true })}</figure><p class="leyenda">Colores y diseño a elección.</p></div>` : `<div class="principal sin-foto ${p.estado}"><p>${esc(c.nav)}</p><p class="minimo">Todavía no tenemos una imagen de esta idea.</p></div>`}
<div class="detalle"><p class="ficha-corta"><span class="rotulo ${p.estado}">${e.rotulo}</span><span>${esc(c.nav)}</span></p><h1>${esc(p.nombre)}</h1><p class="bajada">${esc(p.texto)}</p>
<p>${MENSAJE}</p><h2>Qué se podría personalizar</h2><ul class="datos">${p.zonas.map((z) => `<li>${ZONAS[z]}</li>`).join("")}</ul>
<p class="acciones"><button type="button" class="boton consultar" data-consulta="${p.id}">${e.accion}</button><a class="enlace" href="${wa(`Hola CustomBrand, quiero consultar por: ${p.nombre} [${e.rotulo.toUpperCase()}].`)}">Preguntar por WhatsApp</a></p><p class="aviso" role="status"></p>
${enColeccion.length ? `<h2>En qué colecciones aparece</h2><p class="chips-enlaces">${enColeccion.map((x) => `<a class="chip" href="${u(`colecciones/${x.slug}/`)}">${x.nombre}</a>`).join("")}</p>` : ""}</div></div>`,
    });
  }

  /* Fichas */
  const tituloPrenda = (p, nombre) => {
    if (/personalizad/.test(nombre)) return `${nombre} con logo`;
    if (esChico(p)) return nombre;
    const t = `${nombre} personalizad${/^(Campera|Remera|Gorra)/.test(nombre) ? "a" : "o"}`;
    return t.length > 38 ? t : `${t} con logo`;
  };
  // La descripción de Google empieza con el nombre de la prenda, no con medio dato suelto
  const descPrenda = (p, nombre) => {
    const inicio = esChico(p) ? `${nombre}, con el escudo de tu colegio o club.` : /personalizad/.test(nombre) ? `${nombre} con tu logo.` : `${nombre} personalizad${/^(Campera|Remera|Gorra)/.test(nombre) ? "a" : "o"} con tu logo.`;
    const base = `${inicio} ${p.corto} Desde ${N.minimo} unidades`;
    return base.length <= 128 ? `${base}, envíos a toda la Argentina.` : `${base}.`;
  };
  for (const p of PRENDAS) {
    const c = CATS[p.cat], nombre = nombreLargo(p), cols = coloresDe(p), fx = fichaDe(p);
    const tecnicas = fx.tecnicas.map((t) => TEC[t]).filter(Boolean), enColeccion = COLECCIONES.filter((x) => x.ids.some((i) => ID_BP[i] === p));
    const talles = TALLES[p.talle];
    const parecidas = PRENDAS.filter((x) => x.cat === p.cat && x !== p).slice(0, 4);
    if (parecidas.length < 3) parecidas.push(...["canguro", "piluso", "bomber", "redondo"].map(porId).filter((x) => x !== p && !parecidas.includes(x)).slice(0, 4 - parecidas.length));
    pagina(`${c.slug}/${p.slug}/`, {
      titulo: `${tituloPrenda(p, nombre)} | CustomBrand`,
      desc: descPrenda(p, nombre),
      foto: portada(p), camino: [[c.nav, c.slug + "/"], [nombre]], clase: "ficha-pagina", tipo: "ItemPage",
      cuerpo: `<div class="ancho ficha" data-prenda="${p.id}">
<div class="galeria"><figure class="principal"${p.probador ? ` data-estampa="${ESTAMPA[p.probador].join(" ")}"` : ""}>${img(portada(p), alt(p), { chica: "(max-width: 900px) 100vw, 55vw", prioridad: true })}</figure>
<p class="leyenda" aria-live="polite">Imagen ilustrativa${enColor(p)}, con un diseño de ejemplo. El producto final puede variar.</p>${p.nota ? `<p class="nota-foto"><b>La imagen no es exacta.</b> ${esc(p.nota)} Consultanos antes de decidir.</p>` : ""}
<div class="vistas">${vistasDe(p, tecnicas).map(([n, t]) => `<figure>${img(n, `${nombre}: ${t.toLowerCase()}`)}<figcaption>${t}</figcaption></figure>`).join("")}</div></div>
<div class="detalle"><p class="ficha-corta"><span class="rotulo disponible">Disponible para pedir</span><span>Desde ${N.minimo} unidades</span></p><h1>${esc(nombre)}</h1><p class="bajada">${esc(p.texto)}</p>
<form class="armado" data-nombre="${esc(nombre)}" novalidate>
${cols.length ? `<fieldset><legend><b>1</b> Color: <output name="elegido">${cols[0].color}</output></legend><div class="colores">${cols.map((x, i) => `<label class="color" title="${x.color}"><input type="radio" name="color" value="${x.color}" data-imagen="${x.n || ""}"${i ? "" : " checked"}><i style="background:${fondo(x.color)}"></i><span class="oculto">${x.color}</span></label>`).join("")}</div></fieldset>` : '<input type="hidden" name="color" value="A definir">'}
<fieldset><legend><b>${cols.length ? 2 : 1}</b> Tu diseño</legend>${p.probador ? `<div class="nombre"><label for="equipo">Escribí un nombre y miralo en la prenda (opcional)</label><input id="equipo" maxlength="14" placeholder="Los Halcones" autocomplete="off" spellcheck="false"></div>` : ""}<p class="paso-texto">Dónde va</p><div class="chips">${fx.zonas.map((z, i) => `<label class="chip"><input type="checkbox" name="zona" value="${ZONAS[z]}"${i ? "" : " checked"}><span>${ZONAS[z]}</span></label>`).join("")}</div>
${tecnicas.length > 1 ? `<p class="paso-texto">Técnica</p><div class="chips">${["No sé, recomendame", ...tecnicas].map((t, i) => `<label class="chip"><input type="radio" name="tec" value="${t}"${i ? "" : " checked"}><span>${t}</span></label>`).join("")}</div>` : `<input type="hidden" name="tec" value="${tecnicas[0]}"><p class="minimo">Esta prenda se personaliza con ${tecnicas[0].toLowerCase()}.</p>`}</fieldset>
<fieldset><legend><b>${cols.length ? 3 : 2}</b> Cantidad</legend><div class="total"><div class="chips">${[25, 50, 100].map((n) => `<button type="button" class="chip" data-total="${n}">${n}</button>`).join("")}</div><label>Otra<input type="number" name="total" min="0" max="9999" inputmode="numeric" placeholder="0" autocomplete="off"></label></div>
<p class="minimo">El mínimo habitual es de ${N.minimo} unidades por modelo. Podés mezclar talles y colores.</p>
<details class="por-talle"><summary>Ya sé los talles</summary><div class="talles">${talles.map((t) => `<label>${t}<input type="number" name="talle" data-talle="${t}" min="0" max="9999" inputmode="numeric" placeholder="0" autocomplete="off"></label>`).join("")}</div></details></fieldset>
<section class="eleccion" aria-labelledby="t-eleccion" hidden><h2 id="t-eleccion">Tu elección</h2><dl></dl></section>
<div class="acciones-ficha"><button class="boton" type="submit">Agregar al presupuesto</button><a class="boton claro" id="wa-ficha" href="${wa(`Hola CustomBrand, quiero consultar por: ${nombre}.`)}" target="_blank" rel="noopener">Consultar esto por WhatsApp</a></div>
<p class="aviso" role="status"></p><p class="minimo">Es un pedido de presupuesto: no comprás ni pagás nada en el sitio.</p></form>
${p.probador ? `<p class="otras"><a class="enlace" href="${u("probador/")}?prenda=${p.probador}">Probar mi logo en esta prenda</a></p>` : ""}
</div>
<div class="mas"><h2>Características</h2><ul class="datos">${p.datos.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
<h2>Para tener en cuenta</h2><dl class="condiciones"><div><dt>Talles</dt><dd>${talles.length > 1 ? `${talles[0]} a ${talles.at(-1)}. Te enviamos la tabla de medidas cuando nos escribís.` : "Talle único."}</dd></div><div><dt>Producción</dt><dd>Hasta 20 días hábiles</dd></div><div><dt>Envío</dt><dd>A todo el país, o retiro en Buenos Aires con cita</dd></div><div><dt>Pago</dt><dd>Transferencia o Mercado Pago</dd></div><div><dt>Logo</dt><dd><a href="${u("tecnicas-de-estampado/")}">Ver las técnicas</a></dd></div></dl>${enColeccion.length ? `<p class="chips-enlaces">Aparece en: ${enColeccion.map((x) => `<a class="chip" href="${u(`colecciones/${x.slug}/`)}">${x.nombre}</a>`).join("")}</p>` : ""}</div></div>
<section class="ancho bloque"><h2>Combina con</h2>${grilla(parecidas)}</section>`,
    });
  }

  /* Rubros */
  const FOTO_RUBRO = { "camperas-para-clubes": "niebla", "ropa-para-colegios": "p-k-lisa", "indumentaria-para-empresas": "cafe", "buzos-de-egresados": "col-la-lista" };
  for (const r of RUBROS) pagina(r.slug + "/", {
    titulo: r.titulo, desc: r.desc, foto: FOTO_RUBRO[r.slug], camino: [[r.nav]], tipo: "CollectionPage", lista: r.prendas.map(porId),
    cuerpo: rubro(r, ctx),
  });

  /* Colecciones */
  const cuantas = (c) => { const d = c.ids.filter((x) => !ID_BP[x]?.estado).length, i = c.ids.length - d; return `${d ? `${d} ${d === 1 ? "disponible" : "disponibles"}` : ""}${i ? `${d ? " y " : ""}${i} ${i === 1 ? "idea" : "ideas"}` : ""}`; };
  pagina("colecciones/", {
    titulo: "Colecciones concepto para grupos | CustomBrand", camino: [["Colecciones"]], indexar: false,
    desc: "Ocho ideas de colección para colegios, clubes, empresas y eventos, para pedir algo parecido con los colores de tu grupo.",
    cuerpo: `<div class="ancho"><header class="titular"><h1>Colecciones</h1><p>Son conceptos para inspirarte, no stock. Las prendas disponibles se pueden pedir hoy con tu logo.</p></header>
<div class="colec-todas">${COLECCIONES.map((c) => `<article class="colec-item l-${c.layout}"><a href="${u(`colecciones/${c.slug}/`)}">${arte(c)}<span class="colec-texto"><h2>${c.nombre}</h2><span class="bajada">${esc(c.bajada)}</span><span class="para">${c.para}</span><span class="cuantas">${cuantas(c)}</span></span></a></article>`).join("")}</div></div>${cierre}`,
  });
  COLECCIONES.forEach((c, i) => {
    const items = c.ids.map((x) => { if (!ID_BP[x]) throw new Error("Producto inexistente en colección: " + x); return ID_BP[x]; });
    const disp = items.filter((p) => !p.estado), ideas = items.filter((p) => p.estado), sig = COLECCIONES[(i + 1) % COLECCIONES.length];
    pagina(`colecciones/${c.slug}/`, {
      titulo: `${c.nombre}: colección concepto | CustomBrand`, camino: [["Colecciones", "colecciones/"], [c.nombre]], indexar: false, foto: fs.existsSync(path.join(RAIZ, `public/assets/campana/col-${c.slug}.jpg`)) ? `col-${c.slug}` : undefined,
      desc: `${c.bajada} Colección concepto para ${c.para.toLowerCase()}, con prendas para personalizar con tu logo.`,
      cuerpo: `<article class="coleccion"><div class="coleccion-tapa">${arte(c, { prioridad: true })}<div class="ancho"><h1>${c.nombre}</h1><p class="bajada">${esc(c.bajada)}</p></div></div>
<div class="ancho coleccion-historia"><p class="historia">${esc(c.historia)}</p><dl class="condiciones"><div><dt>Para</dt><dd>${c.para}</dd></div><div><dt>La gráfica</dt><dd>${esc(c.grafica)}</dd></div><div><dt>Estado</dt><dd>Es un concepto. Las prendas disponibles se pueden pedir hoy con tu logo.</dd></div></dl></div>
<section class="ancho bloque"><h2>Disponibles para pedir</h2>${disp.length ? "" : `<p class="previa">Prendas disponibles para llevar esta idea a tu grupo, con tu logo.</p>`}${grilla(disp.length ? disp : c.base.map(porId))}</section>
${ideas.length ? `<section class="ancho bloque"><h2>Ideas para consultar</h2><p class="previa">Todavía no están confirmadas. ${MENSAJE}</p>${grilla(ideas)}</section>` : ""}</article>
<section class="pano"><div class="ancho"><h2>${c.cta}</h2><p class="acciones"><a class="boton" href="${u("pedido/")}?coleccion=${encodeURIComponent(c.nombre)}">Pedir presupuesto</a><a class="enlace" href="${wa(`Hola CustomBrand, me interesa la colección ${c.nombre} (concepto) para mi grupo.`)}">Consultar por WhatsApp</a></p></div></section>
<nav class="otra-coleccion" aria-label="Otras colecciones"><a href="${u(`colecciones/${sig.slug}/`)}"><span class="ancho"><span>Siguiente colección</span><b>${sig.nombre}</b><span>${esc(sig.bajada)}</span></span></a><p class="ancho"><a class="enlace" href="${u("colecciones/")}">Ver las ${COLECCIONES.length} colecciones</a></p></nav>`,
    });
  });

  /* Ayuda */
  pagina("tecnicas-de-estampado/", {
    titulo: "Ropa estampada y bordada: técnicas | CustomBrand", camino: [["Técnicas de estampado"]],
    desc: "Bordado, serigrafía, DTF y sublimación textil: qué es cada técnica, en qué prendas funciona y cuál conviene según tu logo, la cantidad y la tela.",
    cuerpo: `<div class="ancho texto-pagina"><header class="titular"><h1>Técnicas de estampado y bordado</h1><p>Para pedir ropa estampada o bordada hay cuatro formas de aplicar el logo. Cuál conviene depende de la tela, de los colores del diseño y de la cantidad.</p></header>
</div><div class="ancho tecnicas">${TECNICAS.map(([t, d, prendas, conviene]) => { const n = { Bordado: "taller-bordado", Serigrafía: "tec-serigrafia", DTF: "tec-dtf", Sublimación: "tec-sublimacion" }[t]; return `<section><figure>${img(n, `${t} de cerca, con un diseño de ejemplo`)}</figure><div><h2>${t}</h2><p>${d}</p><dl class="condiciones"><div><dt>Va bien en</dt><dd>${prendas}</dd></div><div><dt>Conviene</dt><dd>${conviene}</dd></div></dl></div></section>`; }).join("")}</div><div class="ancho texto-pagina">
<section><h2>Qué archivo mandar</h2><p>Lo mejor es un archivo vectorial (AI, PDF o SVG). Si no lo tenés, mandanos la imagen más grande que encuentres y la revisamos.</p></section></div>${cierre}`,
  });
  pagina("como-comprar/", {
    titulo: "Cómo comprar indumentaria personalizada | CustomBrand", camino: [["Cómo comprar"]],
    desc: "Los cinco pasos para pedir indumentaria con tu logo: elegir prendas, enviar el diseño, confirmar talles, producción y entrega.",
    cuerpo: `<div class="ancho texto-pagina"><header class="titular"><h1>Cómo comprar</h1><p>No hay compra online ni carrito. Armás una lista, la mandás por WhatsApp y te respondemos con el presupuesto.</p></header><ol class="pasos">${PASOS.map(([h, t]) => `<li><h2>${h}</h2><p>${esc(t)}</p></li>`).join("")}</ol><section class="ejemplo"><h2>Ejemplo de un pedido de ${N.minimo}</h2><p>No hace falta que sean todas iguales. Mientras sea el mismo modelo, mezclás talles y colores.</p><div class="tabla-marco"><table><caption>Campera ciré liviana</caption><thead><tr><th scope="col">Color</th>${["S", "M", "L", "XL"].map((t) => `<th scope="col">${t}</th>`).join("")}<th scope="col">Total</th></tr></thead><tbody><tr><th scope="row">Rojo</th><td>3</td><td>6</td><td>4</td><td>2</td><td>15</td></tr><tr><th scope="row">Negro</th><td>2</td><td>4</td><td>3</td><td>1</td><td>10</td></tr></tbody><tfoot><tr><th scope="row" colspan="5">Unidades</th><td>25</td></tr></tfoot></table></div></section>
<section><h2>Pagos</h2><p>Aceptamos transferencia bancaria y Mercado Pago. En pedidos grandes coordinamos una seña y el saldo contra entrega. Si te quedó una duda, mirá las <a href="${u("preguntas-frecuentes/")}">preguntas frecuentes</a> o <a href="${u("nosotros/")}">quiénes somos</a>.</p></section></div>${cierre}`,
  });
  pagina("preguntas-frecuentes/", {
    titulo: "Preguntas frecuentes sobre pedidos | CustomBrand", camino: [["Preguntas frecuentes"]],
    ld: [{ "@type": "FAQPage", "@id": `${N.dominio}/preguntas-frecuentes/#preguntas`, mainEntity: PREGUNTAS.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) }],
    desc: "Mínimo de compra, plazos, talles, formas de pago, envíos y diseño: lo que conviene saber antes de pedir indumentaria personalizada.",
    cuerpo: `<div class="ancho texto-pagina"><header class="titular"><h1>Preguntas frecuentes</h1><p>Lo que conviene saber antes de pedir. Si te queda una duda, escribinos: no hace falta tener la lista armada.</p></header>${preguntas(PREGUNTAS)}<p class="chips-enlaces">También puede servirte: <a class="chip" href="${u("como-comprar/")}">Cómo comprar</a><a class="chip" href="${u("tecnicas-de-estampado/")}">Técnicas</a><a class="chip" href="${u("contacto/")}">Contacto</a></p></div>${cierre}`,
  });
  pagina("nosotros/", {
    titulo: "Quiénes somos: indumentaria personalizada | CustomBrand", camino: [["Nosotros"]], tipo: "AboutPage", ld: [org], foto: "grupo",
    desc: "CustomBrand personaliza indumentaria para clubes, colegios, empresas y emprendimientos, desde Buenos Aires y con envíos a todo el país.",
    cuerpo: `<div class="ancho rubro-tapa"><div><h1>Indumentaria personalizada para grupos</h1><p>Somos de Buenos Aires y trabajamos con emprendimientos, negocios, equipos de trabajo, grupos escolares y clubes de fútbol.</p><p>No usamos plantillas: adaptamos cada diseño a la prenda y al uso que va a tener. Te atendemos por WhatsApp, Instagram o mail.</p><p class="acciones"><a class="boton" href="${wa("Hola CustomBrand, quiero hacer una consulta.")}" target="_blank" rel="noopener">Consultar por WhatsApp</a><a class="enlace" href="${u("contacto/")}">Ver contacto</a></p></div><div class="kit">${img("grupo", "Grupo de corredores con remeras iguales color coral, estirando en un parque", { prioridad: true })}</div></div>
<section class="guia"><div class="ancho guia-grilla"><div><h2>Qué hacemos</h2><p><a href="${u("camperas-personalizadas/")}">Camperas</a>, <a href="${u("buzos-personalizados/")}">buzos</a>, <a href="${u("remeras-personalizadas/")}">remeras</a> y <a href="${u("gorras-y-pilusos-personalizados/")}">gorras</a> con tu logo, para adultos y chicos. Trabajamos desde ${N.minimo} unidades por modelo.</p></div><div><h2>Cómo trabajamos</h2><p>Nos mandás tu logo o una idea, la adaptamos a la prenda y te decimos qué <a href="${u("tecnicas-de-estampado/")}">técnica</a> conviene. Si no tenés diseño, te ayudamos a crearlo. Este es el <a href="${u("como-comprar/")}">paso a paso</a>.</p></div><div><h2>Cómo se cotiza</h2><p>El presupuesto depende de la prenda, la cantidad y la técnica, por eso no publicamos precios. Lo pedís por WhatsApp y en el sitio no se paga nada.</p></div><div><h2>Qué muestran las fotos</h2><p>Las imágenes del sitio son ilustrativas y los logos son ejemplos. No son pedidos de clientes. El producto final puede variar, así que antes de producir confirmamos talles y técnica con vos.</p></div><div><h2>Dónde estamos</h2><p>En Buenos Aires, con retiros solo con cita previa. Enviamos a todo el país por el transporte o correo que elijas.</p></div></div></section>${cierre}`,
  });
  pagina("contacto/", {
    titulo: "Contacto y presupuestos por WhatsApp | CustomBrand", camino: [["Contacto"]], tipo: "ContactPage", ld: [org],
    desc: "Escribinos por WhatsApp o mail para pedir un presupuesto. Atendemos de lunes a jueves de 10 a 18 y viernes hasta las 14.",
    cuerpo: `<div class="ancho texto-pagina contacto"><header class="titular"><h1>Contacto</h1><a class="numero" href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">${N.whatsappVisible}</a><p>Lo más rápido es WhatsApp. Si nos contás la prenda, la cantidad y la fecha, podemos responderte mejor.</p></header>
<dl class="condiciones"><div><dt>WhatsApp</dt><dd><a href="${wa("Hola CustomBrand, quiero hacer una consulta.")}">${N.whatsappVisible}</a></dd></div><div><dt>Mail</dt><dd><a href="mailto:${N.email}">${N.email}</a></dd></div><div><dt>Instagram</dt><dd><a href="https://www.instagram.com/${N.instagram}/">@${N.instagram}</a></dd></div><div><dt>Horario</dt><dd>Lunes a jueves de 10 a 18, viernes de 10 a 14. Sábados y domingos cerrado.</dd></div><div><dt>Retiros</dt><dd>En Buenos Aires, solo con cita previa.</dd></div></dl></div>`,
  });

  /* Pedido y probador */
  pagina("pedido/", {
    titulo: "Pedí tu presupuesto | CustomBrand", desc: "Revisá lo que elegiste y pedí el presupuesto por WhatsApp.", camino: [["Pedir presupuesto"]], indexar: false,
    cuerpo: `<div class="ancho pedido-pagina"><header class="titular"><h1>Pedí tu presupuesto</h1><p>Tres pasos cortos. No es una compra: armás el mensaje, lo mandás por WhatsApp y te respondemos con el presupuesto.</p></header>
<noscript><p>Para armar la lista hace falta JavaScript. También podés <a href="${wa("Hola CustomBrand, quiero un presupuesto.")}">pedir el presupuesto por WhatsApp</a>.</p></noscript>
<form class="pedido datos-pedido" novalidate hidden>
<section><h2>1. Qué querés hacer</h2><div class="lineas"></div><p class="pedido-vacio" hidden>Todavía no agregaste nada. <a href="${u("productos/")}">Mirá los productos</a> o contanos tu idea.</p><p class="resumen" aria-live="polite"></p>
<label class="campo"><span>Contanos la idea <span class="ayuda">(si no agregaste productos, es obligatorio)</span></span><textarea name="idea" rows="3" aria-describedby="error-idea" placeholder="Somos 30, para un torneo en marzo…"></textarea></label><p class="error-campo" id="error-idea"></p></section>
<section><h2>2. Para quién</h2><div class="dos-campos"><div><label class="campo"><span>Nombre <span class="ayuda">(obligatorio)</span></span><input name="nombre" autocomplete="name" required aria-describedby="error-nombre"></label><p class="error-campo" id="error-nombre"></p></div><label class="campo">Para qué es (opcional)<select name="uso"><option value="">Elegí una opción</option><option>Empresa</option><option>Club o equipo</option><option>Colegio o curso</option><option>Evento</option><option>Otro</option></select></label><label class="campo">Empresa, club o colegio (opcional)<input name="organizacion" autocomplete="organization"></label><label class="campo">Fecha en que lo necesitás (opcional)<input name="fecha" type="date"></label></div>
<label class="campo">Comentarios (opcional)<textarea name="notas" rows="3" placeholder="Dónde va el logo, colores…"></textarea></label></section>
<section class="revisar"><h2>3. Revisar y enviar</h2><pre id="vista" tabindex="0" aria-label="Mensaje que se va a enviar"></pre>
<p class="acciones"><a class="boton" id="enviar" target="_blank" rel="noopener">Enviar por WhatsApp</a><button type="button" class="enlace" id="copiar">Copiar el mensaje</button></p>
<p class="aviso" role="status"></p><p class="minimo">Cuando se abra WhatsApp, adjuntá tu logo en el chat. El mensaje se envía solo si tocás Enviar.</p><p class="minimo otra-via">¿No usás WhatsApp? <a class="enlace" id="mail">Mandalo por mail</a></p></section></form></div>`,
  });
  pagina("probador/", {
    titulo: "Probá tu logo en camperas y buzos | CustomBrand", camino: [["Probar mi logo"]],
    desc: "Subí tu logo y mirá cómo queda en camperas, rompevientos y buzos de distintos colores. La imagen no sale de tu dispositivo.",
    scripts: ["probador-datos.js", "probador.js"],
    cuerpo: `<div class="ancho"><header class="titular"><h1>Probá tu logo en la prenda</h1><p>Subilo, movelo y descargá la imagen para mostrarla. Es una vista aproximada: el diseño final lo confirmamos con vos.</p></header>
<div class="probador"><div class="escenario"><div id="garment"><img id="garmentImg" alt=""><button type="button" id="print" aria-label="Logo. Movelo con las flechas del teclado o arrastrándolo"><img id="printImg" alt="" draggable="false"></button></div><p id="stageNote"></p></div>
<div class="controles"><label class="boton subir">Subir mi logo<input id="file" type="file" accept="image/*" class="oculto"></label><p id="fileHint" class="minimo" role="status">Tu archivo no sale de tu dispositivo.</p><button type="button" class="enlace" id="reset" hidden>Quitar mi logo</button>
<fieldset><legend>Prenda</legend><div id="models" class="chips"></div></fieldset><fieldset><legend>Color: <span id="colorName"></span></legend><div id="colors" class="colores"></div></fieldset>
<fieldset id="viewSet"><legend>Vista</legend><div class="chips"><button type="button" class="chip" data-view="frente">Frente</button><button type="button" class="chip" data-view="espalda">Espalda</button></div></fieldset>
<label class="campo">Tamaño del logo<input id="size" type="range" min="6" max="46"></label><label class="tilde"><input id="noWhite" type="checkbox"> Quitar el fondo blanco</label><label class="tilde"><input id="mono" type="checkbox"> Logo en un solo color</label>
<p class="acciones"><a class="boton" id="verPrenda" href="${u("productos/")}">Pedir esta prenda</a><button type="button" class="enlace" id="download">Descargar imagen</button></p></div></div></div>`,
  });
  // Probador 3D: el motor, los modelos y los colores están en public/probador-3d/ (se editan en config.js).
  // Los créditos de los modelos se escriben al pie del probador: la licencia CC BY 4.0 obliga a mostrarlos.
  pagina("probador-3d/", {
    titulo: "Probá tu logo en 3D | CustomBrand", camino: [["Probar mi logo", "probador/"], ["En 3D"]], tema: "Probar mi logo en 3D",
    desc: "Subí tu logo y miralo en 3D en remeras, buzos, camperas, gorras, bolsas y tazas. La imagen no sale de tu dispositivo.",
    carpeta: { css: ["probador-3d.css"], js: ["config.js"], modulos: ["probador-3d.js"] },
    cuerpo: `<div class="ancho"><header class="titular"><h1>Probá tu logo en 3D</h1><p>Subilo, girá el producto y descargá la imagen para mostrarla. Es una vista aproximada: el diseño final lo confirmamos con vos.</p></header>
<div class="probador p3d"><div class="escenario" id="p3d-escena"><p id="p3d-carga" role="status">Cargando el modelo…</p><p id="stageNote"></p></div>
<div class="controles"><label class="boton subir">Subir mi logo<input id="p3d-archivo" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" class="oculto"></label><p id="p3d-aviso-archivo" class="minimo" role="status">Tu archivo no sale de tu dispositivo.</p><button type="button" class="enlace" id="p3d-quitar" hidden>Quitar mi logo</button>
<fieldset><legend>Producto</legend><div id="p3d-productos" class="chips"></div></fieldset>
<fieldset><legend>Color: <span id="p3d-color"></span></legend><div id="p3d-colores" class="colores"></div><p class="minimo" id="p3d-nota-color" hidden>Colores de muestra. Te confirmamos los disponibles.</p></fieldset>
<fieldset><legend>Vista</legend><div class="chips"><button type="button" class="chip" data-vista="front">Frente</button><button type="button" class="chip" data-vista="side">Perfil</button><button type="button" class="chip" data-vista="back">Atrás</button><button type="button" class="chip" id="p3d-girar" aria-pressed="false">Girar</button></div></fieldset>
<label class="campo">Tamaño del logo<input id="p3d-tam" type="range" min="40" max="100" value="100"></label>
<label class="campo">Nombre o texto (opcional)<input id="p3d-texto" type="text" maxlength="30" autocomplete="off"></label>
<label class="tilde"><input id="p3d-blanco" type="checkbox"> Quitar el fondo blanco</label><label class="tilde"><input id="p3d-mono" type="checkbox"> Logo en un solo color</label>
<label class="campo" id="p3d-cant-campo">Cantidad<input id="p3d-cant" type="number" inputmode="numeric" min="1" max="9999" value="25"></label>
<p class="acciones"><button type="button" class="boton" id="p3d-agregar">Agregar al presupuesto</button><button type="button" class="enlace" id="p3d-bajar">Descargar imagen</button><a class="enlace" id="p3d-ficha" href="${u("productos/")}">Ver el producto</a></p><p class="aviso" id="p3d-aviso" role="status"></p><p class="minimo" id="p3d-cred"></p></div></div></div>`,
  });
  pagina("404.html", { titulo: "Página no encontrada | CustomBrand", desc: "La página no existe.", indexar: false, cuerpo: `<div class="ancho titular"><h1>No encontramos esa página</h1><p>Puede que haya cambiado de dirección.</p><p><a class="boton" href="${u("productos/")}">Ver el catálogo</a></p></div>` });

  if (PUBLICAR) {
    // De los .jpg se publican solo los que usan las redes sociales y los datos para Google
    for (const n of compartidas) fs.copyFileSync(path.join(RAIZ, `public/assets/campana/${n}.jpg`), path.join(SALIDA, `assets/campana/${n}.jpg`));
    // Sin la barra final: redirección permanente a la dirección única
    fs.appendFileSync(path.join(SALIDA, "_redirects"), rutas.map((x) => `/${x.slice(0, -1)} /${x} 301\n`).join(""));
    fs.writeFileSync(path.join(SALIDA, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.map(([x, fotos]) => `<url><loc>${x}</loc>${fotos.map((n) => `<image:image><image:loc>${N.dominio}/assets/campana/${n}.webp</image:loc></image:image>`).join("")}</url>`).join("\n")}\n</urlset>\n`);
    fs.writeFileSync(path.join(SALIDA, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${N.dominio}/sitemap.xml\n`);
  }
  return urls.length;
}

fs.rmSync(SALIDA, { recursive: true, force: true });
// Las fotos del sitio anterior quedan en public/ pero ya no se copian al sitio armado
fs.cpSync(path.join(RAIZ, "public"), SALIDA, { recursive: true, filter: (f) => !/assets[\\/](fotos|recortes|prendas)$/.test(f) && !/campana[\\/].*\.jpg$/.test(f) });
// Las direcciones de lo que espera foto llevan a su categoría. Es temporal (302) porque van a volver.
fs.writeFileSync(path.join(SALIDA, "_redirects"), [
  ...sinFoto.map((p) => `/${CATS[p.cat].slug}/${p.slug}/ /${CATS[p.cat].publicada ? CATS[p.cat].slug : "productos"}/ 302`),
  ...CATS.filter((c) => !c.publicada).map((c) => `/${c.slug}/ /productos/ 302`),
].join("\n") + "\n");
// Seguridad y memoria del navegador. Fuera del dominio principal, nada se ofrece a Google.
fs.writeFileSync(path.join(SALIDA, "_headers"), `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Strict-Transport-Security: max-age=15552000
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/assets/campana/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800
/assets/*.css
  Cache-Control: public, max-age=31536000, immutable
/assets/*.js
  Cache-Control: public, max-age=31536000, immutable
https://custombrand.:cuenta.workers.dev/*
  X-Robots-Tag: noindex
https://:vista.custombrand.com.ar/*
  X-Robots-Tag: noindex
`);
fs.writeFileSync(path.join(SALIDA, "assets/prendas.js"), `window.EXTRAS=${JSON.stringify(Object.fromEntries(extras.map((p) => [p.id, { nombre: p.nombre, url: `${CATS[p.cat].slug}/${p.slug}/`, rotulo: ESTADOS[p.estado].rotulo }])))};window.EMAIL="${N.email}";window.PRENDAS=${JSON.stringify(Object.fromEntries(PRENDAS.map((p) => [p.id, {
  nombre: nombreLargo(p), url: `${CATS[p.cat].slug}/${p.slug}/`, foto: portada(p), base: coloresDe(p)[0]?.color, probador: p.probador, colores: Object.fromEntries(coloresDe(p).map((x) => [x.color, x.n])),
}])))};window.WHATSAPP="${N.whatsapp}";window.MINIMO=${N.minimo};\n`);
console.log(armarSitio(), "páginas para Google");
