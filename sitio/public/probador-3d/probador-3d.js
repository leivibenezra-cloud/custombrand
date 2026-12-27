// Probador 3D. Usa PRENDAS, EXTRAS, BASE, lineas, consultas, prefs y guardar() de prendas.js y sitio.js.
const $id = (id) => document.getElementById("p3d-" + id);
const LISTA = PROBADOR_3D.filter((p) => (p.prenda ? PRENDAS[p.prenda] : EXTRAS[p.idea]));
const dato = (p) => (p.prenda ? PRENDAS[p.prenda] : EXTRAS[p.idea]);
const elegido = Object.fromEntries(LISTA.map((p) => [p.modelo, Object.keys(p.colores)[0]]));
const estado = { p: LISTA[0], logo: null, original: null, texto: "", tam: 1, mono: false };
const q = new URLSearchParams(location.search).get("producto");
estado.p = LISTA.find((p) => p.modelo === q || p.prenda === q || p.idea === q) || estado.p;
const escena = $id("escena"), carga = $id("carga"), nota = document.getElementById("stageNote");
let motor = null;

/* ---------- Dibujar ---------- */
const marca = () => ({
  logo: estado.logo || PROBADOR_3D_LOGO, mono: estado.mono || !estado.logo, name: estado.texto, scale: estado.tam,
  colors: { [estado.p.modelo]: estado.p.colores[elegido[estado.p.modelo]] },
});
async function mostrar(mismaVista) {
  if (!motor) return;
  if (!mismaVista) carga.hidden = false;
  carga.textContent = "Cargando el modelo…";
  try { if (await motor.show(estado.p.modelo, marca(), mismaVista)) carga.hidden = true; }
  catch (e) { console.error(e); carga.hidden = false; carga.textContent = "No pudimos cargar el modelo. Recargá la página."; }
}
function controles() {
  const p = estado.p, color = elegido[p.modelo];
  for (const b of document.querySelectorAll("[data-producto]")) b.setAttribute("aria-pressed", b.dataset.producto === p.modelo);
  $id("color").textContent = color.toLowerCase();
  const caja = $id("colores"); caja.textContent = "";
  for (const [nombre, hex] of Object.entries(p.colores)) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "swatch"; b.style.setProperty("--c", hex);
    b.setAttribute("aria-label", nombre); b.setAttribute("aria-pressed", nombre === color);
    b.onclick = () => { elegido[p.modelo] = nombre; controles(); [...$id("colores").children].find((x) => x.getAttribute("aria-label") === nombre).focus(); mostrar(true); };
    caja.append(b);
  }
  $id("nota-color").hidden = !p.muestra;
  $id("cant-campo").hidden = !p.prenda; $id("cant-campo").style.display = p.prenda ? "" : "none";
  $id("agregar").textContent = p.prenda ? "Agregar al presupuesto" : "Consultar este producto";
  $id("ficha").href = BASE + dato(p).url;
  $id("aviso").textContent = "";
  nota.textContent = estado.logo ? "Arrastrá para girar." : "Este es nuestro logo. Probá con el tuyo.";
}
for (const p of LISTA) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.dataset.producto = p.modelo; b.textContent = p.corto;
  b.onclick = () => { estado.p = p; controles(); mostrar(); };
  $id("productos").append(b);
}

/* ---------- Logo: todo pasa en el navegador ---------- */
const avisoArchivo = (t, mal) => { $id("aviso-archivo").textContent = t; $id("aviso-archivo").style.color = mal ? "var(--error)" : ""; };
function preparar() {
  const i = estado.original;
  if (!i) return;
  const w = i.naturalWidth || 600, h = i.naturalHeight || 600, k = Math.min(estado.svg ? 9 : 1, 1500 / Math.max(w, h));
  const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  const x = c.getContext("2d"); x.drawImage(i, 0, 0, c.width, c.height);
  if ($id("blanco").checked) {
    const px = x.getImageData(0, 0, c.width, c.height), d = px.data;
    for (let n = 0; n < d.length; n += 4) { const m = Math.min(d[n], d[n + 1], d[n + 2]); if (m > 215) d[n + 3] *= Math.max(0, (245 - m) / 30); }
    x.putImageData(px, 0, 0);
  }
  estado.logo = c.toDataURL("image/png");
}
$id("archivo").onchange = (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f) return;
  if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(f.type)) return avisoArchivo("Ese formato no sirve. Probá con PNG, JPG, WEBP o SVG.", true);
  const lector = new FileReader();
  lector.onload = () => {
    const i = new Image();
    i.onload = () => {
      estado.original = i; estado.svg = f.type === "image/svg+xml";
      $id("blanco").checked = f.type === "image/jpeg"; // los JPG nunca tienen transparencia
      preparar(); $id("quitar").hidden = false; avisoArchivo("Listo. Tu archivo no sale de tu dispositivo."); controles(); mostrar(true);
    };
    i.onerror = () => avisoArchivo("No pudimos abrir esa imagen. Probá con otro archivo.", true);
    i.src = lector.result;
  };
  lector.readAsDataURL(f);
};
$id("quitar").onclick = () => { estado.original = estado.logo = null; $id("quitar").hidden = true; avisoArchivo("Tu archivo no sale de tu dispositivo."); controles(); mostrar(true); $id("archivo").focus(); };
$id("blanco").onchange = () => { preparar(); mostrar(true); };
$id("mono").onchange = (e) => { estado.mono = e.target.checked; mostrar(true); };
let espera; const luego = () => { clearTimeout(espera); espera = setTimeout(() => mostrar(true), 200); };
$id("tam").oninput = (e) => { estado.tam = e.target.value / 100; luego(); };
$id("texto").oninput = (e) => { estado.texto = e.target.value; luego(); };

/* ---------- Al presupuesto: la misma lista que usa el resto del sitio ---------- */
$id("agregar").onclick = () => {
  const p = estado.p, aviso = $id("aviso"), decir = (t, mal) => { aviso.classList.toggle("error", Boolean(mal)); aviso.textContent = t; };
  if (p.prenda) {
    const n = Math.min(9999, Math.floor(+$id("cant").value || 0));
    if (n < 1) { decir("Falta la cantidad.", true); return $id("cant").focus(); }
    const color = elegido[p.modelo] + (p.muestra ? " (a confirmar)" : ""), talle = "A definir";
    const l = lineas.find((x) => x.id === p.prenda && x.color === color && x.talle === talle);
    l ? (l.n = Math.min(9999, l.n + n)) : lineas.push({ id: p.prenda, color, talle, n });
    const k = `${p.prenda}|${color}`, texto = estado.texto.trim();
    prefs[k] = { tec: p.tec || "No sé, recomendame", zonas: [p.zona], ...prefs[k], ...(texto ? { equipo: texto } : {}) };
    guardar(); decir(`Agregamos ${unidades(n)}. `);
  } else {
    if (!consultas.includes(p.idea)) consultas.push(p.idea);
    guardar(); decir("Se agregó a tu lista como consulta. ");
  }
  const a = document.createElement("a"); a.href = BASE + "pedido/"; a.textContent = "Ver la lista"; aviso.append(a);
};

/* ---------- Vista y descarga ---------- */
const listo = () => motor && carga.hidden;
for (const b of document.querySelectorAll("[data-vista]")) b.onclick = () => { if (listo()) { motor.spin(false); motor.go(b.dataset.vista); } };
$id("girar").onclick = () => { if (listo()) motor.spin($id("girar").getAttribute("aria-pressed") !== "true"); };
escena.addEventListener("cb3d-spin", (e) => $id("girar").setAttribute("aria-pressed", e.detail));
$id("bajar").onclick = async () => {
  if (!listo()) return;
  const a = document.createElement("a"); a.href = URL.createObjectURL(await motor.snapshot());
  a.download = `custombrand-${estado.p.corto.toLowerCase().replace(/\s+/g, "-")}-3d.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};

controles();
try {
  const m = await import("./engine3d.js"); m.mount(escena); motor = m;
  const c = LISTA.map((p) => m.CREDIT[p.modelo]).filter(Boolean);
  $id("cred").append("Modelos 3D: ", ...c.flatMap(([t, u], i) => { const a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.textContent = t; return i ? [" · ", a] : [a]; }));
  mostrar();
} catch (e) { console.error(e); carga.innerHTML = 'Tu navegador no puede mostrar 3D. Usá el <a href="/probador/" style="pointer-events:auto">probador común</a>.'; }
