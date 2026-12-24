// Probador de logo. Prendas, colores y medidas están en probador-datos.js. Usa $$, BASE y PRENDAS de sitio.js y prendas.js.
const $id = (id) => document.getElementById(id);
// Todo lo que el visitante eligió vive en este objeto. Cambia el estado y se vuelve a dibujar.
const state = { model: "cire", color: "rojo", view: "frente", logo: null, noWhite: false, mono: false, pos: {} };
const inicial = new URLSearchParams(location.search).get("prenda");
if (MODELS[inicial]) { state.model = inicial; state.color = MODELS[inicial].colors[0]; }
const sample = new Image();

const imageKey = () => {
  const m = MODELS[state.model];
  if (state.view === "frente") return `${state.model}-${state.color}`;
  return `${state.model}-${m.backs.includes(state.color) ? state.color : m.backs[0]}-espalda`;
};
const shownColor = () => imageKey().split("-")[1];

/* ---------- Logo ---------- */
// Devuelve un canvas con el logo listo: sin fondo blanco y/o en un solo color.
function processedLogo() {
  const src = state.logo || sample;
  const w0 = src.naturalWidth || 600, h0 = src.naturalHeight || 600;
  const k = Math.min(1, 900 / Math.max(w0, h0));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w0 * k));
  c.height = Math.max(1, Math.round(h0 * k));
  const x = c.getContext("2d");
  x.drawImage(src, 0, 0, c.width, c.height);
  const mono = state.mono || !state.logo;
  if (!mono && !(state.noWhite && state.logo)) return c;

  const px = x.getImageData(0, 0, c.width, c.height), d = px.data;
  const ink = shownColor() === "crudo" ? 15 : 255;
  for (let i = 0; i < d.length; i += 4) {
    if (state.noWhite && state.logo) {
      const low = Math.min(d[i], d[i + 1], d[i + 2]);
      if (low > 215) d[i + 3] *= Math.max(0, (245 - low) / 30);
    }
    if (mono) d[i] = d[i + 1] = d[i + 2] = ink;
  }
  x.putImageData(px, 0, 0);
  return c;
}

let logoCanvas = null;
function drawLogo() {
  if (!(state.logo || sample).complete) return;
  logoCanvas = processedLogo();
  $id("printImg").src = logoCanvas.toDataURL();
  placeLogo();
}

function currentPos() {
  const key = `${state.model}-${state.view}`;
  if (!state.pos[key]) {
    const g = GARMENTS[imageKey()];
    state.pos[key] = { x: g.x, y: g.y, size: state.view === "frente" ? 13 : 32 };
  }
  return state.pos[key];
}

function placeLogo() {
  const p = currentPos(), el = $id("print");
  // Un logo muy alto se limita para que no se salga de la prenda
  const ratio = logoCanvas ? logoCanvas.height / logoCanvas.width : 1;
  el.style.left = p.x * 100 + "%";
  el.style.top = p.y * 100 + "%";
  el.style.width = logoWidth(p.size, ratio) + "%";
  $id("size").value = p.size;
}
const logoWidth = (size, ratio) => size / Math.max(1, ratio);

/* ---------- Prenda ---------- */
function fitGarment() {
  const g = GARMENTS[imageKey()], stage = $id("garment").parentElement;
  const scale = Math.min(stage.clientWidth / g.w, (stage.clientHeight - 40) / g.h);
  $id("garment").style.width = g.w * scale + "px";
  $id("garment").style.height = g.h * scale + "px";
}

function render() {
  const m = MODELS[state.model], key = imageKey(), color = shownColor();
  $id("garmentImg").src = dibujo(key);
  $id("garmentImg").alt = `${m.name}, color ${COLORS[color].name.toLowerCase()}, ${state.view}`;
  document.documentElement.style.setProperty("--field", COLORS[color].field);
  $id("colorName").textContent = COLORS[state.color].name.toLowerCase();
  $id("viewSet").hidden = !m.backs.length;
  $id("stageNote").textContent =
    color !== state.color ? `El dibujo de espalda está en ${COLORS[color].name.toLowerCase()}. Se hace también en ${COLORS[state.color].name.toLowerCase()}.`
    : state.logo ? "Arrastrá el logo para ubicarlo." : "Este es nuestro logo. Probá con el tuyo.";

  $id("colors").innerHTML = "";
  for (const c of m.colors) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "swatch";
    b.style.setProperty("--c", COLORS[c].hex);
    b.setAttribute("aria-label", COLORS[c].name);
    b.setAttribute("aria-pressed", c === state.color);
    b.onclick = () => { state.color = c; update(); $id("colors").children[m.colors.indexOf(c)].focus(); };
    $id("colors").append(b);
  }
  document.querySelectorAll("[data-model]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.model === state.model));
  document.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === state.view));
  fitGarment();
}

function update() {
  render(); drawLogo();
  const [, p] = Object.entries(PRENDAS).find(([, x]) => x.probador === state.model);
  $id("verPrenda").href = `${BASE}${p.url}?color=${encodeURIComponent(COLORS[state.color].name)}`;
}

function setModel(id) {
  state.model = id; state.view = "frente";
  if (!MODELS[id].colors.includes(state.color)) state.color = MODELS[id].colors[0];
  update();
}

for (const [id, m] of Object.entries(MODELS)) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.dataset.model = id; b.textContent = m.short;
  b.onclick = () => setModel(id);
  $id("models").append(b);
}
document.querySelectorAll("[data-view]").forEach((b) => (b.onclick = () => { state.view = b.dataset.view; update(); }));

/* ---------- Subir, mover, descargar ---------- */
$id("file").onchange = (e) => {
  const f = e.target.files[0];
  if (!f) return;
  const img = new Image();
  img.onload = () => {
    state.logo = img;
    // Los JPG nunca tienen transparencia: probamos sin el fondo blanco de entrada
    state.noWhite = f.type === "image/jpeg";
    $id("noWhite").checked = state.noWhite;
    $id("fileHint").textContent = `${f.name} listo. No sale de tu dispositivo.`;
    $id("reset").hidden = false;
    update();
  };
  img.onerror = () => { $id("fileHint").textContent = "No pudimos abrir ese archivo. Probá con un PNG, JPG o SVG."; };
  img.src = URL.createObjectURL(f);
  e.target.value = "";
};
$id("reset").onclick = () => {
  state.logo = null; $id("reset").hidden = true;
  $id("fileHint").textContent = "Tu archivo no sale de tu dispositivo.";
  update();
};
$id("noWhite").onchange = (e) => { state.noWhite = e.target.checked; drawLogo(); };
$id("mono").onchange = (e) => { state.mono = e.target.checked; drawLogo(); };
$id("size").oninput = (e) => { currentPos().size = +e.target.value; placeLogo(); };

const LIMITS = { x: [0.2, 0.8], y: [0.18, 0.92] };
const clamp = (v, [a, b]) => Math.min(b, Math.max(a, v));
// Pasado el borde el logo sigue al dedo, pero cada vez menos (resistencia en vez de un tope seco)
const resist = (v, lim) => { const c = clamp(v, lim); return c + (v - c) * 0.25; };

function move(dx, dy) {
  const p = currentPos();
  p.x = clamp(p.x + dx, LIMITS.x);
  p.y = clamp(p.y + dy, LIMITS.y);
  placeLogo();
}
let drag = null;
$id("print").onpointerdown = (e) => {
  if (!e.isPrimary || e.button) return;
  const p = currentPos();
  // Guardamos dónde lo agarró para que no salte al centro del dedo
  drag = { x: e.clientX, y: e.clientY, px: p.x, py: p.y, box: $id("garment").getBoundingClientRect() };
  $id("print").setPointerCapture(e.pointerId);
  $id("print").classList.add("held");
};
$id("print").onpointermove = (e) => {
  if (!drag) return;
  const p = currentPos();
  p.x = resist(drag.px + (e.clientX - drag.x) / drag.box.width, LIMITS.x);
  p.y = resist(drag.py + (e.clientY - drag.y) / drag.box.height, LIMITS.y);
  placeLogo();
};
$id("print").onpointerup = $id("print").onpointercancel = () => {
  if (!drag) return;
  drag = null;
  $id("print").classList.remove("held"); // vuelve la transición y el logo se acomoda solo
  move(0, 0);
};
$id("print").onkeydown = (e) => {
  const step = { ArrowLeft: [-0.01, 0], ArrowRight: [0.01, 0], ArrowUp: [0, -0.01], ArrowDown: [0, 0.01] }[e.key];
  if (step) { e.preventDefault(); move(...step); }
};

$id("download").onclick = () => {
  const g = GARMENTS[imageKey()], p = currentPos(), pad = 90;
  const c = document.createElement("canvas");
  c.width = g.w + pad * 2; c.height = g.h + pad * 2;
  const x = c.getContext("2d");
  x.fillStyle = COLORS[shownColor()].field;
  x.fillRect(0, 0, c.width, c.height);
  x.drawImage($id("garmentImg"), pad, pad, g.w, g.h);
  const ratio = logoCanvas.height / logoCanvas.width;
  const w = (g.w * logoWidth(p.size, ratio)) / 100;
  x.drawImage(logoCanvas, pad + p.x * g.w - w / 2, pad + p.y * g.h - (w * ratio) / 2, w, w * ratio);
  const a = document.createElement("a");
  a.download = `custombrand-${imageKey()}.png`;
  a.href = c.toDataURL("image/png");
  a.click();
};

sample.onload = drawLogo;
sample.src = "/custombrand/assets/logo-cb.png";
update();
addEventListener("resize", fitGarment);
