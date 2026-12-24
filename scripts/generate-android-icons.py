#!/usr/bin/env python3
"""Generate Android launcher icons from public/favicon.png.

The favicon is a 64x64 Wellspect W.S. mark on navy. It is scaled onto
standard mipmap and adaptive-icon canvases so the kiosk APK does not ship
the default Capacitor logo.
"""
from __future__ import annotations

import struct
import sys
import zlib
from pathlib import Path

NAVY = (24, 38, 66, 255)
MIPMAP_SIZES = {
    "mdpi": 48,
    "hdpi": 72,
    "xhdpi": 96,
    "xxhdpi": 144,
    "xxxhdpi": 192,
}
FOREGROUND_SIZES = {
    "mdpi": 108,
    "hdpi": 162,
    "xhdpi": 216,
    "xxhdpi": 324,
    "xxxhdpi": 432,
}


def paeth(a: int, b: int, c: int) -> int:
    p = a + b - c
    pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
    if pa <= pb and pa <= pc:
        return a
    if pb <= pc:
        return b
    return c


def read_png(path: Path) -> tuple[int, int, list[list[tuple[int, int, int, int]]]]:
    data = path.read_bytes()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise SystemExit(f"{path} is not a PNG")
    width, height, bit, color, _comp, _filt, inter = struct.unpack(">IIBBBBB", data[16:29])
    if bit != 8 or inter != 0 or color not in (2, 6):
        raise SystemExit(f"Unsupported PNG format in {path}")
    pos = 8
    idat = b""
    while pos < len(data):
        length = struct.unpack(">I", data[pos : pos + 4])[0]
        chunk_type = data[pos + 4 : pos + 8]
        chunk = data[pos + 8 : pos + 8 + length]
        if chunk_type == b"IDAT":
            idat += chunk
        if chunk_type == b"IEND":
            break
        pos += 12 + length
    raw = zlib.decompress(idat)
    bpp = 3 if color == 2 else 4
    stride = width * bpp
    rows: list[bytearray] = []
    index = 0
    prev = bytearray(stride)
    for _y in range(height):
        filter_type = raw[index]
        index += 1
        row = bytearray(raw[index : index + stride])
        index += stride
        if filter_type == 1:
            for x in range(stride):
                left = row[x - bpp] if x >= bpp else 0
                row[x] = (row[x] + left) & 255
        elif filter_type == 2:
            for x in range(stride):
                row[x] = (row[x] + prev[x]) & 255
        elif filter_type == 3:
            for x in range(stride):
                left = row[x - bpp] if x >= bpp else 0
                row[x] = (row[x] + ((left + prev[x]) // 2)) & 255
        elif filter_type == 4:
            for x in range(stride):
                left = row[x - bpp] if x >= bpp else 0
                up = prev[x]
                ul = prev[x - bpp] if x >= bpp else 0
                row[x] = (row[x] + paeth(left, up, ul)) & 255
        elif filter_type != 0:
            raise SystemExit(f"Unsupported PNG filter {filter_type}")
        rows.append(row)
        prev = row
    pixels: list[list[tuple[int, int, int, int]]] = []
    for row in rows:
        out_row = []
        for x in range(width):
            offset = x * bpp
            if bpp == 3:
                out_row.append((row[offset], row[offset + 1], row[offset + 2], 255))
            else:
                out_row.append((row[offset], row[offset + 1], row[offset + 2], row[offset + 3]))
        pixels.append(out_row)
    return width, height, pixels


def write_png(path: Path, pixels: list[list[tuple[int, int, int, int]]]) -> None:
    height = len(pixels)
    width = len(pixels[0])
    raw = bytearray()
    for row in pixels:
        raw.append(0)
        for r, g, b, a in row:
            raw.extend((r, g, b, a))

    def chunk(tag: bytes, payload: bytes) -> bytes:
        return (
            struct.pack(">I", len(payload))
            + tag
            + payload
            + struct.pack(">I", zlib.crc32(tag + payload) & 0xFFFFFFFF)
        )

    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", ihdr)
        + chunk(b"IDAT", zlib.compress(bytes(raw), 9))
        + chunk(b"IEND", b"")
    )


def sample(src: list[list[tuple[int, int, int, int]]], x: float, y: float) -> tuple[int, int, int, int]:
    height = len(src)
    width = len(src[0])
    x = min(max(x, 0.0), width - 1.0)
    y = min(max(y, 0.0), height - 1.0)
    x0 = int(x)
    y0 = int(y)
    x1 = min(x0 + 1, width - 1)
    y1 = min(y0 + 1, height - 1)
    tx = x - x0
    ty = y - y0
    c00 = src[y0][x0]
    c10 = src[y0][x1]
    c01 = src[y1][x0]
    c11 = src[y1][x1]
    out = []
    for i in range(4):
        top = c00[i] * (1 - tx) + c10[i] * tx
        bot = c01[i] * (1 - tx) + c11[i] * tx
        out.append(int(round(top * (1 - ty) + bot * ty)))
    return out[0], out[1], out[2], out[3]


def blank(size: int, color: tuple[int, int, int, int]) -> list[list[tuple[int, int, int, int]]]:
    return [[color for _ in range(size)] for _ in range(size)]


def blit_scaled(
    dest: list[list[tuple[int, int, int, int]]],
    src: list[list[tuple[int, int, int, int]]],
    left: int,
    top: int,
    size: int,
) -> None:
    src_h = len(src)
    src_w = len(src[0])
    for y in range(size):
        for x in range(size):
            sx = (x + 0.5) * src_w / size - 0.5
            sy = (y + 0.5) * src_h / size - 0.5
            dest[top + y][left + x] = sample(src, sx, sy)


def circle_mask(pixels: list[list[tuple[int, int, int, int]]]) -> list[list[tuple[int, int, int, int]]]:
    size = len(pixels)
    cx = cy = (size - 1) / 2
    radius = size / 2
    out = []
    for y in range(size):
        row = []
        for x in range(size):
            dx = x - cx
            dy = y - cy
            if dx * dx + dy * dy <= radius * radius:
                row.append(pixels[y][x])
            else:
                row.append((0, 0, 0, 0))
        out.append(row)
    return out


def make_legacy(src: list[list[tuple[int, int, int, int]]], size: int) -> list[list[tuple[int, int, int, int]]]:
    canvas = blank(size, NAVY)
    blit_scaled(canvas, src, 0, 0, size)
    return canvas


def make_foreground(src: list[list[tuple[int, int, int, int]]], size: int) -> list[list[tuple[int, int, int, int]]]:
    canvas = blank(size, (0, 0, 0, 0))
    inner = int(round(size * 0.66))
    offset = (size - inner) // 2
    blit_scaled(canvas, src, offset, offset, inner)
    return canvas


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    favicon = root / "public" / "favicon.png"
    res_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "android" / "app" / "src" / "main" / "res"
    if not favicon.exists():
        raise SystemExit(f"Missing {favicon}")
    _w, _h, src = read_png(favicon)

    for density, size in MIPMAP_SIZES.items():
        folder = res_dir / f"mipmap-{density}"
        icon = make_legacy(src, size)
        write_png(folder / "ic_launcher.png", icon)
        write_png(folder / "ic_launcher_round.png", circle_mask(icon))

    for density, size in FOREGROUND_SIZES.items():
        write_png(res_dir / f"mipmap-{density}" / "ic_launcher_foreground.png", make_foreground(src, size))

    (res_dir / "values" / "ic_launcher_background.xml").write_text(
        '<?xml version="1.0" encoding="utf-8"?>\n'
        "<resources>\n"
        '    <color name="ic_launcher_background">#182642</color>\n'
        "</resources>\n",
        encoding="utf-8",
    )
    (res_dir / "drawable" / "ic_launcher_background.xml").write_text(
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">\n'
        '    <solid android:color="#182642" />\n'
        "</shape>\n",
        encoding="utf-8",
    )
    adaptive = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
        '    <background android:drawable="@color/ic_launcher_background"/>\n'
        '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n'
        "</adaptive-icon>\n"
    )
    anydpi = res_dir / "mipmap-anydpi-v26"
    anydpi.mkdir(parents=True, exist_ok=True)
    (anydpi / "ic_launcher.xml").write_text(adaptive, encoding="utf-8")
    (anydpi / "ic_launcher_round.xml").write_text(adaptive, encoding="utf-8")
    print(f"Wrote launcher icons from {favicon} into {res_dir}")


if __name__ == "__main__":
    main()
