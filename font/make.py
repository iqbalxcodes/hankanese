# pip install fonttools brotli  ->  python font/make.py
import math
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

R = 31   # setengah tebal garis; ubah di sini kalau mau lebih tipis/tebal
RS = 26  # lebih tipis untuk konsonan-vokal-konsonan dengan vokal mendatar (ㅗ ㅜ ㅡ), supaya tidak sesak
C = 'エキコサスセタチテハヒフヘムヨロワンㄹㅇ力'  # urutan harus sama dengan src/hankan.js
V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅣㅗㅛㅜㅠㅡ'

# rangka huruf di kotak 100x100 (y ke bawah). ';' = garis baru, '*' = titik lengkung, 'O' = lingkaran
S = {
 'エ': '15,10 85,10;50,10 50,90;0,90 100,90',
 'キ': '15,25 85,8;5,60 95,42;40,0 62,100',
 'コ': '10,10 88,10 88,90 10,90',
 'サ': '0,28 100,28;28,5 28,60;72,5 72,55 72,88* 35,100',
 'ス': '12,10 80,10 65,62* 5,95;52,58 95,95',
 'セ': '0,42 95,22 68,58;30,0 30,75 30,92* 50,92 95,92',
 'タ': '45,0 35,30* 5,55;33,18 88,18 78,75* 15,100;30,42 70,68',
 'チ': '80,0 60,16* 18,20;0,48 100,48;55,18 55,48 55,85* 22,100',
 'テ': '18,8 82,8;0,42 100,42;55,42 55,82* 22,100',
 'ハ': '32,15 28,65* 0,92;65,12 82,50* 100,92',
 'ヒ': '20,0 20,75 20,92* 40,92 95,92;88,22 62,46* 20,52',
 'フ': '5,12 90,12 85,78* 20,98',
 'ヘ': '0,68 32,28 100,85',
 'ム': '48,5 10,88 88,76;68,50 98,100',
 'ヨ': '10,8 90,8 90,92 10,92;15,50 90,50',
 'ロ': '10,10 90,10 90,90 10,90 10,10',
 'ワ': '10,45 10,12 90,12 90,75* 28,100',
 'ン': '8,10 40,32;5,92 70,82* 95,15',
 'ㄹ': '10,0 90,0 90,50 10,50 10,100 90,100',
 'ㅇ': 'O',
 '力': '5,28 90,28 90,75 86,100* 62,95;48,0 48,62* 5,100',
 'ㅣ': '50,0 50,100',
 'ㅏ': '35,0 35,100;35,50 90,50',
 'ㅑ': '35,0 35,100;35,33 90,33;35,67 90,67',
 'ㅓ': '65,0 65,100;10,50 65,50',
 'ㅕ': '65,0 65,100;10,33 65,33;10,67 65,67',
 'ㅐ': '20,0 20,100;80,0 80,100;20,50 80,50',
 'ㅒ': '20,0 20,100;80,0 80,100;20,33 80,33;20,67 80,67',
 'ㅔ': '50,0 50,100;90,0 90,100;10,50 50,50',
 'ㅖ': '50,0 50,100;90,0 90,100;10,33 50,33;10,67 50,67',
 'ㅡ': '0,50 100,50',
 'ㅗ': '0,80 100,80;50,10 50,80',
 'ㅛ': '0,80 100,80;33,10 33,80;67,10 67,80',
 'ㅜ': '0,20 100,20;50,20 50,90',
 'ㅠ': '0,20 100,20;33,20 33,90;67,20 67,90',
}

def lines(ch):
    if S[ch] == 'O':
        yield [(50 + 48 * math.cos(i / 32 * math.tau), 50 + 48 * math.sin(i / 32 * math.tau)) for i in range(33)]
        return
    for part in S[ch].split(';'):
        pts = [(tuple(map(float, p.rstrip('*').split(','))), p.endswith('*')) for p in part.split()]
        out, i = [pts[0][0]], 1
        while i < len(pts):
            p, curve = pts[i]
            if curve:  # bezier kuadratik
                a, b = out[-1], pts[i + 1][0]
                out += [tuple((1-t)**2*a[k] + 2*(1-t)*t*p[k] + t*t*b[k] for k in (0, 1))
                        for t in (j / 10 for j in range(1, 11))]
                i += 2
            else:
                out.append(p)
                i += 1
        yield out

# garis digambar SETELAH diskalakan, jadi tebalnya selalu sama
def draw(ch, box, R=R):
    x0, y0, x1, y1 = box
    pen = TTGlyphPen(None)
    k = R / math.cos(math.pi / 8)
    for line in lines(ch):
        P = [(x0 + x / 100 * (x1 - x0), y1 - y / 100 * (y1 - y0)) for x, y in line]
        for x, y in P:  # ujung & sambungan bulat
            pen.qCurveTo(*[(round(x + k * math.cos(-i * math.pi / 4)), round(y + k * math.sin(-i * math.pi / 4))) for i in range(8)], None)
            pen.closePath()
        for (ax, ay), (bx, by) in zip(P, P[1:]):
            d = math.hypot(bx - ax, by - ay)
            if not d:
                continue
            nx, ny = -(by - ay) / d * R, (bx - ax) / d * R
            q = [(ax + nx, ay + ny), (bx + nx, by + ny), (bx - nx, by - ny), (ax - nx, ay - ny)]
            pen.moveTo((round(q[0][0]), round(q[0][1])))
            for x, y in q[1:]:
                pen.lineTo((round(x), round(y)))
            pen.closePath()
    return pen.glyph()

# (vokal tegak?, ada konsonan bawah?): kotak konsonan, vokal, bawah
LAYOUT = {
  (True, False):  [(70, 0, 530, 760), (610, -60, 970, 820)],
  (True, True):   [(80, 430, 530, 830), (610, 370, 970, 850), (170, -80, 830, 260)],
  (False, False): [(150, 355, 850, 850), (110, -90, 890, 240)],
  (False, True):  [(170, 535, 830, 870), (120, 330, 880, 480), (170, -110, 830, 235)],
}

glyphs, cmap, parts = {'.notdef': TTGlyphPen(None).glyph()}, {}, {}
for i, ch in enumerate(C + V):  # huruf tunggal
    glyphs[f'u{i}'] = draw(ch, (110, -40, 890, 800))
    cmap[ord(ch)] = f'u{i}'

def part(ch, box, r=R):
    if (ch, box, r) not in parts:
        parts[ch, box, r] = name = f'p{len(parts)}'
        glyphs[name] = draw(ch, box, r)
    return parts[ch, box, r]

for ci, c in enumerate(C):
    for vi, v in enumerate(V):
        for fi, f in enumerate([''] + list(C)):
            boxes = LAYOUT[vi < 9, bool(f)]
            names = [part(ch, box, RS if vi >= 9 and f else R) for ch, box in zip([c, v, f], boxes) if ch]
            pen = TTGlyphPen(glyphs)
            for n in names:
                pen.addComponent(n, (1, 0, 0, 1, 0, 0))
            name = f's{ci}_{vi}_{fi}'
            glyphs[name] = pen.glyph()
            cmap[0xF0000 + (ci * len(V) + vi) * (len(C) + 1) + fi] = name

order = list(glyphs)
fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder(order)
fb.setupCharacterMap(cmap)
fb.setupGlyf(glyphs)
glyf = fb.font['glyf']
fb.setupHorizontalMetrics({n: (1000, getattr(glyf[n], 'xMin', 0)) for n in order})
fb.setupHorizontalHeader(ascent=880, descent=-120)
fb.setupNameTable({'familyName': 'HankanBlocks', 'styleName': 'Regular'})
fb.setupOS2(sTypoAscender=880, sTypoDescender=-120, usWinAscent=880, usWinDescent=120)
fb.setupPost(keepGlyphNames=False)
fb.font.flavor = 'woff2'
fb.save('src/hankan.woff2')