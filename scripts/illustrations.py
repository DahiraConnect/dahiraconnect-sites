#!/usr/bin/env python3
"""
Illustrations d'Apprendre (leçons et quiz) : des gens d'ici, sans visage, un seul geste par image.
Code commun : la zone à laver est en bleu, ce qui compte est dans un halo doré, une flèche montre le sens.

Sortie : src/assets/quiz/*.svg (pureté, prière) et src/assets/lecons/*.svg (Lazim, Wazifa, grand lavage, jeûne)
Usage : python3 scripts/illustrations.py [dossier] — aucune dépendance
"""
import math
import sys
from pathlib import Path

OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / 'src' / 'assets'

IVORY, SAND, LINE = '#F4EFE3', '#EADFC3', '#D9B24C'
GREEN, GREEN_DARK, GREEN_SOFT = '#1F8A55', '#0F5C27', '#CFE3D2'
WHITE, EDGE, YELLOW, YELLOW_SOFT = '#FFFFFF', '#D3C7A9', '#F2C14B', '#F8E2A6'
SKINS = ['#8D5A3B', '#6F4329', '#A06A45']
WATER, WATER_LIGHT, WASH = '#2F8FD0', '#A9D6F2', '#62BDF0'
HAIR, BEARD, BEAD = '#2B1B12', '#F1EEE6', '#5A3A1E'


def svg(body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="{title}"><title>{title}</title>'
            f'<defs><radialGradient id="g"><stop offset="0" stop-color="#E2B743" stop-opacity=".7"/><stop offset="1" stop-color="#E2B743" stop-opacity="0"/></radialGradient>'
            f'<clipPath id="c"><rect width="240" height="240" rx="32"/></clipPath></defs>'
            f'<g clip-path="url(#c)"><rect width="240" height="240" fill="{IVORY}"/>{body}</g></svg>\n')


def at(x, y, s, body, flip=False):
    return f'<g transform="translate({x} {y}) scale({-s if flip else s} {s})">{body}</g>'


def glow(x, y, r):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#g)"/>'


def tube(d, w, color, edge):
    base = f'fill="none" stroke-linecap="round" stroke-linejoin="round"'
    return f'<path d="{d}" {base} stroke="{edge}" stroke-width="{w + 3}"/><path d="{d}" {base} stroke="{color}" stroke-width="{w}"/>'


def beads(points, r=2.6):
    return ''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{BEAD}"/>' for x, y in points)


def loop(cx, cy, rx, ry, n=16):
    return [(cx + rx * math.cos(2 * math.pi * i / n), cy + ry * math.sin(2 * math.pi * i / n)) for i in range(n)]


def head(x, y, skin, wear='kufi', cap=WHITE, back=False, tilt=0):
    """Tête sans visage. wear : kufi, voile ou barbe (kufi + barbe blanche)."""
    h = f'<rect x="{x - 6}" y="{y + 10}" width="12" height="16" rx="5" fill="{skin}"/>'
    if wear == 'voile':
        shape = f'<path d="M{x - 19} {y + 30} Q{x - 25} {y - 24} {x} {y - 25} Q{x + 25} {y - 24} {x + 19} {y + 30} Q{x} {y + 42} {x - 19} {y + 30} Z" fill="{cap}" stroke="{EDGE}" stroke-width="1.5"/>'
        return f'<g transform="rotate({tilt} {x} {y})">{shape}' + ('' if back else f'<ellipse cx="{x}" cy="{y}" rx="12" ry="15" fill="{skin}"/>') + '</g>'
    h += f'<ellipse cx="{x - 15}" cy="{y + 2}" rx="3" ry="5" fill="{skin}"/><ellipse cx="{x + 15}" cy="{y + 2}" rx="3" ry="5" fill="{skin}"/>'
    h += f'<ellipse cx="{x}" cy="{y}" rx="15" ry="18" fill="{skin}"/>'
    if wear == 'barbe' and not back:
        h += f'<path d="M{x - 14} {y + 3} Q{x - 13} {y + 28} {x} {y + 30} Q{x + 13} {y + 28} {x + 14} {y + 3} Q{x} {y + 14} {x - 14} {y + 3} Z" fill="{BEARD}"/>'
    if back:
        h += f'<path d="M{x - 15} {y} Q{x + 1} {y + 20} {x + 15} {y} L{x + 15} {y - 8} L{x - 15} {y - 8} Z" fill="{HAIR}"/>'
    h += f'<path d="M{x - 16} {y - 4} Q{x - 15} {y - 23} {x} {y - 23} Q{x + 15} {y - 23} {x + 16} {y - 4} Q{x} {y - 9} {x - 16} {y - 4} Z" fill="{cap}" stroke="{EDGE}" stroke-width="1.5"/>'
    return f'<g transform="rotate({tilt} {x} {y})">{h}</g>'


def seated(skin=SKINS[0], robe=WHITE, wear='kufi', cap=WHITE, edge=EDGE, back=False, hands='lap', tilt=0):
    """Personne assise en tailleur, de face (ou de dos). Le point (0, 0) est au sol, au milieu."""
    legs = (f'<path d="M-52 -8 Q-54 -30 -22 -32 L22 -32 Q54 -30 52 -8 Q50 2 30 1 L-30 1 Q-50 2 -52 -8 Z" fill="{robe}" stroke="{edge}" stroke-width="1.5"/>')
    fold = '' if back else f'<path d="M-40 -8 Q-10 -22 16 -6 M40 -8 Q18 -18 2 -12" fill="none" stroke="{edge}" stroke-width="2" stroke-linecap="round"/>'
    torso = f'<path d="M-14 -88 Q-31 -86 -33 -68 L-34 -20 L34 -20 L33 -68 Q31 -86 14 -88 Q0 -80 -14 -88 Z" fill="{robe}" stroke="{edge}" stroke-width="1.5"/>'
    collar = '' if back else f'<path d="M0 -84 L0 -62" stroke="{LINE}" stroke-width="2.5" stroke-linecap="round"/>'
    out = legs + fold + torso + collar
    if not back:
        if hands == 'lap':
            out += tube('M-28 -70 Q-44 -46 -30 -34 L-12 -28', 13, robe, edge) + tube('M28 -70 Q44 -46 30 -34 L12 -28', 13, robe, edge)
            out += f'<ellipse cx="-6" cy="-26" rx="8" ry="6" fill="{skin}"/><ellipse cx="7" cy="-26" rx="8" ry="6" fill="{skin}"/>'
        elif hands == 'tasbih':
            out += tube('M-28 -70 Q-46 -48 -34 -34 L-20 -26', 13, robe, edge) + f'<ellipse cx="-14" cy="-24" rx="8" ry="6" fill="{skin}"/>'
            out += beads(loop(17, -23, 7, 17, 14))
            out += tube('M28 -70 Q46 -54 38 -44 L26 -44', 13, robe, edge) + f'<ellipse cx="18" cy="-44" rx="8" ry="6.5" fill="{skin}"/>'
        elif hands == 'silence':
            out += tube('M-28 -70 Q-44 -46 -30 -34 L-10 -28', 13, robe, edge) + f'<ellipse cx="-3" cy="-26" rx="8" ry="6" fill="{skin}"/>'
    out += head(0, -106, skin, wear, cap, back, tilt)
    if hands == 'silence' and not back:
        dark = SKINS[1]
        out += tube('M28 -70 Q50 -52 38 -62 L18 -76', 13, robe, edge)
        out += f'<circle cx="10" cy="-80" r="7.5" fill="{dark}"/><path d="M6 -82 L1 -96" stroke="{dark}" stroke-width="5.5" stroke-linecap="round"/>'
    return out


def mat(y=206, w=176):
    x = 120 - w / 2
    return (f'<ellipse cx="120" cy="{y}" rx="{w / 2}" ry="17" fill="{GREEN_DARK}"/>'
            f'<ellipse cx="120" cy="{y}" rx="{w / 2 - 7}" ry="12" fill="none" stroke="{LINE}" stroke-width="2"/>')


def niche():
    return (f'<path d="M44 240 V104 Q48 44 120 26 Q192 44 196 104 V240 Z" fill="{SAND}"/>'
            f'<path d="M56 240 V108 Q60 56 120 40 Q180 56 184 108 V240" fill="none" stroke="{LINE}" stroke-width="2" opacity=".6"/>')


def mosque(x, y, s, color):
    return at(x, y, s, f'<g fill="{color}"><rect x="-34" y="-30" width="68" height="30"/><path d="M-22 -30 Q-24 -54 0 -62 Q24 -54 22 -30 Z"/>'
                       f'<rect x="38" y="-74" width="10" height="74"/><path d="M36 -74 L43 -90 L50 -74 Z"/><rect x="-1.2" y="-72" width="2.4" height="12"/></g>'
                       f'<path d="M-8 0 V-12 Q0 -24 8 -12 V0 Z" fill="{YELLOW}"/>')


def cercle():
    """La Wazifa en groupe : assis en cercle autour du drap blanc."""
    r = SKINS
    back = [(62, 118, r[0], WHITE, 'kufi'), (120, 108, r[1], GREEN_SOFT, 'barbe'), (178, 118, r[2], YELLOW_SOFT, 'kufi')]
    out = f'<ellipse cx="120" cy="158" rx="108" ry="58" fill="{GREEN_DARK}"/><ellipse cx="120" cy="158" rx="99" ry="50" fill="none" stroke="{LINE}" stroke-width="2"/>'
    out += ''.join(at(x, y, .56, seated(sk, ro, we)) for x, y, sk, ro, we in back)
    out += f'<path d="M88 134 L152 134 L166 170 L74 170 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/>'
    out += at(40, 168, .6, seated(r[2], GREEN_SOFT)) + at(200, 168, .6, seated(r[0], WHITE))
    out += at(84, 218, .66, seated(r[1], WHITE, back=True)) + at(156, 218, .66, seated(r[0], YELLOW_SOFT, back=True))
    return out


def femme():
    return niche() + mat() + glow(142, 150, 44) + at(120, 206, 1.25, seated(SKINS[0], GREEN_SOFT, 'voile', YELLOW_SOFT, hands='tasbih', tilt=4))


def seul():
    return niche() + mat() + glow(142, 150, 44) + at(120, 206, 1.25, seated(SKINS[0], WHITE, 'kufi', hands='tasbih'))


def silence():
    return niche() + mat() + glow(124, 88, 44) + at(120, 206, 1.25, seated(SKINS[2], YELLOW_SOFT, 'kufi', hands='silence'))


def moukadam():
    """Le moukadam (barbe blanche) donne le wird : les mains se tiennent."""
    out = f'<ellipse cx="120" cy="206" rx="108" ry="19" fill="{GREEN_DARK}"/><ellipse cx="120" cy="206" rx="100" ry="13" fill="none" stroke="{LINE}" stroke-width="2"/>' + glow(120, 146, 42)
    out += at(66, 206, 1.02, seated(SKINS[1], WHITE, 'barbe', hands='none', tilt=6)) + at(176, 206, .95, seated(SKINS[2], GREEN_SOFT, 'kufi', hands='none', tilt=-8))
    out += tube('M92 136 Q100 152 112 150', 13, WHITE, EDGE) + tube('M150 142 Q142 154 130 151', 12, GREEN_SOFT, EDGE)
    out += f'<ellipse cx="117" cy="148" rx="9" ry="6.5" fill="{SKINS[1]}"/><ellipse cx="126" cy="151" rx="9" ry="6.5" fill="{SKINS[2]}"/>'
    return out


def ciel(kind):
    """Le moment du jour : soleil qui se lève, soleil qui descend, ou lune."""
    sky, ground, mosq = {'matin': ('#FBEBC0', '#D8C48C', GREEN), 'soir': ('#F3C98A', '#B98A55', GREEN_DARK), 'nuit': ('#23304F', '#141D35', '#0D1428')}[kind]
    out = f'<rect width="240" height="240" fill="{sky}"/>'
    if kind == 'nuit':
        out += f'<path d="M176 40 A34 34 0 1 0 196 96 A28 28 0 1 1 176 40 Z" fill="{YELLOW_SOFT}"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{YELLOW_SOFT}"/>' for x, y, r in [(40, 40, 3), (84, 66, 2), (112, 30, 2.5), (54, 98, 2), (216, 34, 2)])
    else:
        cy = 150 if kind == 'matin' else 128
        color = YELLOW if kind == 'matin' else '#E8893B'
        rays = ''.join(f'<path d="M{178 + 48 * math.cos(a):.1f} {cy + 48 * math.sin(a):.1f} L{178 + 60 * math.cos(a):.1f} {cy + 62 * math.sin(a):.1f}" stroke="{color}" stroke-width="7" stroke-linecap="round"/>' for a in [math.pi * k / 6 for k in range(6, 13)])
        out += rays + f'<circle cx="178" cy="{cy}" r="36" fill="{color}"/>'
    out += f'<path d="M0 172 Q120 150 240 172 V240 H0 Z" fill="{ground}"/>' + mosque(50, 174, 1.05, mosq)
    if kind == 'nuit':
        return out + at(158, 226, .72, seated(SKINS[0], WHITE, hands='tasbih'))
    return out + at(158, 226, .72, seated(SKINS[0], WHITE, hands='tasbih'))


def tasbih():
    """La main qui compte les perles."""
    pts = loop(120, 146, 50, 66, 30)
    out = glow(120, 82, 54) + beads(pts, 6)
    out += f'<path d="M120 212 V222" stroke="{BEAD}" stroke-width="3"/><path d="M113 222 H127 L130 238 H110 Z" fill="{GREEN}"/>'
    out += tube('M250 26 L206 50', 40, WHITE, EDGE)
    sk = SKINS[0]
    out += f'<path d="M206 34 Q176 34 158 52 L128 74 Q118 84 128 90 Q138 94 150 84 L168 78 Q190 82 212 66 Z" fill="{sk}"/>'
    out += f'<path d="M164 56 Q146 56 132 66 L112 74 Q102 80 108 88 Q114 94 124 90 L150 78" fill="{sk}" stroke="{SKINS[1]}" stroke-width="2" stroke-linejoin="round"/>'
    return out


# ——— Outils pour la pureté et la prière ———

def line(d, w, color, op=1):
    o = f' opacity="{op}"' if op != 1 else ''
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"{o}/>'


def arrow(d, tip, rot):
    """Flèche dorée : le trait, puis la pointe (x, y) tournée de `rot` degrés (0 = vers la droite)."""
    x, y = tip
    return line(d, 7, YELLOW) + f'<path d="M-9 -11 L7 0 L-9 11 Z" fill="{YELLOW}" stroke="{YELLOW}" stroke-width="3" stroke-linejoin="round" transform="translate({x} {y}) rotate({rot})"/>'


def drops(*points):
    return ''.join(f'<path d="M{x} {y - 8} Q{x + 7} {y + 2} {x} {y + 5} Q{x - 7} {y + 2} {x} {y - 8} Z" fill="{WATER}"/>' for x, y in points)


def hand(x, y, rot=0, s=1, color=SKINS[0], dark=SKINS[1], thumb=1, wet=False, point=False):
    """Main ouverte. (x, y) = le poignet, les doigts montent. thumb : 1 à droite, -1 à gauche. point : index seul."""
    tips = [(-9.6, -45), (-3.2, -52), (3.2, -53), (9.6, -48)]
    if point:
        tips = [(-9.6, -30), (-3.2, -31), (3.2, -31), (9.6, -30)]
        tips[3 if thumb > 0 else 0] = (9.6 * thumb, -54)

    def shape(c, op=1):
        o = f' opacity="{op}"' if op != 1 else ''
        return (f'<g{o}><rect x="-13" y="-31" width="26" height="33" rx="9" fill="{c}"/>'
                + ''.join(line(f'M{a} -26 L{a} {b}', 7.4, c) for a, b in tips)
                + line(f'M{9 * thumb} -10 L{20 * thumb} -27', 8, c) + '</g>')
    gaps = ''.join(line(f'M{a} -29 L{a} -43', 1.4, dark, .7) for a in (-6.4, 0, 6.4)) if not point else ''
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">{shape(color)}{shape(WASH, .8) if wet else ""}{gaps}</g>'


def bust(robe=GREEN_SOFT, skin=SKINS[0], edge='#A9C9AE'):
    """Épaules et cou, de face."""
    return (f'<path d="M40 244 Q44 186 98 178 Q120 190 142 178 Q196 186 200 244 Z" fill="{robe}" stroke="{edge}" stroke-width="2"/>'
            f'<rect x="104" y="140" width="32" height="46" rx="15" fill="{skin}"/>' + line('M120 196 V226', 4, LINE))


def big_head(wet=False, skin=SKINS[0]):
    """Tête nue, de face (on enlève le kufi pour les ablutions)."""
    h = (f'<ellipse cx="78" cy="108" rx="8" ry="13" fill="{SKINS[1]}"/><ellipse cx="162" cy="108" rx="8" ry="13" fill="{SKINS[1]}"/>'
         f'<path d="M80 96 Q80 48 120 48 Q160 48 160 96 Q160 162 120 162 Q80 162 80 96 Z" fill="{skin}"/>')
    if wet:
        h += f'<path d="M82 92 Q100 82 120 82 Q140 82 158 92 Q160 158 120 160 Q80 158 82 92 Z" fill="{WASH}" opacity=".8"/>'
    return h + f'<path d="M79 98 Q76 42 120 42 Q164 42 161 98 Q156 78 140 76 Q120 72 100 76 Q84 78 79 98 Z" fill="{HAIR}"/>'


def side_head(skin=SKINS[0], wet_hair=False):
    """Tête nue de profil, tournée à droite."""
    h = f'<path d="M66 244 Q70 192 112 184 Q152 192 160 244 Z" fill="{GREEN_SOFT}" stroke="#A9C9AE" stroke-width="2"/><rect x="92" y="146" width="36" height="50" rx="16" fill="{skin}"/>'
    h += f'<path d="M66 104 Q66 50 112 50 Q152 50 153 92 L162 112 Q164 118 155 119 L154 126 L158 130 L153 134 L157 140 Q156 162 134 163 L100 163 Q66 150 66 104 Z" fill="{skin}"/>'
    hair = 'M64 112 Q56 44 112 43 Q152 44 155 86 Q138 74 124 84 Q116 92 112 104 L98 104 Q92 134 82 140 Q68 132 64 112 Z'
    h += f'<path d="{hair}" fill="{HAIR}"/>' + (f'<path d="{hair}" fill="{WATER}" opacity=".5"/>' if wet_hair else '')
    return h + f'<ellipse cx="104" cy="113" rx="9" ry="14" fill="{SKINS[1]}"/>'


def kettle(x, y, to, s=1, flip=False):
    """Satala (bouilloire) qui verse l'eau jusqu'au point `to`. (x, y) = le bout du bec."""
    k = -1 if flip else 1
    body = (line('M-74 -8 Q-52 -46 -26 -10', 6, GREEN_DARK)
            + f'<path d="M-86 14 Q-86 -14 -50 -14 Q-14 -14 -14 14 Q-14 40 -28 42 H-72 Q-86 40 -86 14 Z" fill="{GREEN}"/>'
            + f'<path d="M-18 8 L-2 -8 L4 -2 L-14 28 Z" fill="{GREEN}"/><rect x="-58" y="-20" width="16" height="7" rx="3" fill="{GREEN_DARK}"/>'
            + f'<path d="M-85 18 H-15" stroke="{YELLOW}" stroke-width="4"/>')
    tx, ty = to
    return (line(f'M{x} {y} Q{x + 14 * k} {y + 6} {tx} {ty}', 8, WATER_LIGHT) + line(f'M{x} {y} Q{x + 14 * k} {y + 6} {tx} {ty}', 3, WATER, .7)
            + f'<g transform="translate({x} {y}) scale({s * k} {s}) rotate(16)">{body}</g>')


def basin(cx=120, y=214, rx=84):
    return (f'<ellipse cx="{cx}" cy="{y + 5}" rx="{rx}" ry="15" fill="#A8925E"/><ellipse cx="{cx}" cy="{y}" rx="{rx}" ry="13" fill="#C9B37E"/>'
            f'<ellipse cx="{cx}" cy="{y + 1}" rx="{rx - 12}" ry="8" fill="{WATER_LIGHT}"/>')


# ——— Pureté ———

def visage():
    arms = line('M44 236 L74 164', 24, SKINS[0]) + line('M196 236 L166 164', 24, SKINS[0])
    return glow(120, 110, 92) + bust() + big_head(wet=True) + arms + hand(74, 166, 8, 1.12, thumb=1) + hand(166, 166, -8, 1.12, thumb=-1) + drops((112, 112), (130, 128), (118, 146), (52, 130), (190, 126))


def bras(limit):
    """Le même bras trois fois : l'eau va jusqu'au poignet, au coude ou à l'épaule."""
    sleeve = {'main': 'M46 -6 L46 132 L108 132', 'coude': 'M46 -6 L46 74', 'epaule': 'M46 -6 L46 4'}[limit]
    out = basin(136) + (glow(186, 132, 44) if limit == 'main' else glow(120, 130, 86) if limit == 'coude' else glow(90, 100, 110))
    out += line('M46 0 L46 132 L166 132', 31, SKINS[0])
    if limit == 'coude':
        out += line('M46 130 L47 132 L164 132', 31, WASH, .8)
    if limit == 'epaule':
        out += line('M46 24 L46 132 L164 132', 31, WASH, .8)
    out += hand(164, 132, 90, 1.12, thumb=-1, wet=True) + tube(sleeve, 42, GREEN_SOFT, '#A9C9AE')
    out += kettle(156, 62, (186, 116), .86) + drops((150, 166), (178, 176), (206, 164))
    return out


def pied(limit):
    """La même jambe trois fois : l'eau va jusqu'aux orteils, à la cheville ou au genou."""
    foot = 'M58 168 Q56 206 76 208 H150 Q166 206 160 194 Q150 184 122 180 Q104 176 102 160 Z'
    cloth = {'orteils': 'M-6 42 L78 42 L78 118', 'cheville': 'M-6 42 L78 42 L78 118', 'genou': 'M-6 42 L14 42'}[limit]
    out = basin(112, 214, 92) + (glow(150, 196, 34) if limit == 'orteils' else glow(100, 186, 64) if limit == 'cheville' else glow(84, 116, 104))
    out += line('M0 42 L78 42 L80 172', 36, SKINS[0]) + f'<path d="{foot}" fill="{SKINS[0]}"/>'
    if limit == 'cheville':
        out += f'<path d="M62 150 H98 L102 160 Q104 176 122 180 Q150 184 160 194 Q166 206 150 208 H76 Q56 206 58 168 Z" fill="{WASH}" opacity=".8"/>'
    if limit == 'genou':
        out += line('M70 42 L78 42 L79 150', 36, WASH, .8) + f'<path d="{foot}" fill="{WASH}" opacity=".8"/>'
    if limit == 'orteils':
        out += f'<path d="M136 184 Q156 186 160 194 Q166 206 150 208 H136 Z" fill="{WASH}" opacity=".8"/>'
    out += ''.join(line(f'M{x} {y} v7', 1.8, SKINS[1], .8) for x, y in ((140, 199), (147, 199), (154, 200)))
    out += f'<circle cx="92" cy="166" r="5" fill="{SKINS[1]}" opacity=".45"/>'
    return out + tube(cloth, 46, GREEN_SOFT, '#A9C9AE') + kettle(160, 96, (138, 182), .86, flip=True) + drops((178, 190), (186, 170))


def tete(back=False):
    out = glow(110, 74, 74) + side_head(wet_hair=True)
    out += line('M212 226 L206 130 L164 72', 24, SKINS[0]) + hand(166, 76, -78, 1.08, thumb=-1)
    out += arrow('M156 26 Q108 6 62 34', (57, 38), 142)
    if back:
        out += arrow('M34 128 Q26 92 38 66', (40, 61), -68)
    return out


def bouche():
    cup = f'<path d="M150 146 Q166 172 196 158 Q214 150 212 132 Q186 146 150 146 Z" fill="{SKINS[0]}" stroke="{SKINS[1]}" stroke-width="2"/>'
    return (glow(168, 138, 46) + side_head() + line('M222 236 L204 152', 24, SKINS[0]) + f'<ellipse cx="180" cy="141" rx="28" ry="7" fill="{WATER}" transform="rotate(-12 180 141)"/>'
            + cup + drops((168, 176), (184, 188)))


def nez():
    out = glow(166, 110, 46) + side_head() + line('M228 214 L198 128', 24, SKINS[0])
    out += f'<path d="M206 136 Q214 112 196 102 L170 98 Q160 98 162 106 L176 112 Q164 116 166 122 Q168 128 178 126 L186 138 Z" fill="{SKINS[0]}" stroke="{SKINS[1]}" stroke-width="2" stroke-linejoin="round"/>'
    return out + drops((164, 140), (176, 152), (164, 164), (178, 178))


def oreilles():
    arms = line('M26 236 L40 166', 24, SKINS[0]) + line('M214 236 L200 166', 24, SKINS[0])
    return (glow(74, 108, 40) + glow(166, 108, 40) + bust() + big_head() + arms
            + hand(42, 164, 22, 1.08, thumb=1, point=True) + hand(198, 164, -22, 1.08, thumb=-1, point=True) + drops((52, 84), (188, 84)))


def dalk():
    """Frotter en lavant : une main va et vient sur le bras."""
    out = basin(136) + glow(114, 118, 72) + line('M46 0 L46 146 L166 146', 31, SKINS[0]) + line('M46 144 L164 146', 31, WASH, .8)
    out += hand(164, 146, 90, 1.12, thumb=-1, wet=True) + tube('M46 -6 L46 88', 42, GREEN_SOFT, '#A9C9AE')
    out += line('M206 20 L150 100', 26, SKINS[2]) + hand(152, 98, -128, 1.12, SKINS[2], thumb=1)
    return out + arrow('M92 82 H120', (84, 82), 180) + arrow('M92 82 H112', (124, 82), 0) + drops((90, 184), (128, 182), (166, 186))


def intention():
    """La main sur le cœur."""
    out = niche() + mat() + at(120, 206, 1.25, seated(SKINS[0], WHITE, hands='none'))
    out += tube('M85 118 Q64 148 84 164 L104 170', 16, WHITE, EDGE) + f'<ellipse cx="112" cy="171" rx="10" ry="8" fill="{SKINS[0]}"/>' + glow(136, 128, 40)
    out += tube('M155 118 Q178 152 162 152 L150 142', 16, WHITE, EDGE)
    return out + hand(154, 144, -68, .62, thumb=1)


def ablutions():
    """Un homme assis fait ses ablutions avec une satala et une bassine."""
    out = f'<ellipse cx="120" cy="212" rx="112" ry="20" fill="{SAND}"/>' + at(84, 208, 1.16, seated(SKINS[0], GREEN_SOFT, hands='none', edge='#A9C9AE'))
    out += glow(166, 158, 44) + basin(178, 206, 48)
    out += line('M54 128 Q36 158 70 170', 15, GREEN_SOFT) + line('M74 168 L142 164', 13, SKINS[0]) + line('M116 128 Q136 146 124 152', 17, GREEN_SOFT) + line('M124 152 L146 156', 13, SKINS[0])
    out += hand(142, 162, 96, .62, thumb=-1, wet=True)
    return out + kettle(178, 104, (166, 154), .62, flip=True) + drops((162, 184), (178, 190))


def siwak():
    out = glow(166, 134, 46) + side_head() + line('M226 230 L206 160', 24, SKINS[0]) + line('M152 132 L214 140', 8, '#B98A55') + line('M150 131 L158 133', 9, '#EAD9B0')
    return out + f'<path d="M186 148 Q184 128 200 126 Q222 128 220 150 Q218 168 202 168 Q188 166 186 148 Z" fill="{SKINS[0]}" stroke="{SKINS[1]}" stroke-width="2"/>' + line('M188 142 H204 M188 151 H204', 2, SKINS[1])


def quatre(scenes):
    """Quatre gestes dans l'ordre, numérotés."""
    out = ''
    for i, scene in enumerate(scenes):
        x, y = 8 + 114 * (i % 2), 8 + 114 * (i // 2)
        out += (f'<svg x="{x}" y="{y}" width="110" height="110" viewBox="0 0 240 240"><rect width="240" height="240" rx="36" fill="#FFFDF7"/>{scene}</svg>'
                f'<circle cx="{x + 17}" cy="{y + 17}" r="14" fill="{GREEN_DARK}"/><text x="{x + 17}" y="{y + 23.5}" font-family="Arial, sans-serif" font-weight="700" font-size="19" fill="#fff" text-anchor="middle">{i + 1}</text>')
    return out


def propre():
    """Un boubou propre qui sèche au soleil."""
    star = ''.join(f'<path d="M{x} {y - r} Q{x + 2} {y - 2} {x + r} {y} Q{x + 2} {y + 2} {x} {y + r} Q{x - 2} {y + 2} {x - r} {y} Q{x - 2} {y - 2} {x} {y - r} Z" fill="{YELLOW}"/>' for x, y, r in ((34, 196, 14), (208, 190, 17), (196, 62, 11), (150, 176, 10)))
    out = glow(120, 128, 104) + line('M0 50 Q120 66 240 50', 4, '#B98A55')
    out += f'<path d="M96 56 Q120 72 144 56 L222 78 L214 160 L172 150 L178 220 Q120 230 62 220 L68 150 L26 160 L18 78 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="2.5" stroke-linejoin="round"/>'
    out += line('M120 68 V128 M104 66 Q120 82 136 66 M106 128 H134 V104', 4, LINE) + line('M68 150 Q72 116 80 100 M172 150 Q168 116 160 100 M98 150 V212 M142 150 V212', 2, EDGE)
    return out + ''.join(f'<rect x="{x}" y="46" width="8" height="20" rx="3" fill="{GREEN}"/>' for x in (92, 140)) + star


# ——— Prière ———

def rug():
    return (f'<rect x="14" y="204" width="212" height="20" rx="6" fill="{GREEN_DARK}"/><rect x="20" y="208" width="200" height="12" rx="4" fill="none" stroke="{LINE}" stroke-width="2"/>')


def standing(arms, x=120, skin=SKINS[0], robe=WHITE, back=False, tilt=0):
    out = f'<ellipse cx="{x - 14}" cy="204" rx="12" ry="6" fill="{skin}"/><ellipse cx="{x + 14}" cy="204" rx="12" ry="6" fill="{skin}"/>'
    out += f'<path d="M{x - 16} 74 Q{x - 36} 76 {x - 38} 96 L{x - 44} 198 Q{x} 206 {x + 44} 198 L{x + 38} 96 Q{x + 36} 76 {x + 16} 74 Q{x} 84 {x - 16} 74 Z" fill="{robe}" stroke="{EDGE}" stroke-width="2"/>'
    if not back:
        out += line(f'M{x} 80 V112', 3, LINE) + line(f'M{x - 16} 140 V196 M{x + 16} 140 V196', 1.6, EDGE)
    if arms == 'bas':
        for k in (-1, 1):
            out += f'<ellipse cx="{x + 43 * k}" cy="149" rx="7" ry="11" fill="{skin}"/>' + tube(f'M{x + 32 * k} 90 Q{x + 44 * k} 112 {x + 43 * k} 136', 15, robe, EDGE)
    if arms == 'haut':
        for k in (-1, 1):
            out += hand(x + 42 * k, 70, 4 * k, .66, skin, thumb=-k) + tube(f'M{x + 32 * k} 90 Q{x + 62 * k} 112 {x + 58 * k} 100 L{x + 43 * k} 76', 15, robe, EDGE)
    return out + head(x, 52, skin, back=back, tilt=tilt)


def takbir():
    return niche() + rug() + glow(76, 50, 40) + glow(164, 50, 40) + standing('haut')


def debout():
    return niche() + rug() + standing('bas')


def side_cap(x, y, rot, skin=SKINS[0]):
    """Tête de profil avec kufi ; rot = 0 debout, tournée à droite."""
    return (f'<g transform="translate({x} {y}) rotate({rot})"><path d="M-15 -4 Q-15 -20 1 -20 Q15 -20 16 -4 L20 4 L16 6 Q17 18 6 19 L-6 19 Q-15 14 -15 -4 Z" fill="{skin}"/>'
            f'<ellipse cx="-7" cy="4" rx="3.2" ry="5" fill="{skin}" stroke="{SKINS[1]}" stroke-width="1.4"/><path d="M-17 -3 Q-18 -25 1 -25 Q17 -25 17 -5 Q0 -9 -17 -3 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="1.5"/></g>')


def roukou():
    out = niche() + rug() + glow(130, 96, 60)
    out += f'<path d="M64 200 H100 Q106 206 98 208 H66 Z" fill="{SKINS[0]}"/>' + line('M160 104 L176 104', 15, SKINS[0])
    out += f'<path d="M50 198 L52 106 Q54 82 80 82 L156 86 Q172 90 170 106 Q168 120 152 122 L104 128 L98 198 Q74 204 50 198 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/>'
    out += tube('M148 106 L112 146', 15, WHITE, EDGE) + f'<ellipse cx="104" cy="153" rx="10" ry="8" fill="{SKINS[0]}"/>'
    return out + side_cap(190, 106, 84) + arrow('M136 44 Q176 40 196 62', (199, 67), 58)


def soujoud():
    out = niche() + rug() + glow(188, 190, 40)
    out += f'<path d="M30 190 Q26 204 38 205 H52 V192 Z" fill="{SKINS[0]}"/>'
    out += f'<path d="M44 204 Q36 190 50 186 L70 184 Q58 132 82 118 Q98 112 116 128 L166 160 Q176 170 166 180 Q156 186 144 178 L112 162 L108 204 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="2" stroke-linejoin="round"/>'
    out += line('M72 186 L98 186', 2, EDGE) + tube('M148 170 L140 194 L156 198', 13, WHITE, EDGE) + f'<ellipse cx="168" cy="200" rx="12" ry="5" fill="{SKINS[0]}"/>'
    return out + side_cap(186, 182, 128)


def assis_profil():
    """Assis pour le tachahhoud : l'index levé."""
    out = niche() + rug() + glow(170, 152, 34)
    out += f'<path d="M46 194 Q42 205 54 205 H70 V194 Z" fill="{SKINS[0]}"/><rect x="92" y="78" width="15" height="24" rx="6" fill="{SKINS[0]}"/>'
    out += f'<path d="M60 204 Q54 190 66 184 Q62 130 80 100 Q92 90 108 96 Q122 104 122 130 L122 164 L158 168 Q174 174 170 192 Q168 204 154 204 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/>' + line('M70 186 Q104 194 150 188', 2, EDGE)
    out += tube('M98 112 Q100 142 118 152 L146 160', 15, WHITE, EDGE) + f'<ellipse cx="158" cy="162" rx="10" ry="8" fill="{SKINS[0]}"/>' + line('M162 158 L174 142', 6, SKINS[0])
    return out + at(102, 66, 1.12, side_cap(0, 0, 0))


def salam():
    """Assis, la tête tourne à droite pour le salam."""
    out = niche() + mat() + glow(150, 72, 50) + at(120, 206, 1.25, seated(SKINS[0], WHITE))
    out = out.replace(head(0, -106, SKINS[0]), at(1, -106, 1.02, side_cap(0, 0, 0)) )
    return out + arrow('M112 26 Q160 18 178 52', (180, 58), 72)


def rang():
    """Les hommes en rang, de dos, prêts à prier."""
    return niche() + rug() + ''.join(at(x - 120 * .8, 40, .8, standing('bas', 120, sk, ro, back=True)) for x, sk, ro in ((50, SKINS[1], GREEN_SOFT), (190, SKINS[2], YELLOW_SOFT), (120, SKINS[0], WHITE)))


def voix():
    """À gauche la voix haute (grandes ondes), à droite la voix basse (une petite onde)."""
    out = f'<rect x="120" width="120" height="240" fill="{SAND}"/>'
    out += at(48, 216, .84, seated(SKINS[0], WHITE)) + at(180, 216, .84, seated(SKINS[2], GREEN_SOFT))
    waves = ''.join(line(f'M{70 + 12 * i} {122 - 9 * i} Q{80 + 15 * i} {134} {70 + 12 * i} {146 + 9 * i}', 6, YELLOW if i else LINE) for i in range(3))
    return out + waves + line('M203 129 Q208 134 203 139', 5, LINE)


def freres():
    """Deux frères talibés, la main dans la main."""
    out = moukadam().replace(at(66, 206, 1.02, seated(SKINS[1], WHITE, 'barbe', hands='none', tilt=6)), at(66, 206, .98, seated(SKINS[1], YELLOW_SOFT, 'kufi', hands='none', tilt=6)))
    return out.replace(tube('M92 136 Q100 152 112 150', 13, WHITE, EDGE), tube('M92 136 Q100 152 112 150', 13, YELLOW_SOFT, EDGE))


# ——— Grand lavage et jeûne ———

def bucket(x, y, s=1):
    return at(x, y, s, f'<path d="M-34 -46 H34 L26 6 Q0 14 -26 6 Z" fill="{GREEN}"/><ellipse cx="0" cy="-46" rx="34" ry="10" fill="{GREEN_DARK}"/><ellipse cx="0" cy="-45" rx="28" ry="7" fill="{WATER_LIGHT}"/>'
              + line('M-33 -44 Q0 -100 33 -44', 3, '#7A7A6C') + line('M-30 -22 Q0 -12 30 -22', 4, YELLOW))


def cup(x, y, rot=0, s=1):
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})"><path d="M-18 -16 H18 L14 16 H-14 Z" fill="{YELLOW}" stroke="#C99A2B" stroke-width="2"/><path d="M18 -8 Q32 -4 15 8" fill="none" stroke="#C99A2B" stroke-width="4"/></g>'


def lavage(zone):
    """Grand lavage : un homme de dos, en pagne. La zone lavée est en bleu (de dos, sa droite est à droite)."""
    sk = SKINS[0]
    body = 'M100 86 Q74 88 72 112 L80 168 H160 L168 112 Q166 88 140 86 Q120 96 100 86 Z'
    legs = '<path d="M88 196 L92 226 H112 L114 196 Z M126 196 L128 226 H148 L152 196 Z" fill="{c}"/>'
    arm_g, arm_d = 'M82 102 L66 132 L64 164', 'M158 102 L174 132 L176 164'
    out = f'<ellipse cx="120" cy="226" rx="92" ry="12" fill="{SAND}"/>' + glow(120, 120, 104)
    out += legs.format(c=sk) + line(arm_g, 17, sk) + line(arm_d, 17, sk) + f'<path d="{body}" fill="{sk}"/><rect x="110" y="66" width="20" height="28" rx="8" fill="{sk}"/>'
    out += f'<ellipse cx="102" cy="52" rx="4" ry="7" fill="{sk}"/><ellipse cx="138" cy="52" rx="4" ry="7" fill="{sk}"/><ellipse cx="120" cy="50" rx="18" ry="22" fill="{HAIR}"/>'
    wash = lambda b: f'<g opacity=".8">{b}</g>'
    if zone in ('droite', 'gauche', 'corps'):
        half = {'droite': (120, 120), 'gauche': (0, 120), 'corps': (0, 240)}[zone]
        cid = 'z' + zone
        out += f'<clipPath id="{cid}"><rect x="{half[0]}" y="0" width="{half[1]}" height="240"/></clipPath>'
        blue = legs.format(c=WASH) + f'<path d="{body}" fill="{WASH}"/>' + (line(arm_d, 17, WASH) if zone != 'gauche' else '') + (line(arm_g, 17, WASH) if zone != 'droite' else '')
        out += f'<g clip-path="url(#{cid})">{wash(blue)}</g>'
    if zone in ('tete', 'corps'):
        out += f'<ellipse cx="120" cy="50" rx="19" ry="23" fill="{WATER}" opacity=".6"/>'
    out += f'<path d="M78 162 H162 L160 208 Q120 214 80 208 Z" fill="{GREEN}"/>' + line('M82 176 H158 M81 194 H159', 3, YELLOW)
    pour = {'tete': (146, 14), 'corps': (146, 14), 'droite': (190, 62), 'gauche': (50, 62)}[zone]
    k = -1 if zone == 'gauche' else 1
    x, y = pour
    out += line(f'M{x - 16 * k} {y + 2} Q{x - 24 * k} {y + 8} {x - 26 * k} {y + 28}', 10, WATER_LIGHT) + at(x, y, .8, cup(0, 0, -62), flip=k < 0)
    out += drops((94, 34), (150, 70), (92, 74)) if zone in ('tete', 'corps') else drops((x - 4 * k, y + 52), (x + 6 * k, y + 74))
    if zone in ('droite', 'gauche'):
        ax = 212 if zone == 'droite' else 28
        out += arrow(f'M{ax} 104 V176', (ax, 182), 90)
    return out


def eau():
    out = glow(120, 140, 92) + f'<ellipse cx="120" cy="206" rx="92" ry="16" fill="{SAND}"/>'
    out += f'<path d="M0 44 H96 Q116 44 116 66 V80 H92 V68 H0 Z" fill="#9DA79C"/><rect x="50" y="22" width="16" height="24" rx="3" fill="#7F8A7F"/><rect x="34" y="16" width="48" height="10" rx="5" fill="{YELLOW}"/>'
    return out + line('M104 84 V148', 12, WATER_LIGHT) + line('M104 84 V148', 4, WATER, .6) + bucket(112, 198, 1.2) + cup(196, 192, 0, .9)


def toilettes():
    """Une porte de toilettes et une satala, sans personne."""
    out = f'<path d="M44 214 V52 H156 V214 Z" fill="{SAND}"/><path d="M34 54 L100 22 L166 54 Z" fill="{GREEN_DARK}"/><rect x="66" y="78" width="68" height="136" rx="4" fill="#B98A55"/>'
    out += line('M78 92 V200 M100 92 V200 M122 92 V200', 2, '#96693B') + f'<circle cx="126" cy="148" r="5" fill="{YELLOW}"/><ellipse cx="120" cy="216" rx="112" ry="12" fill="{SAND}"/>'
    return out + at(228, 184, .74, line('M-74 -8 Q-52 -46 -26 -10', 6, GREEN_DARK) + f'<path d="M-86 14 Q-86 -14 -50 -14 Q-14 -14 -14 14 Q-14 40 -28 42 H-72 Q-86 40 -86 14 Z" fill="{GREEN}"/><path d="M-18 8 L-2 -8 L4 -2 L-14 28 Z" fill="{GREEN}"/>' + line('M-84 18 H-15', 4, YELLOW))


def lit(sheet, wet_cup=False):
    """Une personne couchée, la tête à gauche."""
    out = f'<rect x="20" y="176" width="204" height="22" rx="8" fill="{GREEN_DARK}"/>' + line('M34 198 V214 M210 198 V214', 8, GREEN_DARK)
    out += f'<rect x="28" y="142" width="62" height="34" rx="14" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/>'
    out += f'<g transform="rotate(-74 66 136)">{side_cap(66, 136, 0)}</g>'
    return out + f'<path d="M84 178 V150 Q92 130 120 132 Q160 134 178 142 Q196 128 212 142 Q220 152 220 178 Z" fill="{sheet}" stroke="{EDGE}" stroke-width="2"/>' + line('M108 146 Q150 150 176 156 M112 164 H206', 2, EDGE)


def sommeil():
    sky = f'<rect width="240" height="240" fill="#23304F"/><path d="M180 26 A30 30 0 1 0 200 74 A25 25 0 1 1 180 26 Z" fill="{YELLOW_SOFT}"/>'
    z = ''.join(line(f'M{x} {y} h{w} l-{w} {w} h{w}', 4, YELLOW_SOFT) for x, y, w in ((84, 104, 11), (100, 78, 15), (122, 46, 19)))
    return sky + f'<rect y="206" width="240" height="34" fill="#141D35"/>' + z + lit(GREEN_SOFT)


def malade():
    out = glow(70, 120, 70) + f'<rect y="212" width="240" height="28" fill="{SAND}"/>' + lit(YELLOW_SOFT)
    return out + f'<rect x="150" y="52" width="60" height="50" rx="10" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/>' + line('M180 64 V90 M167 77 H193', 9, GREEN)


def femme_debout(x, robe, veil, skin):
    out = f'<path d="M{x - 18} 88 Q{x - 36} 92 {x - 38} 112 L{x - 48} 208 Q{x} 216 {x + 48} 208 L{x + 38} 112 Q{x + 36} 92 {x + 18} 88 Z" fill="{robe}" stroke="{EDGE}" stroke-width="2"/>'
    return out + head(x, 64, skin, 'voile', veil)


def couple():
    """Le mari et la femme, debout côte à côte."""
    out = f'<path d="M20 214 V92 L120 26 L220 92 V214 Z" fill="{SAND}"/>' + line('M10 98 L120 26 L230 98', 8, GREEN_DARK) + f'<rect x="14" y="206" width="212" height="12" rx="6" fill="{GREEN_DARK}"/>'
    return out + at(-14, 34, .84, standing('bas', 104)) + at(14, 32, .84, femme_debout(164, GREEN_SOFT, YELLOW_SOFT, SKINS[2]))


def mere():
    out = niche() + mat() + glow(120, 150, 50) + at(120, 206, 1.25, seated(SKINS[0], YELLOW_SOFT, 'voile', GREEN_SOFT, hands='none'))
    out += f'<g transform="rotate(-16 120 150)"><ellipse cx="124" cy="150" rx="42" ry="19" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/><circle cx="92" cy="146" r="13" fill="{SKINS[2]}"/><path d="M78 148 Q78 128 96 130 Q108 132 108 142 Q96 134 78 148 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="1.5"/></g>'
    return out + tube('M85 118 Q60 150 80 166 L118 172', 16, YELLOW_SOFT, EDGE) + f'<ellipse cx="126" cy="172" rx="10" ry="7.5" fill="{SKINS[0]}"/>' + tube('M155 118 Q182 140 166 150 L152 150', 16, YELLOW_SOFT, EDGE) + f'<ellipse cx="146" cy="150" rx="9" ry="7" fill="{SKINS[0]}"/>'


def calendrier():
    out = glow(120, 126, 96) + f'<rect x="38" y="46" width="164" height="156" rx="16" fill="{WHITE}" stroke="{EDGE}" stroke-width="2.5"/><path d="M38 84 V62 Q38 46 54 46 H186 Q202 46 202 62 V84 Z" fill="{GREEN}"/>' + line('M78 34 V58 M162 34 V58', 8, GREEN_DARK)
    for i in range(12):
        x, y = 66 + 36 * (i % 4), 106 + 32 * (i // 4)
        out += f'<circle cx="{x}" cy="{y}" r="11" fill="{SAND if i < 7 else YELLOW_SOFT if i > 7 else YELLOW}"/>' + (line(f'M{x - 5} {y} l4 4 l7 -8', 3, GREEN_DARK) if i <= 7 else '')
    return out


def bowl(x, y, s=1, food='#E8893B'):
    return at(x, y, s, f'<ellipse cx="0" cy="-18" rx="36" ry="13" fill="{food}"/><circle cx="-12" cy="-22" r="7" fill="{YELLOW}"/><circle cx="10" cy="-24" r="8" fill="#B7502B"/><path d="M-44 -18 Q-40 20 0 20 Q40 20 44 -18 Q0 -2 -44 -18 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/>' + line('M-34 0 Q0 14 34 0', 3, GREEN))


def verre(x, y, s=1):
    return at(x, y, s, f'<path d="M-16 -34 H16 L12 18 H-12 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="2.5"/><path d="M-14 -16 H14 L11.5 16 H-11.5 Z" fill="{WASH}"/>')


def ne_pas_manger():
    """Un plat et un verre barrés, sous le soleil."""
    out = f'<circle cx="196" cy="44" r="20" fill="{YELLOW}"/>' + ''.join(line(f'M{196 + 28 * math.cos(a):.1f} {44 + 28 * math.sin(a):.1f} L{196 + 36 * math.cos(a):.1f} {44 + 36 * math.sin(a):.1f}', 5, YELLOW) for a in [math.pi * k / 4 for k in range(8)])
    return out + bowl(96, 150, 1.05) + verre(156, 152, 1.05) + f'<circle cx="118" cy="140" r="82" fill="none" stroke="#D2543C" stroke-width="12"/>' + line('M62 198 L174 82', 12, '#D2543C')


def lune():
    out = f'<rect width="240" height="240" fill="#23304F"/><path d="M150 40 A56 56 0 1 0 182 132 A47 47 0 1 1 150 40 Z" fill="{YELLOW}"/>'
    out += ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{YELLOW_SOFT}"/>' for x, y, r in ((40, 44, 3), (72, 92, 2), (206, 40, 3), (56, 142, 2.5), (170, 74, 2.5)))
    return out + '<path d="M0 206 Q120 190 240 206 V240 H0 Z" fill="#141D35"/>' + mosque(70, 210, .8, '#0D1428')


def kheud():
    """Le repas de la nuit, sous la lune."""
    out = f'<rect width="240" height="240" fill="#23304F"/><path d="M186 22 A28 28 0 1 0 206 68 A23 23 0 1 1 186 22 Z" fill="{YELLOW_SOFT}"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="2.5" fill="{YELLOW_SOFT}"/>' for x, y in ((30, 34), (150, 30), (216, 100)))
    out += f'<ellipse cx="120" cy="214" rx="112" ry="20" fill="{GREEN_DARK}"/>' + at(84, 210, 1.1, seated(SKINS[0], WHITE, hands='none')) + bowl(172, 202, .92) + verre(222, 206, .7)
    out += tube('M54 134 Q34 160 62 176', 15, WHITE, EDGE) + f'<ellipse cx="70" cy="178" rx="9" ry="7" fill="{SKINS[0]}"/>'
    return out + tube('M114 134 Q138 152 142 164', 15, WHITE, EDGE) + f'<ellipse cx="149" cy="172" rx="10" ry="8" fill="{SKINS[0]}"/>'


def ndogou():
    """Le soleil est couché : des dattes et de l'eau."""
    out = f'<rect width="240" height="240" fill="#C9704F"/>' + ''.join(f'<ellipse cx="160" cy="108" rx="{a}" ry="{b}" fill="#F6A24B" opacity="{o}"/>' for a, b, o in ((140, 78, .22), (104, 50, .35), (70, 26, .6))) + f'<path d="M0 112 Q120 98 240 112 V240 H0 Z" fill="#7A4A3A"/>' + mosque(50, 116, .75, '#3A2320')
    out += f'<ellipse cx="120" cy="206" rx="104" ry="24" fill="{GREEN_DARK}"/><ellipse cx="96" cy="194" rx="58" ry="17" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/>'
    for x, y, r in ((68, 188, -20), (92, 182, 10), (116, 188, 25), (82, 196, 8), (106, 198, -12)):
        out += f'<ellipse cx="{x}" cy="{y}" rx="13" ry="7.5" fill="#6B3418" transform="rotate({r} {x} {y})"/><path d="M{x - 6} {y - 2} q6 -4 11 -1" stroke="#A5623A" stroke-width="2" fill="none" transform="rotate({r} {x} {y})"/>'
    return out + verre(184, 190, 1.05)


def voyage():
    """Un car sur la route."""
    out = glow(120, 130, 100) + f'<rect y="186" width="240" height="54" fill="#8B8672"/>' + line('M10 212 H50 M84 212 H124 M158 212 H198', 5, IVORY)
    out += f'<rect x="64" y="50" width="54" height="22" rx="6" fill="#B98A55"/><rect x="122" y="56" width="40" height="16" rx="5" fill="{GREEN}"/>' + line('M44 72 H178', 5, GREEN_DARK)
    out += f'<path d="M30 180 V92 Q30 76 46 76 H178 Q192 76 198 92 L210 126 Q216 130 216 140 V180 Z" fill="{YELLOW}"/><path d="M30 134 H213 Q216 138 216 142 V158 H30 Z" fill="{GREEN}"/>'
    out += ''.join(f'<rect x="{x}" y="90" width="32" height="32" rx="5" fill="{WATER_LIGHT}"/>' for x in (44, 84, 124)) + f'<path d="M166 90 H184 L196 122 H166 Z" fill="{WATER_LIGHT}"/>'
    return out + ''.join(f'<circle cx="{x}" cy="182" r="19" fill="#2B2B26"/><circle cx="{x}" cy="182" r="8" fill="{SAND}"/>' for x in (74, 172))


def donner():
    """Deux mains donnent un plat à deux autres mains."""
    out = glow(120, 128, 84) + line('M-6 206 L62 160', 34, WHITE) + line('M246 206 L178 160', 34, GREEN_SOFT) + line('M44 172 L84 150', 22, SKINS[0]) + line('M196 172 L156 150', 22, SKINS[1])
    return out + bowl(120, 128, 1.35) + f'<path d="M66 150 Q78 162 112 158 Q114 146 96 144 L78 138 Q66 138 66 150 Z" fill="{SKINS[0]}"/><path d="M174 150 Q162 162 128 158 Q126 146 144 144 L162 138 Q174 138 174 150 Z" fill="{SKINS[1]}"/>'


# ——— Les autres cours ———

RED = '#D2543C'


def barre(cx=120, cy=120, r=88):
    k = r * .707
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{RED}" stroke-width="12"/>' + line(f'M{cx - k:.0f} {cy + k:.0f} L{cx + k:.0f} {cy - k:.0f}', 12, RED)


def terre():
    """Tayammum : les deux mains posées sur la terre."""
    out = f'<rect y="120" width="240" height="120" fill="#D9A566"/><path d="M0 128 Q60 108 120 120 Q190 132 240 114 V140 H0 Z" fill="#D9A566"/>' + glow(120, 158, 92)
    out += ''.join(f'<circle cx="{x}" cy="{y}" r="{q}" fill="#B77F42"/>' for x, y, q in ((24, 158, 3), (48, 214, 4), (120, 218, 3), (196, 210, 4), (220, 160, 3), (120, 134, 3), (166, 226, 2.5), (80, 228, 2.5)))
    out += f'<ellipse cx="80" cy="162" rx="36" ry="34" fill="#B77F42" opacity=".45"/><ellipse cx="160" cy="162" rx="36" ry="34" fill="#B77F42" opacity=".45"/>'
    out += line('M60 -8 L76 100', 27, SKINS[0]) + line('M180 -8 L164 100', 27, SKINS[0]) + tube('M52 -8 L62 34', 44, GREEN_SOFT, '#A9C9AE') + tube('M188 -8 L178 34', 44, GREEN_SOFT, '#A9C9AE')
    return out + hand(77, 104, 176, 1.35, thumb=-1) + hand(163, 104, -176, 1.35, thumb=1)


def sable(body):
    """Le même geste, mais avec la terre : la zone est couleur sable, sans eau."""
    return body.replace(WASH, '#E3B273').replace(WATER_LIGHT, '#E9CFA2').replace(WATER, '#C98F4E')


def tayammum_visage():
    arms = line('M44 236 L74 164', 24, SKINS[0]) + line('M196 236 L166 164', 24, SKINS[0])
    return glow(120, 110, 92) + bust() + sable(big_head(wet=True)) + arms + hand(74, 166, 8, 1.12, thumb=1) + hand(166, 166, -8, 1.12, thumb=-1)


def tayammum_mains():
    out = glow(140, 128, 84) + line('M-10 150 L112 140', 29, SKINS[0]) + sable(hand(106, 140, 84, 1.35, thumb=-1, wet=True)) + tube('M-10 151 L50 146', 42, GREEN_SOFT, '#A9C9AE')
    out += line('M236 14 L170 88', 27, SKINS[2]) + tube('M250 -4 L222 28', 40, GREEN_SOFT, '#A9C9AE') + hand(172, 86, -128, 1.2, SKINS[2], thumb=1)
    return out + arrow('M96 200 H140', (88, 200), 180) + arrow('M96 200 H132', (146, 200), 0)


def deux_soujoud():
    out = at(8, 2, .56, soujoud()) + at(98, 108, .56, soujoud())
    for x, y, n in ((30, 28, 1), (120, 134, 2)):
        out += f'<circle cx="{x}" cy="{y}" r="15" fill="{GREEN_DARK}"/><text x="{x}" y="{y + 7}" font-family="Arial, sans-serif" font-weight="700" font-size="20" fill="#fff" text-anchor="middle">{n}</text>'
    return out


HEURES = {  # ciel, sol, (x, y) du soleil s'il est visible, couleur de la lumière, nombre de rakas
    'fadjr': ('#4A628F', '#2C3B5C', None, '#F6CF7C', 2),
    'tisbar': ('#BFE3F5', '#D8C48C', (132, 46), YELLOW, 4),
    'takussan': ('#F6DFA5', '#C9AE74', (190, 86), '#EFA93C', 4),
    'timis': ('#C9704F', '#5E3A33', None, '#F6A24B', 3),
    'guewe': ('#23304F', '#141D35', None, YELLOW_SOFT, 4),
}


def heure(name, dots=True):
    """Où est le soleil, et combien de rakas (les points)."""
    sky, ground, sun, color, rakas = HEURES[name]
    out = f'<rect width="240" height="240" fill="{sky}"/>'
    if sun:
        x, y = sun
        out += f'<circle cx="{x}" cy="{y}" r="46" fill="{color}" opacity=".35"/><circle cx="{x}" cy="{y}" r="30" fill="{color}"/>'
    elif name in ('fadjr', 'timis'):
        # Le soleil n'est pas là : avant son lever, après son coucher, on ne voit que sa lumière
        out += ''.join(f'<ellipse cx="176" cy="156" rx="{a}" ry="{b}" fill="{color}" opacity="{o}"/>' for a, b, o in ((150, 84, .22), (112, 56, .35), (76, 30, .6)))
        out += ''.join(f'<circle cx="{a}" cy="{b}" r="2.8" fill="{YELLOW_SOFT}"/>' for a, b in ((40, 34), (96, 52), (206, 30)))
    else:
        out += f'<path d="M176 30 A34 34 0 1 0 196 86 A28 28 0 1 1 176 30 Z" fill="{color}"/>' + ''.join(f'<circle cx="{a}" cy="{b}" r="2.6" fill="{color}"/>' for a, b in ((40, 36), (92, 58), (122, 28), (214, 116), (20, 92)))
    out += f'<path d="M0 158 Q120 144 240 158 V240 H0 Z" fill="{ground}"/>' + mosque(64, 164, 1.1, GREEN_DARK if sun else '#0D1428')
    if dots:
        out += f'<rect x="{120 - 21 * rakas}" y="182" width="{42 * rakas}" height="40" rx="20" fill="{WHITE}"/>' + ''.join(f'<circle cx="{120 - 21 * rakas + 21 + 42 * i}" cy="202" r="11" fill="{GREEN}"/>' for i in range(rakas))
    return out


def cinq():
    """Les cinq prières de la journée, de l'aube à la nuit."""
    out = ''
    for i, name in enumerate(HEURES):
        x, y = ((8, 8), (124, 8), (8, 86), (124, 86), (66, 164))[i]
        out += f'<svg x="{x}" y="{y}" width="108" height="70" viewBox="0 12 240 156" preserveAspectRatio="xMidYMid slice">{heure(name, False)}</svg><circle cx="{x + 13}" cy="{y + 13}" r="11" fill="{GREEN_DARK}"/><text x="{x + 13}" y="{y + 18.5}" font-family="Arial, sans-serif" font-weight="700" font-size="16" fill="#fff" text-anchor="middle">{i + 1}</text>'
    return out


def imam():
    """L'imam devant, le rang derrière lui, de dos."""
    out = niche() + f'<path d="M20 240 L54 150 H186 L220 240 Z" fill="{GREEN_DARK}"/><path d="M34 236 L62 158 H178 L206 236" fill="none" stroke="{LINE}" stroke-width="2"/>' + glow(120, 90, 62)
    out += at(48, 34, .6, standing('bas', 120, SKINS[1], WHITE, back=True))
    return out + ''.join(at(x - 120 * .6, 104, .6, standing('bas', 120, sk, ro, back=True)) for x, sk, ro in ((38, SKINS[0], GREEN_SOFT), (92, SKINS[2], WHITE), (148, SKINS[1], YELLOW_SOFT), (202, SKINS[0], WHITE)))


def sermon():
    """L'imam parle, les gens assis écoutent."""
    out = f'<path d="M126 176 V92 H214 V176 Z" fill="#B98A55"/>' + ''.join(f'<rect x="{126 - 22 * i}" y="{116 + 20 * i}" width="24" height="{60 - 20 * i}" fill="{c}"/>' for i, c in ((1, '#A67846'), (2, '#96693B'))) + line('M126 92 H214', 6, YELLOW)
    out += at(170, 114, .74, seated(SKINS[1], WHITE, 'barbe')) + ''.join(line(f'M{136 - 12 * i} {22 - 7 * i + 6} Q{126 - 14 * i} 38 {136 - 12 * i} {48 + 7 * i}', 5, YELLOW) for i in range(3))
    out += f'<rect y="176" width="240" height="64" fill="{GREEN_DARK}"/>'
    return out + ''.join(at(x, 232, .62, seated(sk, ro, back=True)) for x, sk, ro in ((40, SKINS[0], GREEN_SOFT), (120, SKINS[2], WHITE), (200, SKINS[1], YELLOW_SOFT)))


def doute():
    """Une personne ne sait plus : le point d'interrogation."""
    out = niche() + mat() + at(108, 206, 1.12, seated(SKINS[0], WHITE, hands='silence', tilt=-6)) + glow(188, 70, 48)
    return out + line('M172 54 Q174 36 190 36 Q208 38 206 56 Q202 68 190 74 V84', 10, YELLOW) + f'<circle cx="190" cy="101" r="6.5" fill="{YELLOW}"/>'


def ne_pas_parler():
    waves = ''.join(line(f'M{142 + 14 * i} {86 - 9 * i} Q{152 + 17 * i} {98} {142 + 14 * i} {110 + 9 * i}', 7, YELLOW) for i in range(3))
    return at(108, 206, 1.05, seated(SKINS[0], WHITE)) + waves + barre()


def horloge():
    out = glow(120, 120, 108) + f'<circle cx="120" cy="120" r="78" fill="{WHITE}" stroke="{GREEN}" stroke-width="12"/>'
    out += ''.join(line(f'M{120 + 58 * math.cos(math.pi * k / 6):.1f} {120 + 58 * math.sin(math.pi * k / 6):.1f} L{120 + (48 if k % 3 == 0 else 53) * math.cos(math.pi * k / 6):.1f} {120 + (48 if k % 3 == 0 else 53) * math.sin(math.pi * k / 6):.1f}', 6 if k % 3 == 0 else 3, GREEN_DARK) for k in range(12))
    return out + line('M120 120 V78', 9, GREEN_DARK) + line('M120 120 L150 138', 9, YELLOW) + f'<circle cx="120" cy="120" r="8" fill="{GREEN_DARK}"/>'


def mouton():
    out = glow(120, 130, 100) + f'<ellipse cx="120" cy="206" rx="96" ry="14" fill="{SAND}"/>' + ''.join(line(f'M{x} 160 V200', 11, '#5A3A1E') for x in (76, 96, 144, 162))
    out += ''.join(f'<circle cx="{x}" cy="{y}" r="{q}" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/>' for x, y, q in ((66, 128, 24), (88, 108, 26), (120, 102, 28), (150, 112, 24), (164, 136, 22), (142, 154, 24), (108, 158, 26), (78, 152, 22)))
    out += f'<ellipse cx="116" cy="130" rx="50" ry="32" fill="{WHITE}"/>'
    out += f'<path d="M172 82 Q202 80 212 112 Q216 126 204 128 Q186 128 174 112 Q164 96 172 82 Z" fill="#5A3A1E"/>' + line('M172 88 Q150 78 152 100 Q158 112 168 102', 8, '#C9B37E') + '<ellipse cx="170" cy="112" rx="6" ry="11" fill="#48301A" transform="rotate(30 170 112)"/>'
    return out


def famille():
    out = f'<rect x="8" y="206" width="224" height="12" rx="6" fill="{GREEN_DARK}"/>' + glow(120, 130, 90)
    out += at(-16, 34, .84, standing('bas', 88)) + at(44, 32, .84, femme_debout(164, GREEN_SOFT, YELLOW_SOFT, SKINS[2]))
    return out + at(120 - 120 * .52, 102, .52, standing('bas', 120, SKINS[0], YELLOW_SOFT))


def marcher():
    """Un homme marche, de profil."""
    out = f'<rect y="206" width="240" height="34" fill="{SAND}"/>' + glow(120, 130, 96)
    out += line('M108 160 L84 200 L98 204', 15, SKINS[0]) + line('M128 160 L156 194 L170 192', 15, SKINS[0]) + tube('M124 96 L150 122 L168 114', 14, WHITE, EDGE) + f'<circle cx="174" cy="112" r="8" fill="{SKINS[0]}"/>'
    out += f'<rect x="111" y="64" width="15" height="24" rx="6" fill="{SKINS[0]}"/><path d="M106 82 Q92 86 92 104 L84 178 Q118 190 156 176 L142 104 Q142 86 130 82 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/>'
    return out + tube('M106 98 L88 128 L78 146', 14, WHITE, EDGE) + f'<circle cx="75" cy="153" r="8" fill="{SKINS[0]}"/>' + at(120, 52, 1.12, side_cap(0, 0, 0)) + line('M30 110 H58 M22 134 H50 M34 158 H56', 5, YELLOW)


def livre():
    return (glow(120, 124, 100) + f'<path d="M120 76 Q80 52 30 64 V180 Q80 168 120 192 Q160 168 210 180 V64 Q160 52 120 76 Z" fill="{GREEN}"/><path d="M120 82 Q84 62 42 70 V168 Q84 160 120 180 Q156 160 198 168 V70 Q156 62 120 82 Z" fill="{WHITE}" stroke="{EDGE}" stroke-width="2"/>'
            + line('M120 82 V180', 2.5, EDGE) + line('M58 92 Q84 88 104 98 M58 112 Q84 108 104 118 M58 132 Q84 128 104 138 M182 92 Q156 88 136 98 M182 112 Q156 108 136 118 M182 132 Q156 128 136 138', 4, SAND))


def savon():
    out = glow(120, 134, 92) + f'<ellipse cx="120" cy="190" rx="86" ry="16" fill="{SAND}"/><rect x="58" y="126" width="124" height="60" rx="24" fill="#8CCFA6"/><rect x="58" y="120" width="124" height="54" rx="24" fill="#B9E4C8"/><rect x="82" y="134" width="76" height="26" rx="13" fill="none" stroke="#8CCFA6" stroke-width="4"/>'
    return out + ''.join(f'<circle cx="{x}" cy="{y}" r="{q}" fill="{WATER_LIGHT}" fill-opacity=".7" stroke="{WHITE}" stroke-width="3"/>' for x, y, q in ((78, 98, 16), (108, 76, 11), (146, 94, 19), (176, 66, 12), (128, 48, 8)))


def tissu():
    out = glow(120, 124, 96) + line('M20 56 H220', 5, '#B98A55') + f'<path d="M62 56 H178 V164 Q164 176 149 164 Q134 152 120 164 Q106 176 91 164 Q76 152 62 164 Z" fill="{WASH}" stroke="{WATER}" stroke-width="2.5"/>'
    return out + line('M64 80 H176 M64 92 H176', 5, WHITE) + drops((80, 190), (112, 200), (142, 188), (166, 202))


def coeur():
    out = glow(120, 118, 108) + f'<path d="M120 196 Q34 138 40 86 Q46 48 82 48 Q108 50 120 78 Q132 50 158 48 Q194 48 200 86 Q206 138 120 196 Z" fill="{GREEN}"/>'
    return out + line('M64 92 Q66 70 84 68', 8, '#7CC49B')


QUIZ = {
    'ablution-visage': (visage(), 'Laver le visage'),
    'ablution-mains-poignets': (bras('main'), 'Main lavée jusqu’au poignet'),
    'ablution-bras-coudes': (bras('coude'), 'Bras lavé jusqu’au coude'),
    'ablution-bras-epaules': (bras('epaule'), 'Bras lavé jusqu’à l’épaule'),
    'ablution-orteils': (pied('orteils'), 'Seulement les orteils'),
    'ablution-pieds-chevilles': (pied('cheville'), 'Pied lavé jusqu’à la cheville'),
    'ablution-pieds-genoux': (pied('genou'), 'Jambe lavée jusqu’au genou'),
    'ablution-tete': (tete(), 'Passer les mains mouillées sur la tête'),
    'ablution-tete-retour': (tete(True), 'Passer les mains sur la tête, aller et retour'),
    'ablution-bouche': (bouche(), 'Se rincer la bouche'),
    'ablution-nez': (nez(), 'Rejeter l’eau du nez'),
    'ablution-oreilles': (oreilles(), 'Essuyer les oreilles'),
    'ablution-frotter': (dalk(), 'Frotter le bras en le lavant'),
    'ablution-siwak': (siwak(), 'Se frotter les dents avec le siwak'),
    'ablution-ordre': (quatre([visage(), bras('coude'), tete(), pied('cheville')]), 'Dans l’ordre : le visage, les bras, la tête, les pieds'),
    'ablutions': (ablutions(), 'Un homme fait ses ablutions'),
    'intention': (intention(), 'La main sur le cœur : l’intention'),
    'propre': (propre(), 'Un boubou propre'),
    'priere-takbir': (takbir(), 'Les mains levées : Allahou Akbar'),
    'priere-debout': (debout(), 'Debout dans la prière'),
    'priere-roukou': (roukou(), 'Penché, les mains sur les genoux'),
    'priere-soujoud': (soujoud(), 'Le front au sol'),
    'priere-assis': (assis_profil(), 'Assis, l’index levé'),
    'priere-salam': (salam(), 'Assis, la tête tourne à droite pour le salam'),
    'priere-rang': (rang(), 'Des hommes en rang pour prier'),
    'priere-voix': (voix(), 'Un homme à voix haute, un homme à voix basse'),
    'priere-ordre': (quatre([debout(), roukou(), soujoud(), assis_profil()]), 'Dans l’ordre : debout, penché, le front au sol, assis'),
}

LECONS = {
    'wazifa-cercle': (cercle(), 'Des hommes assis en cercle'),
    'femme-tasbih': (femme(), 'Une femme assise récite avec son chapelet'),
    'homme-tasbih': (seul(), 'Un homme assis récite seul avec son chapelet'),
    'moukadam': (moukadam(), 'Le moukadam donne le wird'),
    'silence': (silence(), 'Un homme, le doigt sur la bouche : on ne parle pas'),
    'tasbih': (tasbih(), 'Une main compte les perles du chapelet'),
    'matin': (ciel('matin'), 'Le matin, le soleil se lève'),
    'soir': (ciel('soir'), 'Le soir, le soleil descend'),
    'nuit': (ciel('nuit'), 'La nuit, la lune et les étoiles'),
    'freres': (freres(), 'Deux frères talibés se donnent la main'),
    'eau': (eau(), 'Un robinet remplit un seau d’eau'),
    'toilettes': (toilettes(), 'Une porte de toilettes et une satala'),
    'sommeil': (sommeil(), 'Un homme dort la nuit'),
    'couple': (couple(), 'Le mari et la femme'),
    'mere': (mere(), 'Une mère porte son bébé'),
    'calendrier': (calendrier(), 'Un calendrier, des jours cochés'),
    'lavage-corps': (lavage('corps'), 'L’eau coule sur tout le corps'),
    'lavage-tete': (lavage('tete'), 'L’eau coule sur la tête'),
    'lavage-droite': (lavage('droite'), 'L’eau coule sur le côté droit'),
    'lavage-gauche': (lavage('gauche'), 'L’eau coule sur le côté gauche'),
    'lune': (lune(), 'Le croissant de lune'),
    'ne-pas-manger': (ne_pas_manger(), 'Un plat et un verre barrés'),
    'kheud': (kheud(), 'Un homme mange la nuit'),
    'ndogou': (ndogou(), 'Des dattes et de l’eau, le soleil est couché'),
    'malade': (malade(), 'Une personne malade est couchée'),
    'voyage': (voyage(), 'Un car sur la route'),
    'donner': (donner(), 'Des mains donnent un plat'),
    'terre': (terre(), 'Les deux mains sur la terre'),
    'tayammum-visage': (tayammum_visage(), 'Passer les mains sur le visage'),
    'tayammum-mains': (tayammum_mains(), 'Passer une main sur l’autre'),
    'deux-soujoud': (deux_soujoud(), 'Deux fois le front au sol'),
    'cinq-prieres': (cinq(), 'Les cinq prières, de l’aube à la nuit'),
    'fadjr': (heure('fadjr'), 'L’aube, deux rakas'),
    'tisbar': (heure('tisbar'), 'Le soleil en haut, quatre rakas'),
    'takussan': (heure('takussan'), 'Le soleil descend, quatre rakas'),
    'timis': (heure('timis'), 'Le soleil est couché, trois rakas'),
    'guewe': (heure('guewe'), 'La nuit, quatre rakas'),
    'imam': (imam(), 'L’imam devant, le rang derrière lui'),
    'sermon': (sermon(), 'L’imam parle, les gens écoutent'),
    'doute': (doute(), 'Un homme ne sait plus'),
    'ne-pas-parler': (ne_pas_parler(), 'On ne parle pas'),
    'horloge': (horloge(), 'Une horloge'),
    'mouton': (mouton(), 'Un mouton'),
    'famille': (famille(), 'Un père, une mère et leur enfant'),
    'coeur': (coeur(), 'Un cœur'),
    'marcher': (marcher(), 'Un homme marche'),
    'livre': (livre(), 'Un livre ouvert'),
    'savon': (savon(), 'Du savon'),
    'tissu': (tissu(), 'Un tissu mouillé'),
    # Les mêmes heures sans les points : pour les questions
    'ciel-fadjr': (heure('fadjr', False), 'Le ciel avant le lever du soleil'),
    'ciel-tisbar': (heure('tisbar', False), 'Le soleil en haut du ciel'),
    'ciel-takussan': (heure('takussan', False), 'Le soleil descend'),
    'ciel-timis': (heure('timis', False), 'Le ciel après le coucher du soleil'),
    'ciel-guewe': (heure('guewe', False), 'La nuit'),
}

for folder, files in (('quiz', QUIZ), ('lecons', LECONS)):
    (OUT / folder).mkdir(parents=True, exist_ok=True)
    for name, (body, title) in files.items():
        (OUT / folder / f'{name}.svg').write_text(svg(body, title), encoding='utf-8')
print(f'{len(QUIZ) + len(LECONS)} illustrations → {OUT}')
