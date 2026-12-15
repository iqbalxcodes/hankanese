// [glyph, IPA, nama] — ganti/tambah huruf di sini
export const LETTERS = `エ ʔ エㅏㅣン,キ ks ㅇㅔキ,コ g コㅔ,サ s ㅇㅔサ,ス d͡ʑ スㅔ,セ z セㅔテ,タ t タㅔ,チ t͡ʃ チㅔ,テ d テㅔ,ハ h ハㅏ,ヒ p ヒㅔ,フ f ㅇㅔフ,ヘ b ヘㅔ,ム m ㅇㅔム,ヨ j ヨㅔ,ロ ɾ ㅇㅔロ,ワ ɰ ワㅔ,ン n ㅇㅔン,ㄹ l ㅇㅔㄹ,ㅇ ŋ ㅇㅣㅡㅇ,力 k 力ㅏ,ㅏ a ㅏ,ㅐ ɛ ㅐ,ㅑ oa ㅑ,ㅒ ʏ ㅒ,ㅓ ʌ ㅓ,ㅔ e ㅔ,ㅕ ao ㅕ,ㅖ ie ㅖ,ㅗ o ㅗ,ㅛ uo ㅛ,ㅜ u ㅜ,ㅠ ɔ ㅠ,ㅡ ɯ ㅡ,ㅣ i ㅣ`
  .split(',').map(s => s.split(' '))

// baris: [normal, shift] — mengikuti layout on-screen (.kvks)
const row = (base, shift = base) => [...base].map((c, i) => [c, [...shift][i]])
export const ROWS = [
  row('1234567890'),
  row('エワㅡロタヨㅜㅣㅗヒ', 'ㅓㅕㅔㅐタㅒㅠㅖㅛヒ'),
  row('ㅏサテフコハス力ㄹ', 'ㅑサテフコハス力ㄹ'),
  row('セキチㅇヘンム'),
]

// data CONTOH, ganti dengan kamus asli nanti
const e = (hk, rom, ipa, type, sub, desc) => ({ hk, rom, ipa, type, sub, desc })
export const ENTRIES = [
  e('力ㅏ', 'ka', '/ka/', 'word', 'noun', 'Sample word: water'),
  e('ムㅣ', 'mi', '/mi/', 'word', 'verb', 'Sample word: to see'),
  e('サㅗ', 'so', '/so/', 'word', 'adjective', 'Sample word: warm'),
  e('ンㅔ', 'ne', '/ne/', 'grammar', 'particle', 'Sample note: how a particle is used'),
  e('ハㅏ タㅜ', 'ha tu', '/ha tu/', 'phrase', 'greeting', 'Sample phrase: good morning'),
  e('ㄹㅗ', 'lo', '/lo/', 'fact', 'culture', 'Sample fact about Hankanese'),
]
