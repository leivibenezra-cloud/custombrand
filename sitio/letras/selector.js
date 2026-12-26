// Solo en la vista previa: cambia la letra de todo el sitio y la recuerda al navegar.
(() => {
  const n = new URLSearchParams(location.search).get("letra"); if (/^[0-3]$/.test(n || "")) localStorage.setItem("letra", n);
  const v = localStorage.getItem("letra") || "1";
  if (v !== "0") document.write(`<link rel="stylesheet" href="/assets/letras/${v}.css">`);
  addEventListener("DOMContentLoaded", () => {
    const d = document.createElement("div"); d.id = "selector-letra"; d.setAttribute("role", "group"); d.setAttribute("aria-label", "Versión de letra");
    d.style.cssText = "position:fixed;z-index:60;left:8px;bottom:calc(8px + env(safe-area-inset-bottom));display:flex;background:#fff;border:1px solid #000;font:600 14px/1 Arial,sans-serif";
    d.innerHTML = ["Hoy", "1", "2", "3"].map((t, i) => `<button type="button" data-l="${i}" style="min-width:44px;height:44px;border:0;cursor:pointer;font:inherit;background:${String(i) === v ? "#000;color:#fff" : "#fff;color:#000"}">${t}</button>`).join("");
    d.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; localStorage.setItem("letra", b.dataset.l); const u = new URL(location.href); u.searchParams.delete("letra"); history.replaceState(null, "", u); location.reload(); };
    document.body.append(d);
  });
})();
