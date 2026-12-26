"""Pone un diseño de ejemplo (bordado o estampado) sobre las fotos de prendas lisas.
Uso, desde sitio/: python3 herramientas/estampar.py [prenda ...]
Lee liso-<prenda>[--color].jpg y escribe p-<prenda>[--color].jpg, su versión -s y ej-<prenda>.jpg (de cerca).
La primera vez guarda la foto lisa original con el nombre liso-*.jpg. Los diseños son inventados: no son de ningún cliente."""
import glob, os, sys, math
from concurrent.futures import ProcessPoolExecutor
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
AQUI = os.path.dirname(os.path.abspath(__file__)); C = os.path.join(AQUI, "../public/assets/campana"); TTF = "/tmp/graduate-cb.ttf"
AMARILLO = (250, 202, 20)
N = 1200  # lado del lienzo de cada diseño

# Cada diseño devuelve dos máscaras: la tinta principal y el acento
def lienzo(): return Image.new("L", (N, N), 0)
def arcos():
    a, b = lienzo(), lienzo(); d, e = ImageDraw.Draw(a), ImageDraw.Draw(b)
    for i, r in enumerate((560, 390, 220)): (e if i == 2 else d).arc((600 - r, 860 - r, 600 + r, 860 + r), 180, 360, 255, 105)
    return a, b
def circulos():
    a, b = lienzo(), lienzo(); d, e = ImageDraw.Draw(a), ImageDraw.Draw(b)
    e.ellipse((90, 90, 570, 570), fill=255); d.pieslice((390, 90, 870, 570), -90, 90, fill=0)
    d.pieslice((390 + 0, 90, 1110, 570), 0, 0); d.pieslice((630 - 240, 90, 630 + 240, 570), -90, 90, fill=255)
    d.pieslice((90, 390, 570, 870), 0, 180, fill=255); e.pieslice((390, 630, 870, 1110), -90, 90, fill=255)
    return a, b
def escudo():
    a, b = lienzo(), lienzo(); d, e = ImageDraw.Draw(a), ImageDraw.Draw(b)
    def forma(m):
        p = [(180 + m, 110 + m), (1020 - m, 110 + m)]
        p += [(600 + (420 - m) * math.cos(t) ** .8, 560 + (560 - m * 1.25) * math.sin(t)) for t in np.linspace(0, math.pi / 2, 40)]
        p += [(600 - (420 - m) * math.cos(t) ** .8, 560 + (560 - m * 1.25) * math.sin(t)) for t in np.linspace(math.pi / 2, 0, 40)]
        return p
    d.polygon(forma(0), fill=255); d.polygon(forma(62), fill=0); d.polygon(forma(105), fill=255)
    for x in (0,): d.polygon([(285, 700), (915, 380), (915, 560), (285, 880)], fill=0); e.polygon([(300, 735), (900, 430), (900, 525), (300, 830)], fill=255)
    m = Image.new("L", (N, N), 0); ImageDraw.Draw(m).polygon(forma(105), fill=255); b = Image.fromarray(np.minimum(np.array(b), np.array(m)))
    borde = lienzo(); ImageDraw.Draw(borde).polygon(forma(0), fill=255); ImageDraw.Draw(borde).polygon(forma(62), fill=0)
    a = Image.fromarray(np.maximum(np.array(a), np.array(borde))); a = Image.fromarray(np.where((np.array(m) == 0) & (np.array(a) > 0), 255, np.array(a)).astype("uint8"))
    return a, b
def montaña():
    a, b = lienzo(), lienzo(); d, e = ImageDraw.Draw(a), ImageDraw.Draw(b)
    d.ellipse((60, 60, 1140, 1140), fill=255); d.ellipse((125, 125, 1075, 1075), fill=0)
    d.polygon([(215, 850), (505, 400), (640, 610), (735, 480), (985, 850)], fill=255); d.polygon([(505, 400), (425, 525), (500, 590), (545, 540), (610, 563)], fill=0)
    e.ellipse((730, 235, 900, 405), fill=255); d.rectangle((300, 905, 900, 955), fill=255)
    return a, b
def olas():
    a, b = lienzo(), lienzo(); d, e = ImageDraw.Draw(a), ImageDraw.Draw(b)
    for i, y in enumerate((330, 560, 790)):
        p = [(x, y + 95 * math.sin((x - 60) / 1080 * 4 * math.pi)) for x in range(80, 1121, 2)]
        for q in p: (e if i == 1 else d).ellipse((q[0] - 52, q[1] - 52, q[0] + 52, q[1] + 52), fill=255)
    return a, b
def promo():
    if not os.path.exists(TTF): f = TTFont(os.path.join(AQUI, "../public/fonts/graduate-latin-400-normal.woff2")); f.flavor = None; f.save(TTF)
    a, b = lienzo(), lienzo(); d, e = ImageDraw.Draw(a), ImageDraw.Draw(b)
    d.text((600, 200), "PROMO", font=ImageFont.truetype(TTF, 290), fill=255, anchor="mm", stroke_width=7)
    e.text((600, 730), "27", font=ImageFont.truetype(TTF, 760), fill=255, anchor="mm", stroke_width=14)
    return a, b
DISEÑOS = dict(arcos=arcos, circulos=circulos, escudo=escudo, montaña=montaña, olas=olas, promo=promo)

# prenda: diseño, técnica, centro x, centro y y ancho en % de la foto, giro en grados
PRENDAS = {
  "bomber": ("arcos", "bordado", 62, 37, 11, 0), "puffer": ("escudo", "bordado", 61.5, 31, 9, 0), "cire": ("arcos", "bordado", 60.5, 38, 11, 0),
  "camperon": ("circulos", "bordado", 59, 36, 9, 0), "camperon-largo": ("montaña", "bordado", 61, 34, 9.5, 0), "rompeviento": ("olas", "bordado", 59.5, 40, 10, 0),
  "bitono": ("escudo", "bordado", 60.5, 31, 8.5, 0), "tricolor": ("escudo", "bordado", 60.5, 34, 8.5, 0), "anorak": ("montaña", "bordado", 61, 42, 11, 0),
  "canguro": ("promo", "estampa", 50, 43.5, 27, 0), "redondo": ("escudo", "estampa", 51, 43, 19, 0), "largo": ("olas", "estampa", 49.5, 39, 21, 0),
  "piluso": ("montaña", "bordado", 47, 45, 15, 0), "gorra": ("arcos", "bordado", 46, 42, 14, -6), "beanie": ("olas", "bordado", 50, 63.5, 13, 0),
  "k-corte": ("escudo", "bordado", 60.5, 46, 8.5, 0), "k-lisa": ("escudo", "bordado", 60, 43, 9.5, 0), "k-bomber": ("montaña", "bordado", 60, 37, 9.5, 0),
  "k-abrigo": ("olas", "bordado", 59.5, 39.5, 10, 0), "k-bitono": ("escudo", "bordado", 59.5, 42, 9, 0), "k-sherpa": ("arcos", "bordado", 60.5, 46, 10, 0),
}
def suave(x, s): return cv2.GaussianBlur(x, (0, 0), s) if s > 0 else x
def colocar(m, cx, cy, w, giro, alto, ancho):
    m = np.array(m, np.float32) / 255; e = w / N; M = cv2.getRotationMatrix2D((N / 2, N / 2), -giro, e); M[0, 2] += cx - N / 2; M[1, 2] += cy - N / 2
    k = max(.01, .35 / e); return np.clip(cv2.warpAffine(suave(m, k), M, (ancho, alto), flags=cv2.INTER_LINEAR), 0, 1)
def puntadas(m, paso, ang, semilla):
    """Relieve de hilo satinado: hebras paralelas con brillo y borde redondeado."""
    h, w = m.shape; y, x = np.mgrid[0:h, 0:w].astype(np.float32); r = np.random.default_rng(semilla)
    t = x * math.cos(ang) + y * math.sin(ang); u = -x * math.sin(ang) + y * math.cos(ang)
    t = t + suave(r.normal(0, 1, m.shape).astype(np.float32), paso * 1.5) * paso * 1.2
    hebra = .5 + .5 * np.cos(2 * math.pi * t / paso); tono = r.normal(0, 1, 4096)[(np.floor(t / paso).astype(int)) % 4096]
    corte = .5 + .5 * np.cos(2 * math.pi * (u / (paso * 7) + (np.floor(t / paso) % 3) / 3))
    s = paso * 1.7; g = suave(m, s); gx, gy = cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1); borde = (gx * .75 + gy * .65) * s * .55
    return .80 + .22 * hebra + .035 * tono - .05 * corte ** 6 + np.clip(borde * .7, -.2, .15)
def poner(foto, esp, escala=1.0, paso=None, semilla=7):
    dis, tec, px, py, pw, giro = esp; a = foto.astype(np.float32) / 255; H, W = a.shape[:2]; cx, cy, w = px, py, pw
    m1, m2 = [colocar(m, cx, cy, w, giro, H, W) for m in DISEÑOS[dis]()]
    x0, x1, y0, y1 = [int(v) for v in (max(0, cx - w * .5), min(W, cx + w * .5), max(0, cy - w * .5), min(H, cy + w * .5))]
    tela = np.median(a[y0:y1, x0:x1].reshape(-1, 3), 0); lum = float(tela @ np.array([.3, .59, .11])); amarilla = tela[0] > .6 and tela[1] > .45 and tela[2] < .4
    base = np.array((26, 26, 28) if lum > .55 or amarilla else (246, 244, 238), np.float32) / 255
    acento = np.array(AMARILLO, np.float32) / 255
    if amarilla: acento = np.array((250, 248, 240), np.float32) / 255
    elif lum > .7: acento = np.array((226, 160, 12), np.float32) / 255
    if tec == "parche":
        q = np.zeros((N, N), np.uint8); cv2.rectangle(q, (0, 110), (N, N - 110), 255, -1); q = colocar(q, cx, cy, w * 1.25, giro, H, W)
        base, acento = np.array((26, 26, 28), np.float32) / 255, np.array((20, 88, 190), np.float32) / 255
        s = suave(q, 3 * escala); a = a * (1 - .5 * np.roll(s, int(3 * escala), 0) * (1 - q))[..., None]
        r = np.random.default_rng(3).normal(0, .018, q.shape).astype(np.float32); col = np.array((238, 233, 220), np.float32) / 255
        a = a * (1 - q[..., None]) + (col * (1 + r + np.clip(cv2.Sobel(suave(q, 2 * escala), cv2.CV_32F, 1, 1) * .3, -.1, .1))[..., None]) * q[..., None]
    if tec == "estampa":  # la tinta sigue la luz y la trama de la tela
        gris = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY); ref = suave(gris, w * .5) + .02; luz = np.clip(suave(gris, .6) / ref, .55, 1.3); luz = 1 + (luz - 1) * (.55 if lum < .55 else .9)
        sombra = np.clip(.74 + .26 * suave(gris, w * .12) / max(1e-3, float(np.percentile(suave(gris, w * .12)[y0:y1, x0:x1], 90))), .6, 1.04)
        for m, c in ((m1, base), (m2, acento)): k = (m * .96)[..., None]; a = a * (1 - k) + np.clip(c * (luz * sombra * .97)[..., None], 0, 1) * k
    else:
        paso = paso or max(2.4, w / 38); t = np.maximum(m1, m2); s = suave(t, 1.6 * escala); s = np.roll(np.roll(s, round(1.6 * escala), 0), round(1.6 * escala), 1); a = a * (1 - .5 * s * (1 - t))[..., None]
        gris = suave(cv2.cvtColor(a, cv2.COLOR_RGB2GRAY), w * .25); luz = np.clip(.82 + .3 * (gris / (float(gris[y0:y1, x0:x1].max()) + 1e-3)), .7, 1.08)
        for i, (m, c) in enumerate(((m1, base), (m2, acento))): p = puntadas(m, paso, .5 if i == 0 else -.65, semilla + i); a = a * (1 - m[..., None]) + np.clip(c * (p * luz)[..., None], 0, 1) * m[..., None]
    return (np.clip(a, 0, 1) * 255).astype(np.uint8)
def guardar(a, r, q=86): Image.fromarray(a).save(r, quality=q, optimize=True, progressive=True)
ESCENAS = {  # foto original: (salida, diseños puestos en % de la foto)
  "m-luz": [("circulos", "estampa", 60, 69, 25, 4)], "m-nico": [("arcos", "bordado", 60.8, 45.5, 5.6, 8)],
  "camioneta": [("arcos", "estampa", 42.2, 37.5, 3.2, 3), ("arcos", "estampa", 79.1, 38.3, 2.3, 4)],
  "escalones": [("circulos", "estampa", 67.6, 25, 5.6, 0), ("circulos", "estampa", 86.4, 55.5, 4, -6), ("circulos", "estampa", 73.8, 78, 5, 24)],
}
def escena(n):
    l = os.path.join(AQUI, "originales", f"{n}.jpg"); s = os.path.join(C, f"{n}.jpg")
    if not os.path.exists(l): open(l, "wb").write(open(s, "rb").read())
    f = np.array(Image.open(l).convert("RGB")); H, W = f.shape[:2]
    for d, t, x, y, w, g in ESCENAS[n]: f = poner(f, (d, t, x / 100 * W, y / 100 * H, w / 100 * W, g))
    guardar(f, s, 88); return n
def tecnicas():
    """La misma marca en las cuatro técnicas, sobre tela dibujada."""
    H, W = 900, 1200; y, x = np.mgrid[0:H, 0:W].astype(np.float32); r = np.random.default_rng(11); g = lambda s: suave(r.normal(0, 1, (H, W)).astype(np.float32), s) * s
    ola = 1 + .10 * np.sin(x / 330 + y / 520 + 1) + .05 * np.sin(x / 140 - y / 260)
    def tela(rgb, tipo):
        if tipo == "punto": t = .5 + .5 * np.cos(2 * math.pi * x / 9 + 1.1 * np.abs(((y / 9) % 2) - 1) * math.pi)
        elif tipo == "malla": t = 1 - .8 * ((np.cos(2 * math.pi * x / 16) * np.cos(2 * math.pi * y / 16)) > .72)
        else: t = .5 + .5 * np.cos(2 * math.pi * (x + y) / 9)
        v = (.86 + .17 * suave(t.astype(np.float32), .8) + .025 * g(1) + .02 * g(5)) * ola; return (np.clip(np.array(rgb, np.float32) / 255 * v[..., None], 0, 1) * 255).astype(np.uint8), v
    def guarda(n, a): guardar(a, os.path.join(C, f"tec-{n}.jpg"), 85)
    pos = (600, 450, 640, 0)
    guarda("bordado", poner(tela((34, 45, 78), "sarga")[0], ("escudo", "bordado") + pos, 1.6, paso=13))
    f, v = tela((236, 233, 224), "punto"); guarda("serigrafia", poner(f, ("circulos", "estampa") + pos))
    f, v = tela((30, 31, 34), "punto"); a = f.astype(np.float32) / 255; m1, m2 = [colocar(m, 600, 450, 640, 0, H, W) for m in montaña()]
    t = np.clip((y - 130) / 620, 0, 1)[..., None]; cal = np.array((255, 196, 20)) / 255 * (1 - t) + np.array((226, 40, 92)) / 255 * t; m = np.maximum(m1, m2)
    s = np.roll(suave(m, 2), 2, 0); a *= (1 - .45 * s * (1 - m))[..., None]; bri = 1 + .10 * np.clip(np.sin(x / 210 + y / 170), 0, 1) ** 3 + .015 * g(1); a = a * (1 - m[..., None]) + np.clip(cal * bri[..., None], 0, 1) * m[..., None]; guarda("dtf", (np.clip(a, 0, 1) * 255).astype(np.uint8))
    m1, m2 = [colocar(m, 600, 450, 900, 0, H, W) for m in olas()]; t = np.clip(x / W, 0, 1)[..., None]
    c = np.array((120, 214, 232)) / 255 * (1 - t) + np.array((40, 110, 214)) / 255 * t; k = (m1 * .9)[..., None]; c = c * (1 - k) + np.array((250, 250, 250)) / 255 * k; k = m2[..., None]; c = c * (1 - k) + np.array((255, 206, 40)) / 255 * k
    _, v = tela((255, 255, 255), "malla"); guarda("sublimacion", (np.clip(c * v[..., None], 0, 1) * 255).astype(np.uint8))
def una(args):
    id, liso = args; dis, tec, px, py, pw, g = PRENDAS[id]; f = np.array(Image.open(liso).convert("RGB")); H, W = f.shape[:2]
    a = poner(f, (dis, tec, px / 100 * W, py / 100 * H, pw / 100 * W, g)); sal = os.path.basename(liso).replace("liso-", "p-")
    guardar(a, os.path.join(C, sal)); guardar(np.array(Image.fromarray(a).resize((480, 600), Image.LANCZOS)), os.path.join(C, sal.replace(".jpg", "-s.jpg")), 82)
    if "--" not in liso:  # de cerca: se amplía la tela y el diseño se dibuja a tamaño final
        lado = min(W, pw / 100 * W * (2.1 if pw < 20 else 1.45)); cx, cy = px / 100 * W, py / 100 * H; x0 = int(np.clip(cx - lado / 2, 0, W - lado)); y0 = int(np.clip(cy - lado / 2, 0, H - lado)); L = int(lado); k = 900 / L
        z = cv2.resize(f[y0:y0 + L, x0:x0 + L], (900, 900), interpolation=cv2.INTER_CUBIC).astype(np.float32); r = np.random.default_rng(5)
        yy, xx = np.mgrid[0:900, 0:900]; trama = (np.sin(xx * 2 * math.pi / 5) * np.sin(yy * 2 * math.pi / 5)) * 3.2 + suave(r.normal(0, 1, (900, 900)).astype(np.float32), .8) * 7
        z = np.clip(z + (trama * (.45 + z.mean() / 255))[..., None], 0, 255).astype(np.uint8)
        guardar(poner(z, (dis, tec, (cx - x0) * k, (cy - y0) * k, pw / 100 * W * k, g), 900 / L, paso=11), os.path.join(C, f"ej-{id}.jpg"), 84)
    return sal
if __name__ == "__main__":
    pedir = sys.argv[1:] or list(PRENDAS); T = []
    promo()
    for id in pedir:
        for p in sorted(glob.glob(os.path.join(C, f"p-{id}.jpg")) + glob.glob(os.path.join(C, f"p-{id}--*.jpg"))):
            if p.endswith("-s.jpg"): continue
            l = os.path.join(C, os.path.basename(p).replace("p-", "liso-", 1))
            if not os.path.exists(l): os.link(p, l) if False else open(l, "wb").write(open(p, "rb").read())
            T.append((id, l))
    with ProcessPoolExecutor() as ex: print(len(list(ex.map(una, T))), "imágenes")
    if not sys.argv[1:]: tecnicas(); [escena(n) for n in ESCENAS]
