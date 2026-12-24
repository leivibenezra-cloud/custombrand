// Prepara dist/ para GitHub Pages, donde el sitio vive en /custombrand/ y no en la raíz.
//   node armar.mjs && node pages.mjs <carpeta-de-salida>
import fs from "node:fs";
import path from "node:path";
const BASE = "/custombrand/", salida = process.argv[2];
if (!salida || fs.existsSync(salida)) throw new Error("Indicá una carpeta de salida que todavía no exista.");
fs.cpSync("dist", salida, { recursive: true });
for (const f of fs.readdirSync(salida, { recursive: true })) {
  if (!/\.(html|css|js)$/.test(f)) continue;
  const p = path.join(salida, f);
  const s = fs.readFileSync(p, "utf8")
    .replace(/((?:href|src|srcset|action|data-base|data-foto)=")\/(?!\/)/g, `$1${BASE}`)
    .replace(/srcset="[^"]*"/g, (m) => m.replace(/, \/(?!\/)/g, `, ${BASE}`))
    .replace(/url\(\//g, `url(${BASE}`)
    .replace(/(["'`])\/(assets|fonts)\//g, `$1${BASE}$2/`);
  fs.writeFileSync(p, s);
}
fs.writeFileSync(path.join(salida, ".nojekyll"), "");
