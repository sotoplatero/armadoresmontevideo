"""Genera src/data/barrios-montevideo.json a partir del shapefile oficial de barrios
de la Intendencia de Montevideo (sig_barrios, EPSG:32721).

Fuente: https://intgis.montevideo.gub.uy/sit/php/common/datos/generar_zip2.php?nom_tab=sig_barrios&tipo=gis
Uso:    python -I scripts/build-barrios-map.py <ruta/sin/extension/sig_barrios> src/data/barrios-montevideo.json

Las coordenadas UTM se pasan a unidades de SCALE metros (y invertida para SVG) y se
simplifican con Douglas-Peucker. La asignación de zonas NO vive acá: está en
src/consts.ts (coverageZones), indexada por el código de barrio (CODBA).
"""
import json, math, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from readshp import read_dbf, read_shp  # noqa: E402

SCALE = 20.0       # metros por unidad del viewBox
TOLERANCE = 30.0   # metros, para simplificar los bordes


def simplify(pts, tol):
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy)
    best, idx = -1.0, 0
    for i in range(1, len(pts) - 1):
        px, py = pts[i]
        d = abs(dy * px - dx * py + x2 * y1 - y2 * x1) / norm if norm else math.hypot(px - x1, py - y1)
        if d > best:
            best, idx = d, i
    if best > tol:
        return simplify(pts[: idx + 1], tol)[:-1] + simplify(pts[idx:], tol)
    return [pts[0], pts[-1]]


def centroid(ring):
    a = cx = cy = 0.0
    for (x1, y1), (x2, y2) in zip(ring, ring[1:] + ring[:1]):
        c = x1 * y2 - x2 * y1
        a += c; cx += (x1 + x2) * c; cy += (y1 + y2) * c
    return cx / (3 * a), cy / (3 * a)


def main(base, out):
    _, recs = read_dbf(base + ".dbf")
    shapes = read_shp(base + ".shp")
    allpts = [p for sh in shapes for ring in sh for p in ring]
    minx = min(p[0] for p in allpts); maxx = max(p[0] for p in allpts)
    miny = min(p[1] for p in allpts); maxy = max(p[1] for p in allpts)
    tx = lambda x: round((x - minx) / SCALE)
    ty = lambda y: round((maxy - y) / SCALE)

    barrios = []
    for rec, sh in zip(recs, shapes):
        parts = []
        for ring in sh:
            # Partir el anillo en dos para que Douglas-Peucker no colapse anillos cerrados.
            mid = len(ring) // 2
            simp = simplify(ring[: mid + 1], TOLERANCE)[:-1] + simplify(ring[mid:], TOLERANCE)
            coords = []
            for x, y in simp:
                c = (tx(x), ty(y))
                if not coords or coords[-1] != c:
                    coords.append(c)
            if len(coords) >= 3:
                parts.append("M" + "L".join(f"{x} {y}" for x, y in coords) + "Z")
        cx, cy = centroid(max(sh, key=len))
        barrios.append({
            "code": rec["CODBA"],
            "d": "".join(parts),
            "cx": tx(cx),
            "cy": ty(cy),
        })

    data = {
        "source": "Intendencia de Montevideo, capa sig_barrios",
        "viewBox": f"0 0 {tx(maxx)} {ty(miny)}",
        "barrios": sorted(barrios, key=lambda b: b["code"]),
    }
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(barrios)} barrios, {os.path.getsize(out)} bytes, viewBox {data['viewBox']}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
