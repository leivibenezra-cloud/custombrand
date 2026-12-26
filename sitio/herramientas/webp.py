"""Crea las versiones livianas (.webp) de cada foto .jpg de assets/campana. Correr al agregar o cambiar fotos:
   python3 herramientas/webp.py [nombres sin extensión...]
Escenas: -640, -1024 y completa. Prendas, detalles y retratos: -s (480) y completa. Los .jpg quedan como originales
y solo se publican los que se usan para compartir en redes."""
import glob, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
C = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../public/assets/campana")
def una(n):
    im = Image.open(f"{C}/{n}.jpg").convert("RGB"); w, h = im.size
    for a, suf in ([(640, "-640"), (1024, "-1024"), (w, "")] if w > h and w >= 1100 else [(480, "-s"), (w, "")]):
        (im if a == w else im.resize((a, round(h * a / w)), Image.LANCZOS)).save(f"{C}/{n}{suf}.webp", quality=80, method=6)
if __name__ == "__main__":
    N = sys.argv[1:] or [os.path.basename(f)[:-4] for f in glob.glob(C + "/*.jpg") if not f.endswith("-s.jpg")]
    with ProcessPoolExecutor() as ex: print(len(list(ex.map(una, N))), "fotos")
