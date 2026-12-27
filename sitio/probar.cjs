// Prueba el sitio armado en un navegador, como lo usaría un cliente.
// Uso, desde sitio/: node armar.mjs && NODE_PATH=$(npm root -g) node probar.cjs [carpeta] [base] [rapido]   (hace falta Playwright)
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const R = path.resolve(process.argv[2] || "dist"), B = process.argv[3] || "/";
const T = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".png": "image/png", ".woff2": "font/woff2" };
const fallas = [], bien = [];
const ok = (si, que, extra = "") => (si ? bien : fallas).push(que + (si ? "" : ` ${extra}`));
const servidor = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split("?")[0]);
  if (!p.startsWith(B)) { r.statusCode = 404; return r.end(); }
  p = path.join(R, p.slice(B.length)); if (p.endsWith("/") || p === R) p = path.join(p, "index.html");
  try { const b = fs.readFileSync(p); r.setHeader("content-type", T[path.extname(p)] || "application/octet-stream"); r.end(b); } catch { r.statusCode = 404; r.end(); }
});
(async () => {
  await new Promise((f) => servidor.listen(0, f));
  const U = `http://localhost:${servidor.address().port}${B}`, nav = await chromium.launch();
  const errores = [];
  const hoja = async (w = 1366, h = 850) => {
    const c = await nav.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" }), p = await c.newPage(); p.setDefaultTimeout(15000);
    p.on("pageerror", (e) => errores.push(`${p.url()} ${e.message}`)); p.on("console", (m) => m.type() === "error" && errores.push(`${p.url()} ${m.text()}`));
    p.on("response", (r) => r.status() >= 400 && errores.push(`${r.status()} ${r.url()}`));
    return p;
  };
  const rutas = fs.readdirSync(R, { recursive: true }).filter((f) => f.endsWith("index.html")).map((f) => f.replace(/\\/g, "/").replace("index.html", ""));

  // 1. Todas las páginas en cinco anchos: nada se sale de la pantalla y ninguna imagen falta
  const anchos = (process.argv[4] ? [] : [375, 390, 430, 768, 1366]).map(async (w) => {
    const p = await hoja(w, 800); let mal = [];
    for (const r of rutas) {
      await p.goto(U + r, { waitUntil: "domcontentloaded" });
      const x = await p.evaluate(() => {
        const chicos = [...document.querySelectorAll("main button:not(#print), main .boton, main .chip, main .color, header button, header .cabeza-der a")].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.height < 43.5 || b.width < 43.5); });
        const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
        const sinNombre = [...document.querySelectorAll("input:not([type=hidden]), select, textarea")].filter((e) => !e.labels?.length && !e.getAttribute("aria-label"));
        return { ancho: document.documentElement.scrollWidth - innerWidth, chicos: chicos.map((e) => e.className || e.textContent), rep: ids.filter((i, n) => ids.indexOf(i) !== n), sinNombre: sinNombre.length };
      });
      if (x.ancho > 0) mal.push(`${r} se sale ${x.ancho}px`); if (x.chicos.length) mal.push(`${r} zona chica: ${x.chicos.slice(0, 3)}`);
      if (x.rep.length) mal.push(`${r} id repetido ${x.rep}`); if (x.sinNombre) mal.push(`${r} campo sin etiqueta`);
    }
    ok(!mal.length, `${rutas.length} páginas a ${w}px: sin desborde, zonas táctiles de 44px, campos con etiqueta`, mal.slice(0, 8).join(" | "));
  });

  // 2. Cada color de cada prenda muestra su imagen, o avisa que no la hay
  const colores = async () => {
    const p = await hoja(); await p.goto(U); const P = await p.evaluate(() => PRENDAS); let n = 0, sin = 0, mal = [];
    for (const [id, x] of Object.entries(P)) for (const [color, foto] of Object.entries(x.colores)) {
      n++; await p.goto(`${U}${x.url}?color=${encodeURIComponent(color)}`);
      const v = await p.evaluate(async () => { const i = document.querySelector(".principal img"); await i.decode(); return { src: i.currentSrc, alt: i.alt, sel: document.querySelector("[name=color]:checked").value, txt: document.querySelector("output").textContent, ley: document.querySelector(".leyenda").textContent, wa: decodeURIComponent(document.querySelector("#wa-ficha").href) }; });
      if (v.sel !== color || v.txt !== color || !v.wa.includes(`Color: ${color}`)) mal.push(`${id} ${color}: elige ${v.sel}`);
      if (foto) { if (!new RegExp(`/${foto}(-s)?\\.webp$`).test(v.src) || !v.alt.includes(color.toLowerCase())) mal.push(`${id} ${color}: ${v.src}`); }
      else { sin++; if (color === x.base || !v.ley.startsWith(`Todavía no tenemos imagen en ${color.toLowerCase()}`) || !v.alt.includes(x.base.toLowerCase())) mal.push(`${id} ${color}: aviso mal`); }
    }
    ok(!mal.length, `${n} colores: imagen, texto, alt y mensaje coinciden (${sin} sin imagen, con aviso)`, mal.join(" | "));
  };

  // 3. De la ficha al pedido
  const pedido = async () => {
    const p = await hoja(390, 844), dec = (s) => p.$eval(s, (a) => decodeURIComponent(a.href));
    await p.goto(U + "buzos-personalizados/buzo-canguro-con-capucha/");
    ok((await p.textContent("output")) === "Azul marino", "Buzo canguro: el color inicial es el de la foto");
    await p.focus("[name=color]:checked"); await p.keyboard.press("ArrowRight");
    ok(/color=Negro/.test(p.url()) && /canguro--negro/.test(await p.getAttribute(".principal img", "src")), "Color con el teclado: cambia imagen y dirección");
    await p.click(".armado [type=submit]"); ok(/Falta la cantidad/.test(await p.textContent(".aviso")), "Ficha sin cantidad: explica qué falta");
    await p.fill("#equipo", "Los Halcones"); await p.click(".chip:has-text('Serigrafía')"); await p.click(".chip:has-text('Espalda')");
    await p.click(".por-talle summary"); await p.fill("[data-talle=M]", "12"); await p.fill("[data-talle=L]", "13");
    const m = await dec("#wa-ficha"), res = await p.innerText(".eleccion dl");
    for (const x of ["Color: Negro", "Técnica: Serigrafía", "Logo en: Pecho, Espalda", "Nombre: Los Halcones", "M x 12, L x 13 (25 unidades)"]) ok(m.includes(x) && res.includes(x.split(": ").pop()), `Mensaje de la ficha: ${x}`, m);
    ok((await p.textContent(".estampa text")) === "LOS HALCONES", "Nombre del equipo sobre la prenda");
    await p.click(".armado [type=submit]");
    await p.click(".color:has(input[value=Rojo])"); await p.click(".chip:has-text('DTF')"); await p.fill("[name=total]", "30"); await p.click(".armado [type=submit]");
    await p.goto(U + "ropa-deportiva-personalizada/camiseta-de-futbol/"); if (await p.$(".consultar")) await p.click(".consultar");
    await p.goto(U + "pedido/");
    await p.click("#enviar"); ok(/Escribí tu nombre/.test(await p.textContent("#error-nombre")) && (await p.evaluate(() => document.activeElement.name)) === "nombre", "Pedido sin nombre: avisa y lleva al campo");
    await p.fill("[name=notas]", "Prueba de notas"); await p.fill("[name=nombre]", "Ana"); ok((await p.textContent("#error-nombre")) === "", "El error se va al corregir");
    await p.reload(); ok((await p.inputValue("[name=notas]")) === "Prueba de notas" && (await p.inputValue("[name=nombre]")) === "Ana", "Recargar no borra lo escrito");
    const w = await dec("#enviar");
    for (const x of ["Negro: M x 12, L x 13", "Técnica: Serigrafía", "Rojo: talles a definir x 30", "Técnica: DTF", "Ana", "Prueba de notas", "Camiseta de fútbol"]) ok(w.includes(x), `Mensaje del pedido: ${x}`, w);
    ok(/^https:\/\/wa\.me\/5491175012803\?text=/.test(w), "WhatsApp al número correcto"); ok((await dec("#mail")).startsWith("mailto:"), "Mail armado");
    // Un pedido guardado con el formato anterior se sigue leyendo
    await p.evaluate(() => { localStorage.setItem("cb-pedido", JSON.stringify([{ id: "bomber", color: "Negro", talle: "M", n: 25 }])); localStorage.setItem("cb-prefs", JSON.stringify({ bomber: { tec: "Bordado", zonas: ["Pecho"] } })); }); await p.reload();
    ok((await dec("#enviar")).includes("Técnica: Bordado"), "Pedidos guardados antes: se leen bien");
    await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.goto(U + "pedido/?coleccion=Esquina");
    ok(/Esquina/.test(await p.inputValue("[name=notas]")), "La colección llega al pedido");
    await p.click("#enviar"); ok(/Agregá un producto/.test(await p.textContent("#error-idea")), "Pedido vacío: avisa");
  };

  // 4. Menú, filtros, imagen ampliada, portada y probador
  const resto = async () => {
    let p = await hoja(390, 844);
    await p.goto(U); await p.fill("#equipo-tapa", "Rayos"); ok(/rayos/i.test(await p.textContent(".espaldas")), "Portada: el nombre aparece en las espaldas");
    await p.click(".abrir-menu"); await p.click("#menu summary:has-text('Productos')"); ok(await p.isVisible("#menu a:has-text('Cuello redondo')"), "Menú del celular: abre Productos");
    await p.keyboard.press("Escape"); await p.keyboard.press("Escape"); ok(!(await p.isVisible("#menu")), "Menú del celular: Escape cierra el grupo y después el menú");
    await p.goto(U + "productos/#buscar"); ok((await p.evaluate(() => document.activeElement.name)) === "q", "Buscar desde otra página: deja el cursor en el campo");
    await p.goto(U + "productos/"); await p.click(".abrir-menu"); await p.click("#menu a:has-text('Buscar')"); ok((await p.evaluate(() => document.activeElement.name)) === "q" && !(await p.isVisible("#menu")), "Buscar desde el celular: abre el campo");
    await p.fill("[name=q]", "canguro"); const q = await p.$$eval(".tarjeta", (l) => l.filter((t) => t.getClientRects().length).map((t) => t.dataset.txt)); ok(q.length > 0 && q.every((t) => t.includes("canguro")), "Buscar: solo quedan las que dicen canguro", q.join());
    await p.fill("[name=q]", ""); await p.click(".filtros .color:has(input[value=Rojo])");
    const f = await p.$$eval(".tarjeta", (l) => l.filter((t) => t.offsetParent || t.getClientRects().length).map((t) => [t.querySelector("img")?.getAttribute("src") || "", t.textContent, JSON.parse(t.dataset.fotos).Rojo ?? JSON.parse(t.dataset.fotos).rojo]));
    ok(f.length > 3 && f.every(([s, t, r]) => (r ? s.includes(r + "") : /Imagen en/.test(t))), `Filtrar por rojo: ${f.length} prendas con imagen en rojo o con aviso`, JSON.stringify(f.map((x) => [x[0], x[2]])));
    await p.click(".ver-resultados"); ok(!(await p.isVisible("[name=q]")), "Filtros del celular: Ver productos los cierra");
    await p.goto(U + "camperas-personalizadas/campera-bomber-impermeable/"); await p.click(".principal .ampliar"); ok(await p.isVisible(".visor"), "Ampliar imagen"); await p.keyboard.press("Escape");
    ok(!(await p.isVisible(".visor")) && (await p.evaluate(() => document.activeElement.className)) === "ampliar", "Escape cierra la imagen y devuelve el foco");
    p = await hoja(); await p.goto(U + "probador/?prenda=cire"); await p.setInputFiles("#file", path.join(R, "assets/logo-cb.png")); await p.waitForTimeout(400);
    ok(await p.$eval("#printImg", (i) => i.naturalWidth > 0), "Probador: carga un logo"); await p.click("[data-view=espalda]"); const [d] = await Promise.all([p.waitForEvent("download"), p.click("#download")]); ok(Boolean(d), "Probador: descarga la imagen");
    await p.goto(U); await p.click("#menu summary:has-text('Productos')"); ok((await p.$$eval(".panel-productos .grupo", (g) => g.length)) === 5, "Menú: cinco grupos"); await p.keyboard.press("Escape"); ok(!(await p.isVisible(".panel-productos")), "Menú de compu: Escape lo cierra");
  };
  // 5. Claridad: qué se vende, qué está disponible y de dónde sale cada consulta
  const claridad = async () => {
    const p = await hoja(390, 844); await p.goto(U);
    const h1 = await p.textContent("h1"); ok(["empresas", "clubes", "colegios", "egresados"].every((x) => h1.includes(x)), "Portada: el título nombra a los cuatro públicos", h1);
    const y = await p.$eval(".tapa .boton", (b) => b.getBoundingClientRect().bottom); ok(y <= 568, "Portada: el botón se ve sin bajar en el celular", String(y));
    ok((await p.$$eval(".puertas a", (l) => l.map((a) => a.getAttribute("href")))).some((h) => h.endsWith("ropa-para-colegios/")), "Portada: hay una entrada a Colegios");
    ok((await p.$$eval("header a, footer a", (l) => l.map((a) => a.getAttribute("href")))).some((h) => /colecciones\/$/.test(h)), "Colecciones sigue en el menú y en el pie");
    const grupos = () => p.$$eval(".grupo-estado", (l) => l.filter((g) => g.getClientRects().length).map((g) => `${g.dataset.grupo} ${[...g.querySelectorAll(".tarjeta")].filter((t) => t.getClientRects().length).length} ${g.querySelector("small").textContent}`));
    const total = await p.goto(U + "productos/").then(() => p.evaluate(() => [Object.keys(PRENDAS).length, Object.keys(EXTRAS).length]));
    ok((await grupos()).join() === `disponible ${total[0]} ${total[0]}` && (await p.textContent(".conteo")) === `${total[0]} modelos disponibles`, "Catálogo: arranca solo con los disponibles y la cuenta es la real", (await grupos()).join());
    await p.click(".ver-ideas button"); ok((await grupos()).length === 1 && (await grupos())[0].startsWith("a-confirmar"), "Catálogo: las ideas se ven aparte", (await grupos()).join());
    ok((await p.$$eval(".grupo-estado:not([data-grupo=disponible]) .tarjeta", (l) => l.length && l.every((t) => /A confirmar|Concepto/.test(t.textContent)))), "Catálogo: ninguna idea aparece sin su aviso");
    // Los mismos números en los datos, los contadores, los filtros y las fichas
    await p.goto(U + "productos/"); const mal = [], cuenta = () => p.$$eval(".tarjeta", (l) => l.filter((t) => t.getClientRects().length).length);
    const datos = await p.evaluate(() => { const g = {}; for (const s of document.querySelectorAll(".grupo-estado")) g[s.dataset.grupo] = [...s.querySelectorAll(".tarjeta a")].map((a) => a.pathname); return g; });
    const n = Object.fromEntries(Object.entries(datos).map(([k, v]) => [k, new Set(v).size]));
    const rotulos = await p.evaluate(() => Object.values(EXTRAS).reduce((g, x) => ((g[x.rotulo] = (g[x.rotulo] || 0) + 1), g), {}));
    if (n.disponible !== total[0] || n["a-confirmar"] !== rotulos["A confirmar"] || n.concepto !== rotulos.Concepto || new Set(Object.values(datos).flat()).size !== total[0] + total[1]) mal.push(JSON.stringify([n, rotulos, total]));
    for (const e of ["disponible", "a-confirmar", "concepto", ""]) { let suma = 0; for (const c of await p.$$eval("[name=tipo]", (l) => l.map((i) => i.value).filter(Boolean))) { await p.goto(`${U}productos/?estado=${e}&tipo=${encodeURIComponent(c)}`); suma += await cuenta(); } const debe = e ? n[e] : total[0] + total[1]; if (suma !== debe) mal.push(`${e || "todos"}: ${suma} en vez de ${debe}`); }
    ok(!mal.length, `Catálogo: ${n.disponible} modelos, ${n["a-confirmar"]} ideas y ${n.concepto} conceptos en datos, grupos y filtros`, mal.join(" | "));
    // Con prendas en la lista nada se sale de la pantalla
    for (const w of [390, 375, 320]) { const q = await hoja(w, 700); await q.goto(U); await q.evaluate(() => localStorage.setItem("cb-pedido", JSON.stringify(Object.keys(PRENDAS).slice(0, 12).map((id) => ({ id, color: "Negro", talle: "M", n: 25 }))))); await q.goto(U + "pedido/");
      const r = await q.evaluate(() => { const c = (s) => document.querySelector(s).getBoundingClientRect(), e = c("#enviar"); return { menu: c(".abrir-menu").right, cuenta: c(".cuenta").width, ancho: document.documentElement.scrollWidth, primero: e.width * e.height > 3 * c("#copiar").width * c("#copiar").height && c("#mail").top > e.bottom }; });
      ok(r.menu <= w && r.cuenta > 0 && r.ancho <= w, `Lista con 12 modelos a ${w}px: el botón Menú entra entero`, JSON.stringify(r)); if (w === 390) ok(r.primero, "Pedido: WhatsApp es el botón principal", JSON.stringify(r)); }
    await p.goto(U + "indumentaria-para-empresas/"); ok(await p.$$eval(".tarjeta", (l) => l.length && l.every((t) => t.querySelector("img").offsetWidth === t.offsetWidth)), "Empresas: las fotos ocupan toda la tarjeta en el celular");
    const wa = async (r) => { await p.goto(U + r); return p.$$eval("a[href*='wa.me']", (l) => l.map((a) => decodeURIComponent(a.href))); };
    ok((await wa("ropa-para-colegios/")).some((h) => h.includes('en la web')), "WhatsApp: la consulta dice de qué página viene");
  };
  // 6. Probador 3D: carga los productos, muestra el logo y suma a la misma lista
  const en3d = async () => {
    const p = await hoja(); await p.goto(U + "probador-3d/?producto=bomber"); p.setDefaultTimeout(60000);
    const listo = () => p.waitForFunction(() => document.querySelector("#p3d-carga").hidden, null, { polling: 250 }); await listo();
    ok((await p.$$eval("[data-producto]", (l) => l.length)) === 6, "Probador 3D: seis productos"); ok(/CC BY 4\.0/.test(await p.textContent("#p3d-cred")), "Probador 3D: créditos de los modelos a la vista");
    await p.setInputFiles("#p3d-archivo", path.join(R, "assets/logo-cb.png")); await p.waitForSelector("#p3d-quitar:not([hidden])"); await p.click("#p3d-agregar");
    await p.click("[data-producto=tote]"); await listo(); await p.click("#p3d-agregar");
    await p.goto(U + "pedido/"); const w = decodeURIComponent(await p.$eval("#enviar", (a) => a.href));
    for (const x of ["Campera bomber", "Azul marino: talles a definir x 25", "Técnica: Bordado", "Tote bag"]) ok(w.includes(x), `Probador 3D al pedido: ${x}`, w);
  };
  const con = (n, f) => f().catch((e) => ok(false, n, e.message.split("\n").slice(0, 3).join(" ")));
  await Promise.all([...anchos, con("Colores", colores), con("Pedido", pedido), con("Resto", resto), con("Claridad", claridad), con("Probador 3D", en3d)]);
  ok(!errores.length, "Sin errores de consola ni archivos faltantes", [...new Set(errores)].slice(0, 6).join(" | "));
  console.log(bien.map((x) => "✓ " + x).join("\n")); console.log(fallas.map((x) => "✗ " + x).join("\n") || `\n${bien.length} pruebas, todas bien.`);
  await nav.close(); servidor.close(); process.exitCode = fallas.length ? 1 : 0;
})();
