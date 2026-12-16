import { compose, decompose } from './hankan.js'

// [glyph, IPA, nama]
export const LETTERS = `エ ʔ エㅏㅣン,キ kʰ ㅇㅔキ,コ g コㅔ,サ s ㅇㅔサ,ス d͡ʑ スㅔ,セ t͡s セㅔテ,タ t タㅔ,チ t͡ɕ チㅔ,テ d テㅔ,ハ h ハㅏ,ヒ p ヒㅔ,フ ɸ ㅇㅔフ,ヘ b ヘㅔ,ム m ㅇㅔム,ヨ j ヨㅔ,ロ ɾ ㅇㅔロ,ワ ɰ ワㅔ,ン n ㅇㅔン,ㄹ l ㅇㅔㄹ,ㅇ ŋ ㅇㅣㅡㅇ,力 k 力ㅏ,ㅏ a ㅏ,ㅐ ɛ ㅐ,ㅑ wa ㅑ,ㅒ y ㅒ,ㅓ ʌ ㅓ,ㅔ e ㅔ,ㅕ au ㅕ,ㅖ je ㅖ,ㅗ o ㅗ,ㅛ uo ㅛ,ㅜ u ㅜ,ㅠ ɔ ㅠ,ㅡ ɯ ㅡ,ㅣ i ㅣ`
  .split(',').map(s => s.split(' '))

const IPA = Object.fromEntries(LETTERS)
IPA['カ'] = IPA['力']
// konsonan bawah (patchim): ditahan, tidak dilepas
const FINAL = { 力: 'k̚', カ: 'k̚', コ: 'k̚', キ: 'k̚', タ: 't̚', テ: 't̚', チ: 't̚', ス: 't̚', セ: 't̚', サ: 't̚', ヒ: 'p̚', ヘ: 'p̚' }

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
const e = (hk, rom, type, sub, desc) => ({ hk, rom, ipa: toIPA(hk), type, sub, desc })
export const ENTRIES = [
  e('力ㅏ', 'ka', 'word', 'noun', 'Sample word: water'),
  e('ムㅣ', 'mi', 'word', 'verb', 'Sample word: to see'),
  e('サㅗ', 'so', 'word', 'adjective', 'Sample word: warm'),
  e('ンㅔ', 'ne', 'grammar', 'particle', 'Sample note: how a particle is used'),
  e('ハㅏ タㅜ', 'ha tu', 'phrase', 'greeting', 'Sample phrase: good morning'),
  e('ㄹㅗ', 'lo', 'fact', 'culture', 'Sample fact about Hankanese'),
]