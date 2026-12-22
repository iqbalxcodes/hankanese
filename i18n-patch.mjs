// sekali pakai: node i18n-patch.mjs
import { readFileSync, writeFileSync } from 'fs'
const file = 'src/main.jsx'
const PAGES = JSON.parse(readFileSync('src/i18n-pages.json'))
let s = readFileSync(file, 'utf8')
if (s.includes('i18n-pages')) throw new Error('sudah pernah dipatch')

// buang Home lama (dobel)
const a = s.indexOf('// Home = satu halaman panjang'), b = s.indexOf('const WORDS =')
if (a >= 0 && b > a) s = s.slice(0, a) + s.slice(b)

const sub = (from, to) => { const ok = s.includes(from); if (ok) s = s.replaceAll(from, () => to); return ok }
for (const k in PAGES) sub(`>${k}<`, `>{tr(hk, ${JSON.stringify(k)})}<`)

const flagEn = 'The flag of Hankanese is a sunflower. The v1 word for "sunflower" is the same as the name of the writing system, <Blocks text="ハㅏン力ㅏンㅏ" />.'
const flagHk = 'タㅜㅇ 力ㅜ力 コㅔ ハㅏン力ㅏンㅏ ンㅜン ハㅑ 力ㅏン. ムㅏㅇ v1 コㅔ "ハㅑ 力ㅏン" テㅜㅇ ムㅣㅇ コㅔ タㅜㅇ ムㅏㅇ, ハㅏン力ㅏンㅏ.'
const rest = [
  [flagEn, `{hk ? <Blocks text={${JSON.stringify(flagHk)}} /> : <>${flagEn}</>}`],
  ['placeholder="Hankanese script input (coming soon)"', "placeholder={txt(hk, 'Hankanese script input (coming soon)')}"],
  ['<span>{t}</span></div>)}', '<span>{tr(hk, t)}</span></div>)}'],
  ['<h2>{r.title}</h2>', '<h2>{tr(hk, r.title)}</h2>'],
  ['<p>{r.note}</p>', '<p>{tr(hk, r.note)}</p>'],
  ["import { DETAILS } from './details'", "import { DETAILS } from './details'\nimport PAGES from './i18n-pages.json'\nObject.assign(HK, PAGES)"],
]
for (const [from, to] of rest) if (!sub(from, to)) console.warn('tidak ketemu:', from.slice(0, 60))
writeFileSync(file, s)
console.log('selesai')
