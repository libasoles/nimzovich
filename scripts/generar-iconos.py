"""Genera los SVG del logo «NIM / ZOV / ICH» en tres renglones.

Convierte el texto en trazos con la Archivo variable (negrita, ancho 112)
para que el ícono no dependa de fuentes instaladas. Cada renglón se
justifica al mismo ancho con el espaciado entre letras.

Uso (en Docker, con fonttools):
    python generar-iconos.py Archivo[wdth,wght].ttf carpeta-salida

Después se rasterizan con rsvg-convert (ver docs/diseno.md).
"""

import sys
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

RENGLONES = ["NIM", "ZOV", "ICH"]
UBICACION = {"wght": 800, "wdth": 112}

DEGRADE = (
    '<linearGradient id="t" x1="0" y1="0" x2="1" y2="1">'
    '<stop offset="0" stop-color="#e09a35"/>'
    '<stop offset=".45" stop-color="#d0502f"/>'
    '<stop offset="1" stop-color="#a3213a"/>'
    "</linearGradient>"
)


def trazos(fuente: TTFont, tam: int, ancho_bloque: float, interlineado: float, ox: float, oy: float) -> str:
    gs = fuente.getGlyphSet(location=UBICACION)
    cmap = fuente.getBestCmap()
    upm = fuente["head"].unitsPerEm
    cap = fuente["OS/2"].sCapHeight
    escala = ancho_bloque / max(
        sum(gs[cmap[ord(c)]].width for c in r) for r in RENGLONES
    )
    alto_cap = cap * escala
    alto_bloque = alto_cap * 3 + interlineado * alto_cap * 2
    y0 = oy + (tam - alto_bloque) / 2
    partes = []
    for i, renglon in enumerate(RENGLONES):
        nombres = [cmap[ord(c)] for c in renglon]
        anchos = [gs[n].width for n in nombres]
        # Bordes reales de la primera y la última letra para justificar sin margen lateral.
        bordes = []
        for n in nombres:
            from fontTools.pens.boundsPen import BoundsPen

            bp = BoundsPen(gs)
            gs[n].draw(bp)
            bordes.append(bp.bounds)
        tinta = sum(anchos) - bordes[0][0] - (anchos[-1] - bordes[-1][2])
        extra = (ancho_bloque / escala - tinta) / (len(nombres) - 1)
        base = y0 + alto_cap * (i + 1) + interlineado * alto_cap * i
        x = -bordes[0][0]
        for n, a in zip(nombres, anchos):
            pen = SVGPathPen(gs)
            tp = TransformPen(pen, (escala, 0, 0, -escala, ox + (tam - ancho_bloque) / 2 + x * escala, base))
            gs[n].draw(tp)
            partes.append(pen.getCommands())
            x += a + extra
    return f'<path fill="#fff" d="{" ".join(partes)}"/>'


def svg(fuente: TTFont, tam: int, radio: float, ancho_bloque: float) -> str:
    fondo = f'<rect width="{tam}" height="{tam}" rx="{radio}" fill="url(#t)"/>'
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {tam} {tam}">'
        f"<defs>{DEGRADE}</defs>{fondo}"
        f"{trazos(fuente, tam, ancho_bloque, 0.28, 0, 0)}</svg>\n"
    )


def main() -> None:
    fuente = TTFont(sys.argv[1])
    salida = Path(sys.argv[2])
    salida.mkdir(parents=True, exist_ok=True)
    # Ícono común: esquinas redondeadas, bloque al 70 % del ancho.
    (salida / "icono.svg").write_text(svg(fuente, 512, 80, 358))
    # Maskable y apple-touch: sin redondeo (lo pone el sistema) y el bloque
    # dentro de la zona segura (círculo de radio 40 %).
    (salida / "icono-maskable.svg").write_text(svg(fuente, 512, 0, 270))
    (salida / "apple-touch.svg").write_text(svg(fuente, 512, 0, 330))
    # Favicon: a 16–32 px tres renglones apenas se leen; bloque casi a sangre.
    (salida / "favicon.svg").write_text(svg(fuente, 64, 10, 52))


if __name__ == "__main__":
    main()
