"""Draws the home-screen icons (blue square, white tick) with the standard library only.
Usage: python3 make_icons.py <output folder> [gold]   (gold = the Tips icon: gold square, blue tick)"""
import struct, sys, zlib, os

BLUE = (10, 58, 135)
WHITE = (255, 255, 255)
if len(sys.argv) > 2 and sys.argv[2] == "gold":
    BLUE, WHITE = (245, 183, 0), (10, 58, 135)


def dist(px, py, ax, ay, bx, by):
    dx, dy = bx - ax, by - ay
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    cx, cy = ax + t * dx, ay + t * dy
    return ((px - cx) ** 2 + (py - cy) ** 2) ** 0.5


def icon(n):
    a, b, c = (0.24 * n, 0.53 * n), (0.43 * n, 0.71 * n), (0.77 * n, 0.31 * n)
    half = 0.055 * n
    rows = bytearray()
    for y in range(n):
        rows.append(0)
        for x in range(n):
            d = min(dist(x, y, *a, *b), dist(x, y, *b, *c))
            k = max(0.0, min(1.0, half - d + 0.5))
            rows.extend(int(BLUE[i] + (WHITE[i] - BLUE[i]) * k) for i in range(3))

    def chunk(tag, data):
        body = tag + data
        return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body))

    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", n, n, 8, 2, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(bytes(rows), 9)) + chunk(b"IEND", b""))


out = sys.argv[1]
for size in (180, 512):
    with open(os.path.join(out, "icon-%d.png" % size), "wb") as f:
        f.write(icon(size))
    print("wrote icon-%d.png" % size)
