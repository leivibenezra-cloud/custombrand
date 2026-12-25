"""Crea la imagen de cada color a partir de la imagen conceptual de la prenda.
   python3 herramientas/colorear.py [carpeta-de-prueba]
Salida: public/assets/campana/p-<prenda>--<color>.jpg y -s.jpg. Son simulaciones de color, no fotos: el sitio lo aclara."""
import sys, pathlib, cv2, numpy as np
D = pathlib.Path(__file__).parent.parent / "public/assets/campana"
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else D  # segundo argumento en adelante: solo esas prendas
C = dict(negro="#232325", marino="#1f2c50", azul="#1c5cc4", rojo="#c01d22", gris="#85888c", topo="#8a7f74", bordo="#6a1c27",
         blanco="#efefec", crudo="#ebdfca", marron="#5a4238", verde="#7bb7a1", **{"negro-y-amarillo": "#e8b51f"})
# prenda: (color de la imagen, cómo se separa la tela del fondo, colores a crear)
P = {
 "bomber": ("marino", "todo", "negro azul topo bordo"), "puffer": ("rojo", "rojo", "negro marino azul gris"),
 "cire": ("azul", "azul", "negro rojo marino gris"), "camperon": ("gris", "fria", "negro marino azul rojo"),
 "camperon-largo": ("rojo", "rojo", "negro marino azul topo"), "rompeviento": ("azul", "azul", "topo rojo marino gris"),
 "anorak": ("azul", "azul", "marino rojo gris negro"), "canguro": ("marino", "todo", "negro marron blanco azul rojo crudo"),
 "redondo": ("gris", "fria", "negro rojo azul marino verde"), "largo": ("crudo", "clara", "gris negro"),
 "bitono": ("gris-y-rojo", "rojo", "negro-y-amarillo"),  # el cuerpo gris oscuro ya se lee como negro
 "k-corte": ("rojo", "rojo", "azul marino"), "k-lisa": ("azul", "azul", "negro marino rojo gris"),
 "k-abrigo": ("rojo", "rojo", "negro azul gris"), "k-bitono": ("azul", "azul", "marino rojo gris"),
 "k-bomber": ("azul", "azul", "rojo marino"), "k-sherpa": ("azul", "azul", "marino rojo gris negro"),
}
# contorno marcado a mano: la sombra de estas dos se confunde con la tela
CONTORNO = {
 "camperon": "345,243 340,205 343,165 362,125 400,106 450,103 500,107 530,125 548,165 555,200 553,240 560,250 612,272 635,320 655,390 675,480 690,580 698,680 700,783 660,788 618,780 612,760 620,860 624,955 560,968 470,976 360,972 270,957 275,850 281,760 277,787 230,787 197,780 202,680 208,580 225,450 245,370 270,300 295,270",
 "largo": "312,200 318,165 335,115 370,97 450,95 530,99 553,112 570,155 578,200 568,206 605,220 630,255 643,290 665,400 685,520 700,650 702,740 693,755 693,792 637,797 625,755 620,740 605,680 612,780 619,870 612,960 602,1010 560,1024 450,1028 370,1029 300,1020 283,1005 277,960 268,900 270,815 272,780 283,650 270,740 270,797 192,792 188,745 183,700 190,640 205,500 225,380 245,285 265,245 290,215",
}
lin = lambda x: np.where(x <= .04045, x / 12.92, ((x + .055) / 1.055) ** 2.4)
srgb = lambda x: np.where(x <= .0031308, x * 12.92, 1.055 * np.clip(x, 0, None) ** (1 / 2.4) - .055)
hexa = lambda h: lin(np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255)
paso = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
W = np.array([.2126, .7152, .0722])

def mascara(bgr, modo, id=""):
    if id in CONTORNO:
        z = np.zeros(bgr.shape[:2], np.uint8); cv2.fillPoly(z, [np.array([[int(v) for v in q.split(",")] for q in CONTORNO[id].split()])], 1)
        g = np.where(cv2.erode(z, np.ones((15, 15))), cv2.GC_FGD, np.where(cv2.dilate(z, np.ones((9, 9))), cv2.GC_PR_FGD, cv2.GC_BGD)).astype(np.uint8)
        cv2.grabCut(bgr, g, None, np.zeros((1, 65)), np.zeros((1, 65)), 3, cv2.GC_INIT_WITH_MASK)
        m = cv2.medianBlur(np.isin(g, (1, 3)).astype(np.uint8), 7)
        return cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1)
    lab = cv2.cvtColor(bgr.astype(np.float32) / 255, cv2.COLOR_BGR2LAB); L, a, b = cv2.split(lab)
    if modo in ("azul", "todo"): m = paso(-b, 1.5, 7)
    elif modo == "rojo": m = paso(a, 9, 24)
    else:
        # telas grises: son más frías que la pared
        l, _, f = cv2.split(cv2.GaussianBlur(lab, (0, 0), 2)); g = np.full(L.shape, cv2.GC_PR_BGD, np.uint8)
        si, no = f < .3, f > 2.2
        g[si] = cv2.GC_FGD; g[no] = cv2.GC_BGD; g[:, :60] = g[:, -60:] = g[:60] = g[-40:] = cv2.GC_BGD
        cv2.grabCut(bgr, g, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
        m = cv2.morphologyEx(np.isin(g, (1, 3)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
        n, et, st, _ = cv2.connectedComponentsWithStats(m); m = (et == 1 + st[1:, 4].argmax()).astype(np.uint8)
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
        co, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); cv2.drawContours(m, co, -1, 1, -1); m = cv2.dilate(cv2.medianBlur(m, 7), np.ones((3, 3), np.uint8))
        return cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1)
    if modo == "todo":  # canguro y bomber son de un solo color: lo azul y lo casi negro es tela, porque la sombra de la pared nunca es tan oscura
        r = cv2.medianBlur(((m > .45) | (cv2.GaussianBlur(L, (0, 0), 1) < 17)).astype(np.uint8), 9)
        n, et, st, _ = cv2.connectedComponentsWithStats(r); r = (et == 1 + st[1:, 4].argmax()).astype(np.uint8)
        co, _ = cv2.findContours(r, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); cv2.drawContours(r, co, -1, 1, -1)
        return paso(cv2.GaussianBlur(r.astype(np.float32), (0, 0), 2.5), .25, .75)  # borde parejo, sin dientes
    # solo la mancha grande: fuera quedan motas de la pared
    n, et, st, _ = cv2.connectedComponentsWithStats((m > .3).astype(np.uint8)); ok = np.isin(et, [i for i in range(1, n) if st[i, 4] > 150])
    return m * cv2.dilate(ok.astype(np.float32), np.ones((5, 5)))

def pintar(rgb, m, c, suave):
    """Pinta la zona m con el color c y conserva luces, pliegues y costuras."""
    m = m[..., None]; Y = rgb @ W; B = np.median(Y[m[..., 0] > .9])
    if suave: Y = cv2.bilateralFilter(Y.astype(np.float32), 5, .02, 2)
    s = Y / B; T = hexa(C[c]); t = T @ W
    # una tela clara tiene menos contraste relativo; una oscura conserva más brillo
    k = np.clip(1 - .22 * np.log2(max(t / B, 1e-3)), .45, 1.12)
    f = np.clip(s, .02, None) ** k
    if t > .4: f = np.where(f > 1, 1 + (f - 1) * min(1, (.92 - t) / t), f)
    return rgb * (1 - m) + (T * f[..., None] + np.clip(s - 1.6, 0, 3)[..., None] * .012) * m

def guardar(lineal, nombre):
    im = (np.clip(srgb(lineal), 0, 1)[..., ::-1] * 255 + .5).astype(np.uint8)
    cv2.imwrite(str(OUT / f"{nombre}.jpg"), im, [cv2.IMWRITE_JPEG_QUALITY, 80, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
    cv2.imwrite(str(OUT / f"{nombre}-s.jpg"), cv2.resize(im, (480, 600), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 76])

def main():
    solo = sys.argv[2:]
    for id, (_, modo, colores) in P.items():
        if solo and id not in solo: continue
        bgr = cv2.imread(str(D / f"p-{id}.jpg")); m = mascara(bgr, modo, id); rgb = lin(bgr[..., ::-1] / 255.)
        for c in colores.split(): guardar(pintar(rgb, m, c, modo in ("azul", "rojo", "todo")), f"p-{id}--{c}")
main()
