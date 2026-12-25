"""The Magic Lab logo: a white beam enters a white prism and leaves as the
spectrum, and the two triangles make an M. This script draws every version.

    python scripts/build-logo.py

Writes
  assets/logo-prism.svg         headers, footers, dialogs (about 20-64 px):
                                heavier beam and outline
  assets/logo-tab.svg           browser tab: no beam
  assets/brand/logo-full.svg    large uses and the home screen icons, square corners
  assets/brand/logo-maskable.svg  Android's maskable icon: more space around it
  assets/brand/logo-tile.svg    on white or coloured backgrounds
  assets/brand/logo-wide.svg    no background, for black backgrounds only
  assets/brand/logo-solid.svg   seven flat colours, where a fade can't be made
  assets/brand/logo-black.svg   one colour, for photocopies and stamps

The PNG icons are screenshots of these: apple-touch-icon.png (180),
assets/icon-192.png and icon-512.png from logo-full, icon-maskable-512.png
from logo-maskable. The social cards (build-og-cards.js) use logo-prism.svg.
"""
import math
import os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
WHITE, INK = '#ffffff', '#0b0c0b'

# Geometry, in units where both triangles stand on y = 520.
A, L, R = (195., 120.), (20., 520.), (370., 520.)   # prism: top, left, right
A2, D2 = (445., 120.), (620., 520.)                 # spectrum: top, far corner
V = (320., 120 + 400 * 5 / 7)                       # where the light leaves the prism
TIP = (195., V[1])                                  # the beam ends mid-prism, level with V
UNDER = (340., 495.)                                # tucks the spectrum under the prism
BEAM_X = -240.                                      # where the beam's width is measured

# Colour against wavelength (nm). Glass bends light by about 1 / wavelength^2,
# so reds bunch up and blues spread out, as from a real prism.
SPECTRUM = [(700, '#d3202a'), (640, '#f2402f'), (605, '#f98f35'), (580, '#ffd92e'),
            (545, '#57d255'), (500, '#1fcba6'), (478, '#27a9f2'), (450, '#4a63ff'),
            (422, '#8147f2'), (400, '#6a2bc4')]
SOLID = ['#f0503f', '#f98f35', '#ffd23f', '#4fcf6e', '#2fc4e0', '#5a78ff', '#9a5cf0']


def cross(p, q, r, s):
    """Where line pq meets line rs."""
    d = (p[0] - q[0]) * (r[1] - s[1]) - (p[1] - q[1]) * (r[0] - s[0])
    a, b = p[0] * q[1] - p[1] * q[0], r[0] * s[1] - r[1] * s[0]
    return ((a * (r[0] - s[0]) - (p[0] - q[0]) * b) / d,
            (a * (r[1] - s[1]) - (p[1] - q[1]) * b) / d)


def to_oklab(c):
    r, g, b = [v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
               for v in (int(c[i:i + 2], 16) / 255 for i in (1, 3, 5))]
    l = (.4122214708 * r + .5363325363 * g + .0514459929 * b) ** (1 / 3)
    m = (.2119034982 * r + .6806995451 * g + .1073969566 * b) ** (1 / 3)
    s = (.0883024619 * r + .2817188376 * g + .6299787005 * b) ** (1 / 3)
    return (.2104542553 * l + .793617785 * m - .0040720468 * s,
            1.9779984951 * l - 2.428592205 * m + .4505937099 * s,
            .0259040371 * l + .7827717662 * m - .808675766 * s)


def from_oklab(lab):
    k, a, b = lab
    l = (k + .3963377774 * a + .2158037573 * b) ** 3
    m = (k - .1055613458 * a - .0638541728 * b) ** 3
    s = (k - .0894841775 * a - 1.291485548 * b) ** 3
    out = (4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
           -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
           -.0041960863 * l - .7034186147 * m + 1.707614701 * s)
    enc = [12.92 * v if v <= .0031308 else 1.055 * v ** (1 / 2.4) - .055 for v in out]
    return '#' + ''.join('%02x' % max(0, min(255, round(255 * v))) for v in enc)


def spectrum(n):
    """n colours, red to violet."""
    pos = lambda nm: (nm ** -2 - 700 ** -2) / (400 ** -2 - 700 ** -2)
    stops, out = [(pos(nm), to_oklab(c)) for nm, c in SPECTRUM], []
    for i in range(n):
        t = (i + .5) / n
        for (p, c), (q, d) in zip(stops, stops[1:]):
            if t <= q:
                u = (t - p) / (q - p)
                out.append(from_oklab([x + (y - x) * u for x, y in zip(c, d)]))
                break
    return out


class Art:
    def __init__(self, scale, dx, dy):
        self.k, self.dx, self.dy = scale, dx, dy

    def path(self, pts):
        return 'M' + 'L'.join(f'{x * self.k + self.dx:.1f} {y * self.k + self.dy:.1f}'
                              for x, y in pts) + 'Z'

    def shape(self, pts, fill):
        return f'<path fill="{fill}" d="{self.path(pts)}"/>'

    def prism(self, beam=True, half=43, gap=21, left=0, fill=WHITE):
        """The prism and beam. `half` is half the beam's width and `gap` the
        outline, both at BEAM_X; `left` is where the beam starts on the canvas."""
        if not beam:
            return self.shape([A, L, R], fill)
        up, down = (BEAM_X, V[1] - half - gap), (BEAM_X, V[1] + half + gap)
        x = (left - self.dx) / self.k
        h = half * (TIP[0] - x) / (TIP[0] - BEAM_X)
        return (self.shape([A, cross(A, L, up, TIP), TIP, cross(A, L, down, TIP), L, R], fill)
                + self.shape([(x, V[1] - h), TIP, (x, V[1] + h)], fill))

    def fan(self, colours):
        """Colours fanned round V in equal angles. Each slice runs under the
        next, so no hairlines show, and one outline trims them all."""
        top = math.atan2(A2[1] - V[1], A2[0] - V[0])
        end = math.atan2(R[1] - V[1], R[0] - V[0])
        n, last = len(colours), end + .35
        at = lambda a: (V[0] + math.cos(a) * 420, V[1] + math.sin(a) * 420)
        out = ''
        for i, c in enumerate(colours):
            a = top - .03 if i == 0 else top + (end - top) * i / n
            b = last if i == n - 1 else min(last, top + (end - top) * (i + 1) / n + .05)
            out += self.shape([V, at(a), at(b)], c)
        return (f'<clipPath id="ml-m"><path d="{self.path([V, A2, D2, R, UNDER])}"/></clipPath>'
                f'<g clip-path="url(#ml-m)">{out}</g>')

    def bands(self, fill, cut):
        """Four bands in one colour with gaps between them."""
        t0, t1 = [(A2[0] + 175 * t, A2[1] + 400 * t) for t in (.36, 5 / 7)]
        out = ''
        for pts, gaps in (([V, A2, t0], (0, 0, cut)), ([V, t0, t1], (cut, 0, cut)),
                          ([V, t1, D2], (cut, 0, cut)), ([V, D2, R], (cut, 0, 2 * cut))):
            cx, cy = sum(p[0] for p in pts) / 3, sum(p[1] for p in pts) / 3
            edges = []
            for i, g in enumerate(gaps):
                p, q = pts[i], pts[(i + 1) % 3]
                d = math.dist(p, q)
                nx, ny = -(q[1] - p[1]) / d, (q[0] - p[0]) / d
                if (cx - p[0]) * nx + (cy - p[1]) * ny < 0:
                    nx, ny = -nx, -ny
                edges.append(((p[0] + nx * g, p[1] + ny * g), (q[0] + nx * g, q[1] + ny * g)))
            out += self.shape([cross(*edges[i - 1], *edges[i]) for i in range(3)], fill)
        return out


def square(scale, right):
    """Artwork on a 640 square, its right corner at x = right."""
    return Art(scale, right - 620 * scale, 320 - 320 * scale)


def save(name, body, w=640, h=640, bg=None, radius=0):
    rx = f' rx="{radius}"' if radius else ''
    rect = f'<rect width="{w}" height="{h}"{rx} fill="{bg}"/>' if bg else ''
    path = os.path.join(ROOT, 'assets', name)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
                f'role="img" aria-label="The Magic Lab"><title>The Magic Lab</title>{rect}{body}</svg>\n')


if __name__ == '__main__':
    full, small, tab = square(.833, 604), square(.86, 612), square(.96, 617.6)
    mask, wide = square(.7, 545), Art(1, 116, -116)
    fade = spectrum(240)
    save('logo-prism.svg', small.fan(spectrum(60)) + small.prism(half=58, gap=48, left=44), bg=INK, radius=140)
    save('logo-tab.svg', tab.fan(spectrum(24)) + tab.prism(beam=False), bg=INK, radius=120)
    save('brand/logo-full.svg', full.fan(fade) + full.prism(), bg=INK)
    save('brand/logo-maskable.svg', mask.fan(fade) + mask.prism(), bg=INK)
    save('brand/logo-tile.svg', full.fan(fade) + full.prism(left=40), bg=INK, radius=140)
    save('brand/logo-wide.svg', wide.fan(fade) + wide.prism(), 740, 408)
    save('brand/logo-solid.svg', full.fan(SOLID) + full.prism(left=40), bg=INK, radius=140)
    save('brand/logo-black.svg', wide.bands('#000000', 5) + wide.prism(gap=30, fill='#000000'), 740, 408)
