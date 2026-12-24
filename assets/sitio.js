// Menú, filtros del catálogo, ficha y pedido. El sitio se puede leer completo sin este archivo.
const $ = (s, en = document) => en.querySelector(s);
const $$ = (s, en = document) => [...en.querySelectorAll(s)];
const BASE = document.body.dataset.base;
const ruta = (n, suf = "") => `/custombrand/assets/campana/${n}${suf}.jpg`;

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
// Aparte: cómo se quiere cada modelo (técnica y lugar) y las ideas a consultar.
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let lineas = leer("cb-pedido", []).filter((l) => PRENDAS[l.id] && l.n > 0);
let consultas = leer("cb-consultas", []).filter((id) => EXTRAS[id]);
const prefs = leer("cb-prefs", {});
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
const letra = (t, ancho, max) => Math.min(max, ancho / (Math.max(3, t.length) * 0.78));
function estampar(svg) {
  const t = (equipo.trim() || "Tu equipo").toUpperCase(), grande = svg.classList.contains("grande");
  $("text", svg).setAttribute("font-size", grande ? letra(t, 350, 78) : letra(t, 196, 42));
  ($("textPath", svg) || $("text", svg)).textContent = t;
}
const campoEquipo = $("#equipo");
if (campoEquipo) {
  campoEquipo.value = equipo;
  campoEquipo.addEventListener("input", () => { equipo = campoEquipo.value; try { localStorage.setItem("cb-equipo", equipo); } catch {} $$(".estampa").forEach(estampar); });
  $$(".estampa").forEach(estampar);
}

/* ---------- Portada: el nombre del equipo en las seis espaldas ---------- */
const campoTapa = $("#equipo-tapa");
if (campoTapa) {
  const escribirEspaldas = () => {
    const t = campoTapa.value.trim();
    for (const s of $$(".del-equipo")) { s.textContent = t; s.style.fontSize = Math.min(1.6, 17 / Math.max(1, t.length)) + "cqw"; }
  };
  campoTapa.value = equipo;
  campoTapa.addEventListener("input", () => { equipo = campoTapa.value; try { localStorage.setItem("cb-equipo", equipo); } catch {} escribirEspaldas(); });
  escribirEspaldas();
}

/* ---------- Consultar una idea ---------- */
for (const b of $$("[data-consulta]")) {
  const id = b.dataset.consulta, aviso = $(".aviso", b.closest(".detalle"));
  const hecho = () => { aviso.textContent = "Se agregó al pedido como consulta. "; const a = document.createElement("a"); a.href = BASE + "pedido/"; a.textContent = "Ver mi pedido"; aviso.append(a); };
  b.onclick = () => { if (!consultas.includes(id)) consultas.push(id); guardar(); hecho(); };
}

/* ---------- Filtros ---------- */
const filtros = $(".filtros");
if (filtros) {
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
      const va = (!tipo || t.dataset.cat === tipo) && (!estado || t.dataset.estado === estado) && (!color || fotos[color]) && palabras.every((p) => texto.includes(p));
      t.hidden = !va;
      if (!va) continue;
      n++;
      if (!img) continue;
      img.dataset.n ??= img.getAttribute("src").match(/([\w-]+?)(?:-s)?\.jpg/)[1];
      const foto = color ? fotos[color] : img.dataset.n;
      img.srcset = `${ruta(foto, "-s")} 480w, ${ruta(foto)} 900w`;
      img.src = ruta(foto);
      t.querySelector("a").search = color ? `?color=${encodeURIComponent(color)}` : "";
    }
    const conteo = $(".conteo"); if (conteo) conteo.textContent = n === 1 ? "1 producto" : `${n} productos`;
    const vacio = $(".vacio"); if (vacio) vacio.hidden = n > 0;
    const url = new URLSearchParams([...f].filter(([k, v]) => v || k === "estado"));
    history.replaceState(null, "", url.size ? `?${url}` : location.pathname);
  };
  filtros.oninput = aplicar;
  filtros.onsubmit = (e) => { e.preventDefault(); aplicar(); };
  filtros.onreset = (e) => { e.preventDefault(); filtros.q.value = ""; $$("input[type=radio]", filtros).forEach((r) => (r.checked = r.defaultChecked)); aplicar(); };
  if (location.search || filtros.estado) aplicar();
}

/* ---------- Ficha ---------- */
const ficha = $(".ficha[data-prenda]");
if (ficha) {
  const id = ficha.dataset.prenda, form = $(".armado"), grande = $(".principal img");
  const foto = { src: grande.getAttribute("src"), srcset: grande.getAttribute("srcset"), alt: grande.alt };
  // Volver a la imagen del producto
  const mostrar = () => {
    marco.classList.remove("con-nombre"); $(".estampa", marco)?.remove();
    grande.alt = foto.alt; grande.srcset = foto.srcset; grande.src = foto.src;
  };
  // Prendas con foto lisa: el nombre del equipo se ve estampado en el color elegido
  const modelo = ficha.dataset.modelo, marco = $(".principal");
  const conNombre = () => {
    const nombre = new FormData(form).get("color"), c = Object.keys(COLORS).find((k) => COLORS[k].name === nombre), g = GARMENTS[`${modelo}-${c}`];
    if (!g || !equipo.trim()) return false;
    grande.removeAttribute("srcset"); grande.src = dibujo(`${modelo}-${c}`); grande.alt = `Dibujo de ${form.dataset.nombre} en ${nombre.toLowerCase()} con el nombre ${equipo}`;
    marco.classList.add("con-nombre");
    let s = $(".estampa", marco);
    if (!s) { marco.insertAdjacentHTML("beforeend", '<svg class="estampa" viewBox="0 0 200 50" aria-hidden="true"><text x="100" y="36"></text></svg>'); s = $(".estampa", marco); }
    s.classList.toggle("oscura", c === "crudo");
    // La foto entra completa en un cuadrado: se calcula dónde cae el pecho
    const lado = Math.max(g.w, g.h) / 0.92, x = (g.x * g.w + (lado - g.w) / 2) / lado, y = (g.y * g.h + (lado - g.h) / 2) / lado;
    s.style.left = x * 100 + "%"; s.style.top = y * 100 + "%"; estampar(s);
    return true;
  };
  if (modelo) campoEquipo.addEventListener("input", () => { if (!conNombre()) mostrar(); });
  const elegir = (color) => {
    const r = $$("[name=color]", form).find((x) => x.value === color);
    if (!r) return;
    r.checked = true;
    if (form.elegido) form.elegido.value = color;
  };
  $$("[name=color]", form).forEach((r) => r.type === "radio" && (r.onchange = () => { elegir(r.value); if (!(modelo && conNombre())) mostrar(); }));

  // ?color=Rojo también encuentra "Rojo, blanco y gris"
  const pedido = new URLSearchParams(location.search).get("color");
  if (pedido) {
    // Entre varias, gana la que tiene ese color como principal (el primero del nombre)
    const lugar = (c) => c === pedido ? 0 : c.toLowerCase().split(/, | y /).indexOf(pedido.toLowerCase().replace("azul marino", "marino"));
    const c = $$("[name=color]", form).map((r) => r.value).filter((v) => lugar(v) >= 0).sort((a, b) => lugar(a) - lugar(b))[0];
    if (c) elegir(c);
  }

  if (modelo) conNombre();

  const contar = () => {
    const n = totalDe(id) + $$("[name=talle], [name=total]", form).reduce((a, i) => a + Math.max(0, Math.floor(+i.value || 0)), 0);
    if (n) $(".minimo", form).textContent = `${unidades(n)} de este modelo. ${estadoMinimo(n)}.`;
  };
  form.oninput = contar;
  $$("[data-total]", form).forEach((b) => (b.onclick = () => { form.total.value = b.dataset.total; contar(); }));
  form.onsubmit = (e) => {
    e.preventDefault();
    const datos = new FormData(form), color = datos.get("color"), campos = $$("[name=talle], [name=total]", form);
    let sumadas = 0;
    for (const i of campos) {
      const n = Math.min(9999, Math.max(0, Math.floor(+i.value || 0)));
      if (!n) continue;
      const talle = i.dataset.talle || "A definir";
      const l = lineas.find((x) => x.id === id && x.color === color && x.talle === talle);
      l ? (l.n += n) : lineas.push({ id, color, talle, n });
      sumadas += n; i.value = "";
    }
    const aviso = $(".aviso", form);
    aviso.classList.toggle("error", !sumadas);
    if (!sumadas) { aviso.textContent = "Escribí cuántas unidades querés: por talle o el total."; campos[0].focus(); return; }
    prefs[id] = { tec: datos.get("tec"), zonas: datos.getAll("zona") };
    guardar(); contar();
    aviso.textContent = `Agregamos ${unidades(sumadas)}. `;
    const ver = document.createElement("a"); ver.href = BASE + "pedido/"; ver.textContent = "Ver mi pedido";
    aviso.append(ver);
  };
  contar();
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
      for (const c of coloresDe(id)) m.push(`${c}: ${lineas.filter((l) => l.id === id && l.color === c).map((l) => `${l.talle === "A definir" ? "talles a definir" : l.talle} x ${l.n}`).join(", ")}`);
      const p = prefs[id];
      if (p?.tec) m.push(`Técnica: ${p.tec}`);
      if (p?.zonas?.length) m.push(`Logo en: ${p.zonas.join(", ")}`);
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
      img.src = ruta(p.colores[coloresDe(id)[0]] || p.foto, "-s"); img.alt = "";
      a.href = BASE + p.url; h.append(a); est.dataset.estado = id; info.append(h, est);
      for (const l of lineas.filter((x) => x.id === id)) {
        const fila = crear("div", "", "fila"), lab = crear("label"), n = crear("input"), x = crear("button", "Quitar", "enlace");
        const talle = l.talle === "A definir" ? "talles a definir" : `talle ${l.talle === "Único" ? "único" : l.talle}`;
        n.type = "number"; n.min = 1; n.max = 9999; n.inputMode = "numeric"; n.value = l.n; n.autocomplete = "off";
        n.oninput = (e) => { e.stopPropagation(); const v = Math.floor(+n.value); if (v > 0) { l.n = Math.min(9999, v); actualizar(); } };
        n.onblur = () => (n.value = l.n);
        lab.append(crear("span", `${l.color}, ${talle}`), n);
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
      art.append(crear("span", "", "sin-foto"), info); lista.append(art);
    }
    actualizar();
  }
  form.oninput = actualizar;
  form.onsubmit = (e) => e.preventDefault();
  const aviso = $(".revisar .aviso");
  $("#enviar").addEventListener("click", () => (aviso.textContent = "Abrimos WhatsApp con tu pedido. Falta que toques Enviar."));
  $("#copiar").onclick = async () => {
    try { await navigator.clipboard.writeText(mensaje()); aviso.textContent = "Copiamos el pedido."; }
    catch { getSelection().selectAllChildren($("#vista")); aviso.textContent = "Seleccionamos el texto para que lo copies."; }
  };
  dibujar();
}
