import { compose, decompose } from './hankan.js'

// kata yang masih huruf Latin -> Hankana
const ROMAN = { Kar: '力ㅏㄹ', Han: 'ハㅏン', Yongham: 'ヨㅗㅇハㅏム', Shiyongham: 'サハㅣヨㅗㅇハㅏム', Sekai: 'サㅔ力ㅏㅣ', Kana: '力ㅏンㅏ', Yinee: 'ヨㅣンㅣ' }
// huruf kembar yang salah ketik
const TYPO = { 八: 'ハ', 匕: 'ヒ', 口: 'ロ', 工: 'エ', l: 'ㄹ' }

const POS = { N: 'noun', V: 'verb', ADJ: 'adjective', ADV: 'adverb', NUM: 'numeral', C: 'conjunction', PPR: 'proper noun', AFF: 'affix', P: 'pronoun', PTC: 'particle', ADP: 'adposition', AUX: 'auxiliary', I: 'interjection', PHR: 'phrase', DET: 'determiner' }
const TYPE = { PTC: 'grammar', ADP: 'grammar', AFF: 'grammar', PHR: 'phrase', I: 'phrase' }

const TOPICS = {
  food: 'apple,banana,coffee,cola,drink,eat,food,food and drink,fruit,mango,mangosteen,melon,milk,papaya,pizza,rice,spice,strawberry,tea,watermelon,water',
  animal: 'animal,bird,bull,cat,cockroach,deer,dog,dolphin,eagle,fish,insect,puma,snake,whale,wolf',
  nature: 'air,cloud,day,earth,fire,flower,forest,fog,grass,leaf,moon,mountain,moss,ocean,river,sea,sky,star,sun,sunflower,tree,wind,stone',
  people: 'ancestor,baby,boss,boy,brother,father,friend,girl,grandfather,grandmother,man,mother,parents,sister,woman',
  tech: 'algorithm,capacitor,circuit,computer,data,diode,electricity,engine,network,quantum,system,tech,technology',
}

const ROM = Object.fromEntries('エ: キ:kh コ:g サ:s ス:j セ:ts タ:t チ:ch テ:d ハ:h ヒ:p フ:f ヘ:b ム:m ヨ:y ロ:r ワ:w ン:n ㄹ:l ㅇ:ng 力:k ㅏ:a ㅐ:ae ㅑ:wa ㅒ:yu ㅓ:eo ㅔ:e ㅕ:au ㅖ:ye ㅗ:o ㅛ:uo ㅜ:u ㅠ:aw ㅡ:eu ㅣ:i'.split(' ').map(p => p.split(':')))
export const toRom = text => [...compose(text)].map(b => [...decompose(b)].map(c => ROM[c] ?? c).join('')).join('')

export const fixHk = s => ROMAN[s] ?? s.replace(/[八匕口工l]/g, c => TYPO[c])

// baris: hk,english,POS[,tags[,status[,replacedBy]]]   tags dipisah ;
export function parseVocab(raw, toIPA) {
  const seen = new Set()
  const out = []
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^([^,]+),(?:"([^"]*)"|([^,]*)),([A-Z]+)(?:,([^,]*))?(?:,([^,]*))?(?:,([^,]*))?\s*$/)
    if (!m) { if (line.trim()) console.warn('baris dilewati:', line); continue }
    const [, src, quoted, plain, pos, tags, status, replacedBy] = m
    const hk = fixHk(src.trim()), en = (quoted ?? plain).trim()
    const key = [hk, en.toLowerCase(), pos].join('|')
    if (seen.has(key)) continue // buang duplikat persis
    seen.add(key)
    const topics = Object.keys(TOPICS).filter(t => TOPICS[t].split(',').includes(en.toLowerCase()))
    out.push({
      id: 'w' + String(out.length + 1).padStart(4, '0'),
      hk, rom: toRom(hk), ipa: toIPA(hk), en, desc: '',
      type: TYPE[pos] ?? 'word', sub: POS[pos] ?? pos, level: 'core',
      status: status?.trim() || 'active', replacedBy: replacedBy?.trim() || '',
      tags: [...(tags?.trim() ? tags.trim().split(';') : ['v1']), ...topics],
    })
  }
  return out.sort((a, b) => a.en.localeCompare(b.en))
}