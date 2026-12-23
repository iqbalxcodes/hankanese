import { compose, decompose } from './hankan.js'
import { parseVocab, evolve, toRom } from './vocab.js'
import raw from './vocab.csv?raw'
import raw2 from './vocab-v2.csv?raw'
import rawUi from './vocab-ui.csv?raw'
import rawC from './vocab-compound.csv?raw'
import rawK from './vocab-classical.csv?raw'
import { RULES } from './grammar.js'

// [glyph, IPA, nama]
export const LETTERS = `エ ʔ エㅏㅣン,キ kʰ ㅇㅔキ,コ g コㅔ,サ s ㅇㅔサ,ス d͡ʑ スㅔ,セ t͡s セㅔテ,タ t タㅔ,チ t͡ɕ チㅔ,テ d テㅔ,ハ h ハㅏ,ヒ p ヒㅔ,フ ɸ ㅇㅔフ,ヘ b ヘㅔ,ム m ㅇㅔム,ヨ j ヨㅔ,ロ ɾ ㅇㅔロ,ワ ɰ ワㅔ,ン n ㅇㅔン,ㄹ l ㅇㅔㄹ,ㅇ ŋ ㅇㅣㅡㅇ,力 k 力ㅏ,ㅏ a ㅏ,ㅐ ɛ ㅐ,ㅑ wa ㅑ,ㅒ y ㅒ,ㅓ ʌ ㅓ,ㅔ e ㅔ,ㅕ au ㅕ,ㅖ je ㅖ,ㅗ o ㅗ,ㅛ uo ㅛ,ㅜ u ㅜ,ㅠ ɔ ㅠ,ㅡ ɯ ㅡ,ㅣ i ㅣ`
  .split(',').map(s => s.split(' '))

const IPA = Object.fromEntries(LETTERS)
// konsonan bawah (patchim): ditahan, tidak dilepas
const FINAL = { 力: 'k̚', コ: 'k̚', キ: 'k̚', タ: 't̚', テ: 't̚', チ: 't̚', ス: 't̚', セ: 't̚', サ: 't̚', ヒ: 'p̚', ヘ: 'p̚' }

export const toIPA = text => '/' + [...compose(text)].map(block => {
  const [a, b, f] = decompose(block)
  return (a === 'ㅇ' && b ? '' : IPA[a] ?? a) + (b ? IPA[b] : '') + (f ? FINAL[f] ?? IPA[f] : '')
}).join('') + '/'

// baris: [normal, shift] — mengikuti layout on-screen (.kvks)
const row = (base, shift = base) => [...base].map((c, i) => [c, [...shift][i]])
export const ROWS = [
  row('1234567890'),
  row('エワㅡロタヨㅜㅣㅗヒ', 'ㅓㅕㅔㅐタㅒㅠㅖㅛヒ'),
  row('ㅏサテフコハス力ㄹ', 'ㅑサテフコハス力ㄹ'),
  row('セキチㅇヘンム'),
]

// kamus: v1 + v2 inti, istilah antarmuka, dan kata gabungan
const v2 = parseVocab(raw2, toIPA, 'n', 'v2')
// kata inti: bentuk Hankan -> arti Inggris (untuk menunjukkan penyusun kata gabungan)
const CORE = Object.fromEntries(v2.map(e => [e.hk, e.en.split('; ')[0]]))
const withParts = e => {
  const parts = e.hk.split(' ').map(h => [h, CORE[h]])
  return parts.length > 1 && parts.every(p => p[1]) ? { ...e, parts } : e
}
// compound ditulis rapat; di CSV tetap berspasi supaya bagian penyusunnya ketahuan
export const JOINED = {} // bentuk berspasi -> bentuk rapat
const join = e => {
  const hk = e.hk.replaceAll(' ', '')
  JOINED[e.hk] = hk
  return { ...e, hk, rom: toRom(hk), ipa: toIPA(hk), extra: e.hk }
}
const ui = parseVocab(rawUi, toIPA, 'u', 'v2').map(e => join(withParts(e)))
const compound = parseVocab(rawC, toIPA, 'c', 'v2').map(e => join(withParts({ ...e, tags: [...e.tags, 'compound'] })))
// kata klasik / puitis untuk nama (tag: name, family-name)
const classical = parseVocab(rawK, toIPA, 'k', 'v1')

// kartu grammar ikut bisa dicari, jenisnya "grammar"
const rules = RULES.map(r => {
  const hk = r.hk ?? r.ex[0][0]
  return { id: 'g_' + r.id, hk, rom: toRom(hk), ipa: toIPA(hk), en: r.title, desc: r.note, type: 'grammar', sub: r.sub, status: 'active',
    replacedBy: '', tags: ['grammar'], core: true, ex: r.ex.map(([x, en]) => ({ hk: x, rom: toRom(x), ipa: toIPA(x), en })),
    extra: r.ex.map(([x, en]) => x + ' ' + en).join(' ') }
})

// tingkat (bisa lebih dari satu): core = 300 kata inti v2; common = semua v2; uncommon = v1; obscure = v1 yang sudah digantikan
const levelsOf = e => e.type === 'grammar' ? ['common'] : e.core ? ['core', 'common'] : e.tags.includes('v2') ? ['common'] : e.status === 'obsolete' ? ['obscure'] : ['uncommon']
export const ENTRIES = [...evolve(parseVocab(raw, toIPA), v2), ...ui, ...compound, ...classical, ...rules]
  .map(e => { const levels = levelsOf(e); return { ...e, levels, all: [...levels, ...e.tags] } }).sort((a, b) => a.en.localeCompare(b.en))
export const BY_ID = Object.fromEntries(ENTRIES.map(x => [x.id, x]))

// semua tag untuk baris filter: tingkat dulu, lalu tag penting, lalu sisanya menurut jumlah
const count = {}
for (const e of ENTRIES) for (const t of e.all) count[t] = (count[t] || 0) + 1
const first = ['core', 'common', 'uncommon', 'obscure', 'name', 'family-name', 'classical', 'poetic', 'compound', 'grammar', 'v1', 'v2']
export const TAGS = [...first.filter(t => count[t]), ...Object.keys(count).filter(t => !first.includes(t)).sort((a, b) => count[b] - count[a])]