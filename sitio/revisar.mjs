// Revisa todas las páginas generadas: enlaces, títulos, H1, descripciones, imágenes y datos para Google.
import fs from "node:fs";
import path from "node:path";
const D = path.resolve(process.argv[2] || "dist"), malas = [];
const todas = fs.readdirSync(D, { recursive: true }).filter((f) => f.endsWith(".html"));
const vistos = {};
for (const f of todas) {
  const h = fs.readFileSync(path.join(D, f), "utf8"), mal = (m) => malas.push(`${f}: ${m}`);
  const t = h.match(/<title>(.*?)<\/title>/)[1].replace(/&\w+;/g, "x"), d = h.match(/name="description" content="(.*?)"/)[1];
  
  if (t.length > 63) mal(`título de ${t.length}: ${t}`);
  if (!/404|pedido/.test(f) && (d.length < 70 || d.length > 165)) mal(`descripción de ${d.length}`);
  for (const [k, v] of [["título", t], ["descripción", d]]) { const c = k + v; if (vistos[c]) mal(`${k} repetido con ${vistos[c]}`); vistos[c] = f; }
  if ((h.match(/<h1/g) || []).length !== 1) mal("H1");
  const n = [...h.matchAll(/<h([1-6])/g)].map((x) => +x[1]); n.forEach((x, i) => { if (i && x > n[i - 1] + 1) mal(`salto de h${n[i - 1]} a h${x}`); });
  if (/undefined|NaN|\[object|—/.test(h)) mal("texto roto");
  for (const [i] of h.matchAll(/<img[^>]*>/g)) if (!/alt="/.test(i) || (!/width=/.test(i) && !/id="/.test(i))) mal("imagen sin alt o medidas " + i.slice(0, 80));
  for (const [, x] of h.matchAll(/ld\+json">(.*?)<\/script>/g)) JSON.parse(x);
  for (const [, l] of h.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) { const p = path.join(D, l); if (!fs.existsSync(l.endsWith("/") ? path.join(p, "index.html") : p)) mal("enlace roto " + l); }
  for (const [, s] of h.matchAll(/srcset="([^"]+)"/g)) for (const x of s.split(", ")) if (!fs.existsSync(path.join(D, x.split(" ")[0]))) mal("foto faltante " + x);
}
console.log(todas.length, "páginas.", malas.length ? malas.join("\n") : "Sin problemas."); process.exitCode = malas.length ? 1 : 0;
