import { compose, decompose } from './hankan.js'
import { parseVocab, evolve } from './vocab.js'
import raw from './vocab.csv?raw'
import raw2 from './vocab-v2.csv?raw'
import rawUi from './vocab-ui.csv?raw'
import rawC from './vocab-compound.csv?raw'

// [glyph, IPA, nama]
export const LETTERS = `エ ʔ エㅏㅣン,キ kʰ ㅇㅔキ,コ g コㅔ,サ s ㅇㅔサ,ス d͡ʑ スㅔ,セ t͡s セㅔテ,タ t タㅔ,チ t͡ɕ チㅔ,テ d テㅔ,ハ h ハㅏ,ヒ p ヒㅔ,フ ɸ ㅇㅔフ,ヘ b ヘㅔ,ム m ㅇㅔム,ヨ j ヨㅔ,ロ ɾ ㅇㅔロ,ワ ɰ ワㅔ,ン n ㅇㅔン,ㄹ l ㅇㅔㄹ,ㅇ ŋ ㅇㅣㅡㅇ,力 k 力ㅏ,ㅏ a ㅏ,ㅐ ɛ ㅐ,ㅑ wa ㅑ,ㅒ y ㅒ,ㅓ ʌ ㅓ,ㅔ e ㅔ,ㅕ au ㅕ,ㅖ je ㅖ,ㅗ o ㅗ,ㅛ uo ㅛ,ㅜ u ㅜ,ㅠ ɔ ㅠ,ㅡ ɯ ㅡ,ㅣ i ㅣ`
  .split(',').map(s => s.split(' '))

const IPA = Object.fromEntries(LETTERS)
// konsonan bawah (patchim): ditahan, tidak dilepas
const FINAL = { 力: 'k̚', コ: 'k̚', キ: 'k̚', タ: 't̚', テ: 't̚', チ: 't̚', ス: 't̚', セ: 't̚', サ: 't̚', ヒ: 'p̚', ヘ: 'p̚' }

export const toIPA = text => '/' + [...compose(text)].map(block => {
  const [a, b, f] = decompose(block)
  return (IPA[a] ?? a) + (b ? IPA[b] : '') + (f ? FINAL[f] ?? IPA[f] : '')
}).join('') + '/'

// baris: [normal, shift] — mengikuti layout on-screen (.kvks)
const row = (base, shift = base) => [...base].map((c, i) => [c, [...shift][i]])
export const ROWS = [
  row('1234567890'),
  row('エワㅡロタヨㅜㅣㅗヒ', 'ㅓㅕㅔㅐタㅒㅠㅖㅛヒ'),
  row('ㅏサテフコハス力ㄹ', 'ㅑサテフコハス力ㄹ'),
  row('セキチㅇヘンム'),
]

// kamus dibaca dari src/vocab.csv
// istilah antarmuka: v2 tapi bukan bagian 300 kata inti
const ui = parseVocab(rawUi, toIPA, 'u', 'v2').map(e => ({ ...e, level: 'common' }))
const compound = parseVocab(rawC, toIPA, 'c', 'v2').map(e => ({ ...e, level: 'common', tags: [...e.tags, 'compound'] }))
export const ENTRIES = [...evolve(parseVocab(raw, toIPA), parseVocab(raw2, toIPA, 'n', 'v2')), ...ui, ...compound].sort((a, b) => a.en.localeCompare(b.en))
export const BY_ID = Object.fromEntries(ENTRIES.map(x => [x.id, x]))