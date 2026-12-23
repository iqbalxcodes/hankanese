// alphabet.js
import { decompose } from './hankan.js'

// urutan alfabet Hankana: konsonan dulu, lalu vokal
export const ORDER = 'エハ力キコタテサセチスヨヒフヘムロㄹンワㅇㅏㅐㅔㅣㅓㅡㅗㅛㅜㅠㅒㅑㅕㅖ'
const key = s => [...decompose(s)].map(c => ORDER.indexOf(c))
export const hkCompare = (a, b) => {
  const x = key(a), y = key(b)
  for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] - y[i]
  return x.length - y.length
}
