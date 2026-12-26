// Menú, filtros del catálogo, ficha y pedido. El sitio se puede leer completo sin este archivo.
const $ = (s, en = document) => en.querySelector(s);
const $$ = (s, en = document) => [...en.querySelectorAll(s)];
const BASE = document.body.dataset.base;
const ruta = (n, suf = "") => `/custombrand/assets/campana/${n}${suf}.webp`;

/* ---------- Menú del teléfono ---------- */
const abrir = $(".abrir-menu"), menu = $("#menu");
const ponerMenu = (si) => { menu.classList.toggle("abierto", si); document.body.classList.toggle("menu-abierto", si); abrir.setAttribute("aria-expanded", si); abrir.textContent = si ? "Cerrar" : "Menú"; };
matchMedia("(min-width: 1101px)").onchange = () => ponerMenu(false);
// Submenús: se cierran al tocar afuera, con Escape o al salir con el teclado
const abiertos = () => $$("details[open]", menu);
addEventListener("click", (e) => { if (!e.target.closest("#menu details")) abiertos().forEach((d) => (d.open = false)); });
menu.addEventListener("focusout", (e) => { const d = e.target.closest("details"); if (d && e.relatedTarget && !d.contains(e.relatedTarget)) d.open = false; });
addEventListener("keydown", (e) => { const d = abiertos()[0]; if (e.key === "Escape" && d) { d.open = false; $("summary", d).focus(); e.stopImmediatePropagation(); } });
abrir.onclick = () => ponerMenu(!menu.classList.contains("abierto"));
addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("abierto")) { ponerMenu(false); abrir.focus(); } });

/* ---------- Pedido guardado en este navegador ---------- */
// Cada línea: { id, color, talle, n }
// Aparte: cómo se quiere cada modelo en cada color (técnica, lugar y nombre) y las ideas a consultar.
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let lineas = leer("cb-pedido", []).filter((l) => PRENDAS[l.id] && l.n > 0);
let consultas = leer("cb-consultas", []).filter((id) => EXTRAS[id]);
const prefs = leer("cb-prefs", {});
// Los pedidos guardados antes tenían una sola preferencia por modelo
const prefDe = (id, color) => prefs[`${id}|${color}`] || prefs[id] || {};
const totalDe = (id) => lineas.filter((l) => !id || l.id === id).reduce((a, l) => a + l.n, 0);
const unidades = (n) => (n === 1 ? "1 unidad" : `${n} unidades`);
const estadoMinimo = (n) => (n >= MINIMO ? "Llega al mínimo" : MINIMO - n === 1 ? "Falta 1 para el mínimo" : `Faltan ${MINIMO - n} para el mínimo`);
function guardar() {
  escribir("cb-pedido", lineas); escribir("cb-consultas", consultas); escribir("cb-prefs", prefs);
  const n = new Set(lineas.map((l) => l.id)).size + consultas.length; // modelos, no unidades
  $$(".cuenta").forEach((c) => { c.hidden = !n; c.textContent = n; });
}
guardar();

/* ---------- El nombre del equipo, estampado en las prendas ---------- */
// Se escribe una vez y queda guardado en este navegador para todo el sitio.
let equipo = "";
try { equipo = localStorage.getItem("cb-equipo") || ""; } catch {}
const guardarEquipo = (v) => { equipo = v; try { localStorage.setItem("cb-equipo", v); } catch {} };

/* ---------- Portada: el nombre del equipo en las seis espaldas ---------- */
const campoTapa = $("#equipo-tapa");
if (campoTapa) {
  const escribirEspaldas = () => {
    const t = campoTapa.value.trim();
    for (const s of $$(".del-equipo")) { s.textContent = t; s.style.fontSize = Math.min(2, 17 / Math.max(1, t.length)) + "cqw"; }
  };
  campoTapa.value = equipo;
  campoTapa.addEventListener("input", () => { guardarEquipo(campoTapa.value); escribirEspaldas(); });
  escribirEspaldas();
}

/* ---------- Consultar una idea ---------- */
for (const b of $$("[data-consulta]")) {
  const id = b.dataset.consulta, aviso = $(".aviso", b.closest(".detalle"));
  const hecho = () => { aviso.textContent = "Se agregó a tu lista como consulta. "; const a = document.createElement("a"); a.href = BASE + "pedido/"; a.textContent = "Ver la lista"; aviso.append(a); };
  b.onclick = () => { if (!consultas.includes(id)) consultas.push(id); guardar(); hecho(); };
}

/* ---------- Filtros ---------- */
const filtros = $(".filtros");
if (filtros) {
  const vieneABuscar = location.hash === "#buscar"; // aplicar() reescribe la dirección
  filtros.hidden = false;
  if (matchMedia("(max-width: 899px)").matches) $(".filtrar").open = false; // en el teléfono las prendas van primero
  const q = new URLSearchParams(location.search);
  if (q.get("q")) filtros.q.value = q.get("q");
  for (const k of ["tipo", "color", "estado"]) { if (!q.has(k)) continue; const r = $$(`[name=${k}]`, filtros).find((x) => x.value === q.get(k)); if (r) r.checked = true; }
  // Al buscar se mira todo el catálogo, no solo lo disponible
  if (q.get("q") && !q.has("estado") && filtros.estado) filtros.estado.value = "";
  const limpio = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const aplicar = () => {
    const f = new FormData(filtros), tipo = f.get("tipo"), color = f.get("color"), estado = f.get("estado");
    // Sin la "s" final, así "camperas" también encuentra "campera"
    const palabras = limpio(f.get("q")).split(/\s+/).filter(Boolean).map((p) => p.replace(/s$/, ""));
    let n = 0;
    for (const t of $$(".tarjeta", filtros.closest(".listado") || document)) {
      const fotos = JSON.parse(t.dataset.fotos), texto = limpio(t.dataset.txt), img = $("img", t);
      const va = (!tipo || t.dataset.cat === tipo) && (!estado || t.dataset.estado === estado) && (!color || color in fotos) && palabras.every((p) => texto.includes(p));
      t.hidden = !va;
      if (!va) continue;
      n++;
      if (!img) continue;
      img.dataset.n ??= img.getAttribute("src").match(/([\w-]+?)(?:-s)?\.webp/)[1];
      const foto = (color && fotos[color]) || img.dataset.n;
      // Si no hay imagen en ese color, se dice en vez de aparentar que la hay
      let nota = $(".otro-color", t);
      if (color && !fotos[color] && t.dataset.base) { if (!nota) { nota = document.createElement("p"); nota.className = "otro-color"; t.append(nota); } nota.textContent = `Imagen en ${t.dataset.base}`; }
      else nota?.remove();
      img.srcset = `${ruta(foto, "-s")} 480w, ${ruta(foto)} 900w`;
      img.src = ruta(foto);
      t.querySelector("a").search = color ? `?color=${encodeURIComponent(color)}` : "";
    }
    // Cada grupo (disponibles, ideas, conceptos) se esconde si no le queda ninguno
    for (const g of $$(".grupo-estado")) { const quedan = $$(".tarjeta", g).filter((t) => !t.hidden).length; g.hidden = !quedan; $("h2 small", g).textContent = quedan; }
    const cosa = { disponible: ["modelo disponible", "modelos disponibles"], "a-confirmar": ["idea para consultar", "ideas para consultar"], concepto: ["concepto en desarrollo", "conceptos en desarrollo"] }[estado] || ["resultado, con ideas incluidas", "resultados, con ideas incluidas"];
    const conteo = $(".conteo"); if (conteo) conteo.textContent = `${n} ${cosa[n === 1 ? 0 : 1]}`;
    const masIdeas = $(".ver-ideas"); if (masIdeas) masIdeas.hidden = estado !== "disponible";
    const vacio = $(".vacio"); if (vacio) vacio.hidden = n > 0;
    const puestos = [f.get("q"), tipo, color, estado && estado !== "disponible"].filter(Boolean).length;
    $(".filtrar summary").textContent = puestos ? `Filtros (${puestos})` : "Filtros";
    const ver = $(".ver-resultados"); if (ver) ver.textContent = n === 1 ? "Ver 1 producto" : `Ver ${n} productos`;
    const url = new URLSearchParams([...f].filter(([k, v]) => v || k === "estado"));
    history.replaceState(null, "", url.size ? `?${url}` : location.pathname);
  };
  filtros.oninput = aplicar;
  filtros.onsubmit = (e) => { e.preventDefault(); aplicar(); };
  filtros.onreset = (e) => { e.preventDefault(); filtros.q.value = ""; $$("input[type=radio]", filtros).forEach((r) => (r.checked = r.defaultChecked)); aplicar(); };
  const verIdeas = $(".ver-ideas button");
  if (verIdeas) verIdeas.onclick = () => { $("[name=estado][value='a-confirmar']", filtros).checked = true; aplicar(); $(".conteo").scrollIntoView({ block: "start" }); };
  if (location.search || filtros.estado) aplicar();
  $(".ver-resultados").onclick = () => { $(".filtrar").open = false; $(".conteo").scrollIntoView({ block: "start" }); };
  // El enlace "Buscar" abre los filtros y deja el cursor en el campo
  const buscar = () => { $(".filtrar").open = true; filtros.q.focus(); filtros.q.scrollIntoView({ block: "center" }); };
  $$('a[href$="#buscar"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); ponerMenu(false); buscar(); }));
  if (vieneABuscar) buscar();
}

/* ---------- Ampliar la imagen ---------- */
const marcos = $$(".galeria figure");
if (marcos.length && window.HTMLDialogElement) {
  const visor = document.createElement("dialog"), cerrar = document.createElement("button"), hoja = document.createElement("button"), vista = document.createElement("img");
  visor.className = "visor"; visor.setAttribute("aria-label", "Imagen ampliada");
  cerrar.type = hoja.type = "button"; cerrar.className = "boton claro cerrar"; cerrar.textContent = "Cerrar"; hoja.className = "hoja";
  hoja.append(vista); visor.append(cerrar, hoja); document.body.append(visor);
  const acercar = (si) => { visor.classList.toggle("cerca", si); hoja.setAttribute("aria-label", si ? "Alejar la imagen" : "Acercar la imagen"); if (si) hoja.scrollTo((hoja.scrollWidth - hoja.clientWidth) / 2, (hoja.scrollHeight - hoja.clientHeight) / 3); };
  hoja.onclick = () => acercar(!visor.classList.contains("cerca"));
  cerrar.onclick = () => visor.close();
  for (const m of marcos) {
    const b = document.createElement("button"), i = $("img", m);
    b.type = "button"; b.className = "ampliar"; b.textContent = "Ampliar"; b.setAttribute("aria-label", `Ampliar: ${i.alt}`);
    b.onclick = () => { vista.src = i.getAttribute("src"); vista.alt = i.alt; visor.showModal(); acercar(false); cerrar.focus(); };
    m.append(b);
  }
}

/* ---------- Ficha ---------- */
const ficha = $(".ficha[data-prenda]");
if (ficha) {
  const id = ficha.dataset.prenda, form = $(".armado"), grande = $(".principal img"), marco = $(".principal"), leyenda = $(".leyenda");
  const nombre = form.dataset.nombre, base = PRENDAS[id].base, radios = $$("[name=color]", form).filter((r) => r.type === "radio");
  const campoEquipo = $("#equipo"), campos = $$("[name=talle], [name=total]", form);
  const valor = (i) => Math.min(9999, Math.max(0, Math.floor(+i.value || 0)));
  const colorElegido = () => new FormData(form).get("color");

  // El nombre del equipo, sobre la imagen que se está viendo
  const estampar = () => {
    let s = $(".estampa", marco);
    if (!equipo.trim()) return s?.remove();
    if (!s) { marco.insertAdjacentHTML("beforeend", '<svg class="estampa" viewBox="0 0 200 50" aria-hidden="true"><text x="100" y="36"></text></svg>'); s = $(".estampa", marco); }
    const [x, y, w] = marco.dataset.estampa.split(" "), t = equipo.trim().toUpperCase();
    s.style.cssText = `left:${x}%;top:${y}%;width:${w}%`;
    s.classList.toggle("oscura", /^(Crudo|Blanco|Gris|Verde)$/.test(marco.dataset.visto));
    $("text", s).textContent = t; $("text", s).setAttribute("font-size", Math.min(42, 196 / (Math.max(3, t.length) * 0.78)));
  };

  // La imagen siempre dice de qué color es. Si no hay una del color elegido, se avisa.
  const mostrar = () => {
    const color = colorElegido(), r = radios.find((x) => x.checked), conNombre = campoEquipo && equipo.trim(), foto = (r?.dataset.imagen || PRENDAS[id].foto).replace(/^p-/, conNombre ? "liso-" : "p-");
    if (r) {
      const hay = Boolean(r.dataset.imagen), visto = hay ? color : base;
      if (grande.getAttribute("src") !== ruta(foto)) { grande.srcset = `${ruta(foto, "-s")} 480w, ${ruta(foto)} 900w`; grande.src = ruta(foto); }
      grande.alt = `${nombre} en ${visto.toLowerCase()}`;
      $(".ampliar", marco)?.setAttribute("aria-label", `Ampliar: ${grande.alt}`);
      leyenda.textContent = !hay ? `Todavía no tenemos imagen en ${color.toLowerCase()}. Esta es en ${base.toLowerCase()}.`
        : `Imagen ilustrativa en ${color.toLowerCase()}, con ${conNombre ? "tu nombre como ejemplo" : "un diseño de ejemplo"}. El producto final puede variar.`;
      leyenda.classList.toggle("falta", !hay);
      marco.dataset.visto = visto; form.elegido.value = color;
    }
    if (campoEquipo) estampar();
  };

  /* Lo elegido: se ve en la página y es lo mismo que viaja en el mensaje */
  const eleccion = () => {
    const d = new FormData(form), zonas = d.getAll("zona"), color = d.get("color");
    const cant = campos.filter(valor).map((i) => (i.dataset.talle ? `${i.dataset.talle} x ${valor(i)}` : `${valor(i)} con talles a definir`));
    const total = campos.reduce((a, i) => a + valor(i), 0);
    return [["Producto", nombre], ["Color", color], ["Técnica", d.get("tec") === "No sé, recomendame" ? "A recomendar" : d.get("tec")], ["Logo en", zonas.join(", ") || "A definir"],
      ...(campoEquipo && equipo.trim() ? [["Nombre", equipo.trim()]] : []), ["Cantidad", cant.length ? `${cant.join(", ")}${cant.length > 1 ? ` (${unidades(total)})` : ""}` : "A definir"]];
  };
  const actualizar = () => {
    const filas = eleccion(), dl = $(".eleccion dl");
    dl.textContent = "";
    for (const [k, v] of filas) { const g = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = k; dd.textContent = v; g.append(dt, dd); dl.append(g); }
    $(".eleccion").hidden = !campos.some(valor) && !(campoEquipo && equipo.trim());
    $("#wa-ficha").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(["Hola CustomBrand, quiero pedir un presupuesto:", "", ...filas.map(([k, v]) => `${k}: ${v}`)].join("\n"))}`;
    const n = totalDe(id) + campos.reduce((a, i) => a + valor(i), 0);
    if (n) $(".total", form).nextElementSibling.textContent = `${unidades(n)} de este modelo. ${estadoMinimo(n)}.`;
  };

  // ?color=Rojo también encuentra "Rojo, blanco y gris"
  const pedido = new URLSearchParams(location.search).get("color");
  if (pedido) {
    // Entre varias, gana la que tiene ese color como principal (el primero del nombre)
    const lugar = (c) => c === pedido ? 0 : c.toLowerCase().split(/, | y /).indexOf(pedido.toLowerCase().replace("azul marino", "marino"));
    const r = radios.filter((x) => lugar(x.value) >= 0).sort((a, b) => lugar(a.value) - lugar(b.value))[0];
    if (r) r.checked = true;
  }
  for (const r of radios) r.onchange = () => {
    const url = new URL(location); url.searchParams.set("color", r.value); history.replaceState(null, "", url);
    mostrar();
  };
  if (campoEquipo) { campoEquipo.value = equipo; campoEquipo.addEventListener("input", () => { guardarEquipo(campoEquipo.value); mostrar(); actualizar(); }); }
  form.oninput = actualizar;
  $$("[data-total]", form).forEach((b) => (b.onclick = () => { form.total.value = b.dataset.total; actualizar(); }));
  // Al volver atrás, el navegador puede recordar otro color
  addEventListener("pageshow", () => { mostrar(); actualizar(); });
  mostrar(); actualizar();

  form.onsubmit = (e) => {
    e.preventDefault();
    const datos = new FormData(form), color = datos.get("color");
    let sumadas = 0;
    for (const i of campos) {
      const n = valor(i);
      if (!n) continue;
      const talle = i.dataset.talle || "A definir";
      const l = lineas.find((x) => x.id === id && x.color === color && x.talle === talle);
      l ? (l.n = Math.min(9999, l.n + n)) : lineas.push({ id, color, talle, n });
      sumadas += n;
    }
    const aviso = $(".aviso", form);
    aviso.classList.toggle("error", !sumadas);
    if (!sumadas) { aviso.textContent = "Falta la cantidad: escribila por talle o poné el total."; form.total.focus(); return; }
    prefs[`${id}|${color}`] = { tec: datos.get("tec"), zonas: datos.getAll("zona"), equipo: campoEquipo ? equipo.trim() : "" };
    campos.forEach((i) => (i.value = ""));
    guardar(); actualizar();
    aviso.textContent = `Agregamos ${unidades(sumadas)} en ${color === "A definir" ? "color a definir" : color.toLowerCase()}. Podés sumar otro color o `;
    const ver = document.createElement("a"); ver.href = BASE + "pedido/"; ver.textContent = "ver la lista";
    aviso.append(ver, ".");
  };
}

/* ---------- Página del pedido ---------- */
const form = $(".pedido");
if (form) {
  form.hidden = false;
  const crear = (t, txt, cl) => { const e = document.createElement(t); if (txt) e.textContent = txt; if (cl) e.className = cl; return e; };
  const modelos = () => [...new Set(lineas.map((l) => l.id))];
  const coloresDe = (id) => [...new Set(lineas.filter((l) => l.id === id).map((l) => l.color))];
  const campo = (k) => form.elements[k];
  const coleccion = new URLSearchParams(location.search).get("coleccion");
  if (coleccion && !campo("notas").value) campo("notas").value = `Me interesa la colección ${coleccion} (concepto), con los colores de mi grupo.`;

  function mensaje() {
    const v = (k) => (campo(k).value || "").trim();
    const m = [`Hola CustomBrand${v("nombre") ? `, soy ${v("nombre")}` : ""}${v("organizacion") ? ` de ${v("organizacion")}` : ""}. Quiero un presupuesto.`];
    if (v("uso")) m.push(`Es para: ${v("uso")}.`);
    for (const id of modelos()) {
      m.push("", `*${PRENDAS[id].nombre}* (${totalDe(id)})`);
      const como = (c) => { const p = prefDe(id, c); return [p.tec && `Técnica: ${p.tec === "No sé, recomendame" ? "a recomendar" : p.tec}`, p.zonas && `Logo en: ${p.zonas.join(", ") || "a definir"}`, p.equipo && `Nombre: ${p.equipo}`].filter(Boolean); };
      const cs = coloresDe(id), iguales = cs.every((c) => como(c).join() === como(cs[0]).join());
      for (const c of cs) { m.push(`${c === "A definir" ? "Color a definir" : c}: ${lineas.filter((l) => l.id === id && l.color === c).map((l) => `${l.talle === "A definir" ? "talles a definir" : l.talle} x ${l.n}`).join(", ")}`); if (!iguales) m.push(...como(c).map((x) => `  ${x}`)); }
      if (iguales) m.push(...como(cs[0]));
    }
    if (consultas.length) { m.push("", "Para consultar:"); for (const id of consultas) m.push(`- ${EXTRAS[id].nombre} [${EXTRAS[id].rotulo.toUpperCase()}]`); }
    if (v("idea")) m.push("", `La idea: ${v("idea")}`);
    if (v("fecha")) m.push("", `Lo necesito para el ${v("fecha").split("-").reverse().join("/")}.`);
    if (v("notas")) m.push("", v("notas"));
    return m.join("\n");
  }

  function actualizar() {
    guardar();
    const cortos = modelos().filter((id) => totalDe(id) < MINIMO);
    $(".resumen").textContent = lineas.length ? `${unidades(totalDe())} en ${modelos().length === 1 ? "1 modelo" : `${modelos().length} modelos`}.` + (cortos.length ? ` ${cortos.length === 1 ? "Hay un modelo que no llega" : `Hay ${cortos.length} modelos que no llegan`} a ${MINIMO} unidades. Podés consultar igual.` : "") : "";
    for (const id of modelos()) { const e = $(`[data-estado="${id}"]`, form); if (e) e.textContent = `${unidades(totalDe(id))}. ${estadoMinimo(totalDe(id))}`; }
    const t = mensaje();
    $("#vista").textContent = t;
    $("#enviar").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
    $("#mail").href = `mailto:${EMAIL}?subject=${encodeURIComponent("Pedido de presupuesto")}&body=${encodeURIComponent(t)}`;
  }

  function dibujar() {
    $(".pedido-vacio").hidden = lineas.length + consultas.length > 0;
    const lista = $(".lineas"); lista.textContent = "";
    for (const id of modelos()) {
      const p = PRENDAS[id], art = crear("article"), img = new Image(72, 90), info = crear("div"), h = crear("h3"), a = crear("a", p.nombre), est = crear("p", "", "minimo");
      img.src = ruta(coloresDe(id).map((c) => p.colores[c]).find(Boolean) || p.foto, "-s"); img.alt = ""; // el color va escrito al lado
      a.href = BASE + p.url; h.append(a); est.dataset.estado = id; info.append(h, est);
      for (const l of lineas.filter((x) => x.id === id)) {
        const fila = crear("div", "", "fila"), lab = crear("label"), n = crear("input"), x = crear("button", "Quitar", "enlace");
        const talle = l.talle === "A definir" ? "talles a definir" : `talle ${l.talle === "Único" ? "único" : l.talle}`;
        n.type = "number"; n.min = 1; n.max = 9999; n.inputMode = "numeric"; n.value = l.n; n.autocomplete = "off";
        n.oninput = (e) => { e.stopPropagation(); const v = Math.floor(+n.value); if (v > 0) { l.n = Math.min(9999, v); actualizar(); } };
        n.onblur = () => (n.value = l.n);
        lab.append(crear("span", `${l.color === "A definir" ? "Color a definir" : l.color}, ${talle}`), n);
        x.type = "button"; x.setAttribute("aria-label", `Quitar ${p.nombre}, ${l.color}, ${talle}`);
        x.onclick = () => { lineas = lineas.filter((y) => y !== l); dibujar(); };
        fila.append(lab, x); info.append(fila);
      }
      art.append(img, info); lista.append(art);
    }
    for (const id of consultas) {
      const p = EXTRAS[id], art = crear("article"), info = crear("div"), h = crear("h3"), a = crear("a", p.nombre), x = crear("button", "Quitar", "enlace");
      a.href = BASE + p.url; h.append(a);
      x.type = "button"; x.setAttribute("aria-label", `Quitar ${p.nombre}`);
      x.onclick = () => { consultas = consultas.filter((y) => y !== id); dibujar(); };
      info.append(crear("span", p.rotulo, "rotulo"), h, x);
      art.append(crear("span", "Idea", "sin-foto"), info); lista.append(art);
    }
    actualizar();
  }
  // Lo escrito se conserva mientras la pestaña esté abierta: recargar o volver atrás no lo borra
  const DATOS = ["idea", "nombre", "uso", "organizacion", "fecha", "notas"];
  try { const g = JSON.parse(sessionStorage.getItem("cb-datos")) || {}; for (const k of DATOS) if (g[k] && !campo(k).value) campo(k).value = g[k]; } catch {}
  const aviso = $(".revisar .aviso");
  const marcar = (c, texto) => { const e = $(`#error-${c.name}`); e.textContent = texto; c.setAttribute("aria-invalid", Boolean(texto)); };
  const faltas = () => [
    [campo("idea"), !lineas.length && !consultas.length && !campo("idea").value.trim() && "Agregá un producto o contanos la idea en una línea."],
    [campo("nombre"), !campo("nombre").value.trim() && "Escribí tu nombre."],
  ];
  // Recién después del primer intento se corrige mientras se escribe
  let intento = false;
  const validar = (e) => {
    intento = true;
    const f = faltas(); f.forEach(([c, t]) => marcar(c, t || ""));
    const mal = f.filter(([, t]) => t);
    aviso.classList.toggle("error", mal.length > 0);
    if (mal.length) { e.preventDefault(); aviso.textContent = mal.length === 1 ? "Falta un dato para poder enviarlo." : `Faltan ${mal.length} datos para poder enviarlo.`; mal[0][0].focus(); }
    return !mal.length;
  };
  form.oninput = () => {
    try { sessionStorage.setItem("cb-datos", JSON.stringify(Object.fromEntries(DATOS.map((k) => [k, campo(k).value])))); } catch {}
    if (intento) { const f = faltas(); f.forEach(([c, t]) => marcar(c, t || "")); if (!f.some(([, t]) => t)) { aviso.textContent = ""; aviso.classList.remove("error"); } }
    actualizar();
  };
  form.onsubmit = (e) => e.preventDefault();
  $("#enviar").addEventListener("click", (e) => { if (validar(e)) aviso.textContent = "Abrimos WhatsApp con tu pedido de presupuesto. Falta que toques Enviar."; });
  $("#mail").addEventListener("click", validar);
  $("#copiar").onclick = async (e) => {
    if (!validar(e)) return;
    try { await navigator.clipboard.writeText(mensaje()); aviso.textContent = "Copiamos el mensaje."; }
    catch { getSelection().selectAllChildren($("#vista")); aviso.textContent = "Seleccionamos el texto para que lo copies."; }
  };
  dibujar();
}

/* En el celular, el WhatsApp fijo aparece después de la primera pantalla para no tapar los botones */
(() => {
  const fijo = document.querySelector(".wa-fijo");
  if (!fijo) return;
  const ver = () => fijo.classList.toggle("espera", scrollY < innerHeight * 0.6);
  ver();
  addEventListener("scroll", ver, { passive: true });
})();
