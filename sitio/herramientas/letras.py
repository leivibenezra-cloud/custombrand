"""Arma las letras de prueba: recorta a español, fija grosor y ancho del título y calcula el reemplazo sin saltos.
Uso: python3 herramientas/letras.py <carpeta node_modules>"""
import sys, os, io
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
N, SAL = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), "../letras")
F = lambda s, e: f"{N}/@fontsource-variable/{s}/files/{s}-latin-{e}-normal.woff2"
A, I, B = F("archivo", "wdth"), F("instrument-sans", "wdth"), F("big-shoulders", "wght")
LISTA = [  # archivo de salida, origen, ejes, reemplazo
    ("archivo-ancha", A, dict(wght=860, wdth=125), "Bold"), ("archivo-texto", A, dict(wght=(400, 700), wdth=100), "Regular"),
    ("instrument-titulo", I, dict(wght=500, wdth=94), "Regular"), ("instrument-texto", I, dict(wght=(400, 600), wdth=100), "Regular"),
    ("shoulders-titulo", B, dict(wght=800), "Bold"),
]
U = [*range(0x20, 0x7F), *range(0xA0, 0x100), 0x131, 0x152, 0x153, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2212, 0x20AC, 0xD7]
MUESTRA = "Indumentaria personalizada con tu logo para empresas, clubes y egresados. Campera puffer con recorte de color, buzo canguro, remeras y gorras por mayor."
def ancho(f):
    c, h = f.getBestCmap(), f["hmtx"]; return sum(h[c[ord(x)]][0] for x in MUESTRA) / f["head"].unitsPerEm
ARIAL = {k: ancho(TTFont(f"/usr/share/fonts/truetype/liberation/LiberationSans-{k}.ttf")) for k in ("Regular", "Bold")}
for n, o, ejes, base in LISTA:
    f = instancer.instantiateVariableFont(TTFont(o), ejes); op = subset.Options(); op.flavor = "woff2"; op.layout_features = ["kern", "liga", "mark", "mkmk", "ccmp", "locl", "tnum", "calt"]
    s = subset.Subsetter(op); s.populate(unicodes=U); s.subset(f); f.flavor = "woff2"; f.save(f"{SAL}/{n}.woff2")
    a = ancho(f) / ARIAL[base]; e = f["head"].unitsPerEm; h = f["hhea"]
    print(f'{n} {os.path.getsize(f"{SAL}/{n}.woff2")} bytes  size-adjust:{a*100:.1f}%; ascent-override:{h.ascent/e/a*100:.1f}%; descent-override:{-h.descent/e/a*100:.1f}%; line-gap-override:0%')
