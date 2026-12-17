import { compose, decompose } from './hankan.js'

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

// data CONTOH, ganti dengan kamus asli nanti. IPA dihitung otomatis.
const e = d => ({ en: '', level: 'core', status: 'active', replacedBy: '', tags: ['v1'], ...d, ipa: toIPA(d.hk) })
export const ENTRIES = [
  e({ id: 'w0001', hk: '力ㅏ', rom: 'ka', en: 'water', type: 'word', sub: 'noun', desc: 'Sample definition', status: 'obsolete', replacedBy: 'w0007', tags: ['v1', 'nature'] }),
  e({ id: 'w0002', hk: 'ムㅣ', rom: 'mi', en: 'see', type: 'word', sub: 'verb', desc: 'Sample definition' }),
  e({ id: 'w0003', hk: 'サㅗ', rom: 'so', en: 'warm', type: 'word', sub: 'adjective', desc: 'Sample definition', level: 'common' }),
  e({ id: 'w0004', hk: 'ンㅔ', rom: 'ne', type: 'grammar', sub: 'particle', desc: 'Sample note: how a particle is used' }),
  e({ id: 'w0005', hk: 'ハㅏ タㅜ', rom: 'ha tu', en: 'good morning', type: 'phrase', sub: 'greeting', desc: 'Sample definition' }),
  e({ id: 'w0006', hk: 'ㄹㅗ', rom: 'lo', type: 'fact', sub: 'culture', desc: 'Sample fact about Hankanese' }),
  e({ id: 'w0007', hk: 'ㄹㅣ', rom: 'li', en: 'water', type: 'word', sub: 'noun', desc: 'Sample definition', tags: ['v2', 'nature'] }),
]
export const BY_ID = Object.fromEntries(ENTRIES.map(x => [x.id, x]))