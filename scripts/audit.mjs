// node scripts/audit.mjs        → laporan saja
// node scripts/audit.mjs --fix  → perbaiki yang aman, lalu laporkan sisanya
import { readFileSync, writeFileSync } from 'fs'

const C = 'エキコサスセタチテハヒフヘムヨロワンㄹㅇ力'
const V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅣㅗㅛㅜㅠㅡ'
const ROMAN = { Kar: '力ㅏㄹ', Han: 'ハㅏン', Yongham: 'ヨㅗㅇハㅏム', Shiyongham: 'サハㅣヨㅗㅇハㅏム', Sekai: 'サㅔ力ㅏㅣ', Kana: '力ㅏンㅏ', Yinee: 'ヨㅣンㅣ' }
const TYPO = { 八: 'ハ', 匕: 'ヒ', 口: 'ロ', 工: 'エ', l: 'ㄹ' }

const bare = s => [...s].some((c, i, a) => V.includes(c) && !C.includes(a[i - 1] ?? ' '))
const problems = s => [
  [...new Set([...s].filter(c => !(C + V + ' ').includes(c)))].join('') || null,
  bare(s) ? 'vokal tanpa konsonan' : null,
].filter(Boolean).join(' | ')
const fix = s => {
  const t = (ROMAN[s.replace(/["]/g, '')] ?? s).replace(/[".?!]/g, '').replace(/[八匕口工l]/g, c => TYPO[c]).trim()
  return [...t].reduce((out, c) => out + (V.includes(c) && !C.includes(out.at(-1) ?? ' ') ? 'ㅇ' : '') + c, '')
}

const doFix = process.argv.includes('--fix')
let fixed = 0, left = 0
for (const name of ['vocab', 'vocab-v2', 'vocab-ui', 'vocab-compound', 'vocab-classical']) {
  const file = `src/${name}.csv`
  const lines = readFileSync(file, 'utf8').split('\n').map((line, i) => {
    const m = line.match(/^("[^"]*"|[^,]*)(,.*)$/s)
    if (!m) return line
    let [, hk, rest] = m
    if (doFix && problems(hk)) {
      const next = fix(hk)
      if (next !== hk) { console.log(`diperbaiki ${file}:${i + 1}  ${hk} → ${next}`); hk = next; fixed++ }
    }
    const p = problems(hk)
    if (p) { console.log(`${file}:${i + 1}  ${hk}${rest.trim()}   [${p}]`); left++ }
    return hk + rest
  })
  if (doFix) writeFileSync(file, lines.join('\n'))
}
console.log(`\n${fixed} diperbaiki, ${left} masih bermasalah`)
