// node scripts/make-details.mjs  → isi src/details.json dengan kolom kosong untuk semua kata.
// Aman diulang: isian yang sudah ada tidak ditimpa atau dihapus.
import { createServer } from 'vite'
import { existsSync, readFileSync, writeFileSync } from 'fs'

const file = 'src/details.json'
const old = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
const { ENTRIES } = await server.ssrLoadModule('/src/data.js')
await server.close()

const empty = en => ({ senses: en.split('; ').map(x => ({ en: x, deep: '' })), examples: [], note: '', syn: [], ant: [], origin: [], history: '' })
const out = { ...old }
for (const e of ENTRIES) if (e.type !== 'grammar') out[[e.hk, e.en, e.sub].join('~')] ??= empty(e.en)

const water = Object.keys(out).find(k => k.split('~')[1] === 'water')
if (water && !old[water]) out[water] = { ...empty('water'),
  senses: [{ en: 'water', deep: 'A clear liquid that people drink.' }, { en: 'liquid', deep: 'Any fluid; the base of words such as juice, soup and ink.' }],
  examples: [['ヨㅣ スㅖム スㅖ', 'I drink water']] }

writeFileSync(file, JSON.stringify(out, null, 1))
console.log(Object.keys(out).length, 'kata di', file)
process.exit(0)