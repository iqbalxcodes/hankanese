# python font/make.py  (butuh fonttools, brotli, Noto Sans CJK)
from fontTools.ttLib import TTCollection
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.boundsPen import BoundsPen

C = 'エキコサスセタチテハヒフヘムヨロワンㄹㅇ力カ'
V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅣㅗㅛㅜㅠㅡ'
TALL = V[:9]  # vokal di kanan; sisanya di bawah
src = next(f for f in TTCollection('/usr/share/fonts/opentype/noto/NotoSansCJK-Medium.ttc').fonts
           if f['name'].getDebugName(1).startswith('Noto Sans CJK KR'))
gs, cmap = src.getGlyphSet(), src.getBestCmap()

glyphs, bounds = {'.notdef': TTGlyphPen(None).glyph()}, {}
for ch in C + V:
    g = gs[cmap[ord(ch)]]
    pen = TTGlyphPen(None)
    g.draw(Cu2QuPen(pen, 1.0, reverse_direction=True))
    glyphs[ch] = pen.glyph()
    b = BoundsPen(gs); g.draw(b); bounds[ch] = b.bounds

def place(ch, box, stretch):
    x0, y0, x1, y1 = bounds[ch]
    bx0, by0, bx1, by1 = box
    sx, sy = (bx1 - bx0) / (x1 - x0), (by1 - by0) / (y1 - y0)
    sx, sy = min(sx, sy * stretch, 1), min(sy, sx * stretch, 1)
    dx = (bx0 + bx1) / 2 - sx * (x0 + x1) / 2
    dy = (by0 + by1) / 2 - sy * (y0 + y1) / 2
    return (ch, (sx, 0, 0, sy, round(dx), round(dy)))

# kotak (x0, y0, x1, y1): [konsonan, vokal, konsonan bawah]
LAYOUT = {
  (True, False):  [(40, -60, 610, 820), (660, -90, 960, 850)],
  (True, True):   [(40, 360, 610, 840), (660, 330, 960, 870), (150, -110, 850, 290)],
  (False, False): [(150, 290, 850, 850), (50, -100, 950, 230)],
  (False, True):  [(180, 500, 820, 870), (50, 260, 950, 460), (180, -120, 820, 220)],
}
mapping = {}
for ci, c in enumerate(C):
    for vi, v in enumerate(V):
        for fi, f in enumerate([''] + list(C)):
            box = LAYOUT[(v in TALL, bool(f))]
            parts = [place(c, box[0], 1.5), place(v, box[1], 1.1)] + ([place(f, box[2], 1.5)] if f else [])
            pen = TTGlyphPen(glyphs)
            for name, t in parts:
                pen.addComponent(name, t)
            name = f's{ci}_{vi}_{fi}'
            glyphs[name] = pen.glyph()
            mapping[0xF0000 + (ci * len(V) + vi) * (len(C) + 1) + fi] = name

order = list(glyphs)
fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder(order)
fb.setupCharacterMap(mapping)
fb.setupGlyf(glyphs)
glyf = fb.font['glyf']
fb.setupHorizontalMetrics({n: (1000, getattr(glyf[n], 'xMin', 0)) for n in order})
fb.setupHorizontalHeader(ascent=880, descent=-120)
fb.setupNameTable({'familyName': 'HankanBlocks', 'styleName': 'Regular'})
fb.setupOS2(sTypoAscender=880, sTypoDescender=-120, usWinAscent=880, usWinDescent=120)
fb.setupPost(keepGlyphNames=False)
fb.font.flavor = 'woff2'
fb.save('src/hankan.woff2')
