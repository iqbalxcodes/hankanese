// Penerjemah tanpa server dan tanpa AI: kamus + beberapa aturan sederhana.
import { ENTRIES } from './data'

const rank = e => e.levels.includes('core') ? 0 : e.levels.includes('common') ? 1 : 2
const usable = ENTRIES.filter(e => e.type !== 'grammar' && e.status === 'active' && e.en && !/[()]/.test(e.en)).sort((a, b) => rank(a) - rank(b))
const EN = new Map(), HKX = new Map()
for (const e of usable) {
  for (const n of e.en.split('; ')) { const k = n.trim().toLowerCase(); if (!EN.has(k)) EN.set(k, e) }
  if (!HKX.has(e.hk)) HKX.set(e.hk, e)
}

const HE = 'he/she/it/etc'
const PRON = { i: 'i', me: 'i', my: 'i', you: 'you', your: 'you', he: HE, she: HE, it: HE, him: HE, her: HE, his: HE, its: HE, we: 'we', us: 'we', our: 'we', they: 'they', them: 'they', their: 'they' }
const POSS = new Set(['my', 'your', 'his', 'her', 'its', 'our', 'their'])
const DROP = new Set(['the', 'a', 'an', 'is', 'am', 'are', 'be', 'been', 'was', 'were', 'do', 'does', 'did'])
const IRR = { ate: 'eat', went: 'go', saw: 'see', came: 'come', gave: 'give', made: 'make', knew: 'know', said: 'say', took: 'take', drank: 'drink', slept: 'sleep', ran: 'run', sat: 'sit', stood: 'stand', wrote: 'write', bought: 'buy', sold: 'sell', paid: 'pay', found: 'find', thought: 'think', felt: 'feel', met: 'meet', sent: 'send', held: 'hold', built: 'build', taught: 'teach', heard: 'hear' }
const PAST = Object.fromEntries(Object.entries(IRR).map(([p, b]) => [b, p]))
const SUFFIX = [[/ied$/, w => w.slice(0, -3) + 'y', 'past'], [/ed$/, w => w.slice(0, -2), 'past'], [/ed$/, w => w.slice(0, -1), 'past'],
  [/ing$/, w => w.slice(0, -3), 'ing'], [/ing$/, w => w.slice(0, -3) + 'e', 'ing'], [/ies$/, w => w.slice(0, -3) + 'y', 'pl'], [/es$/, w => w.slice(0, -2), 'pl'], [/s$/, w => w.slice(0, -1), 'pl']]

const find = w => EN.get(PRON[w] ?? w)
// bentuk dasar sebuah kata Inggris: tak beraturan, lalu apa adanya, lalu akhiran
const base = w => {
  if (!w) return null
  if (IRR[w] && find(IRR[w])) return { e: find(IRR[w]), past: true }
  if (find(w)) return { e: find(w) }
  for (const [re, fn, tag] of SUFFIX) if (re.test(w) && find(fn(w))) return { e: find(fn(w)), [tag]: true }
  return null
}

export function enToHk(input) {
  const s = input.toLowerCase().replace(/won't/g, 'will not').replace(/can't/g, 'can not').replace(/n't\b/g, ' not')
  const toks = s.match(/[a-z']+|\?/g) ?? []
  const out = [], rows = []
  const push = (e, from, note = '') => { out.push({ hk: e.hk }); rows.push([from, e.hk, note]) }
  for (let i = 0; i < toks.length; i++) {
    const w = toks[i]
    if (w === '?') continue
    const ph = [3, 2].map(n => toks.slice(i, i + n).join(' ')).find((p, k) => EN.has(p) && toks.length >= i + 3 - k)
    if (ph) { push(EN.get(ph), ph); i += ph.split(' ').length - 1; continue }
    if (DROP.has(w)) { rows.push([w, '', 'no word needed']); continue }
    if (w === 'to' && base(toks[i + 1])?.e.sub === 'verb') { rows.push([w, '', 'verbs go side by side']); continue }
    if (w === 'will') { push(EN.get('future'), w, 'future particle'); continue }
    if (w === 'not') { push(EN.get('not'), w); continue }
    if (POSS.has(w)) { // my big house -> house big [possessive] I
      const a = base(toks[i + 1]), b = a?.e.sub === 'adjective' ? base(toks[i + 2]) : null
      const noun = b ?? a
      if (noun?.e.sub === 'noun') {
        push(noun.e, toks[i + (b ? 2 : 1)])
        if (b) push(a.e, toks[i + 1], 'describer goes after')
        push(EN.get('possessive'), w, 'owner comes after')
        push(find(w), w)
        i += b ? 2 : 1
        continue
      }
    }
    const b = base(w)
    if (!b) { out.push({ src: w }); rows.push([w, '', 'not in the dictionary']); continue }
    if (b.e.sub === 'adjective') { // big house -> house big
      const n = base(toks[i + 1])
      if (n?.e.sub === 'noun') { push(n.e, toks[i + 1]); push(b.e, w, 'describer goes after'); i++; continue }
    }
    push(b.e, w, b.pl ? 'plural is not marked' : b.ing ? 'no separate -ing form' : '')
    if (b.past) push(EN.get('past'), '', 'past particle goes after the verb')
  }
  if (toks.includes('?')) push(EN.get('question'), '?', 'question particle goes last')
  return { pieces: out, text: out.filter(p => p.hk).map(p => p.hk).join(' '), rows, unknown: out.filter(p => p.src).map(p => p.src) }
}

const BE = { I: 'am', you: 'are', we: 'are', they: 'are' }
const POSSEN = { I: 'my', you: 'your', we: 'our', they: 'their', [HE]: 'his/her' }
const SHOW = { [HE]: 'he/she/it' }
const gloss = e => e.en.split('; ')[0]
const pastOf = v => PAST[v] ?? (v.endsWith('e') ? v + 'd' : v + 'ed')

export function hkToEn(input) {
  const toks = input.trim().split(/\s+/).filter(Boolean)
  const PART = {}
  for (const n of ['past', 'future', 'not', 'question', 'possessive', 'plural', 'topic']) if (EN.get(n)) PART[EN.get(n).hk] = n
  const out = [], rows = []
  let ask = false, topicAt = -1
  for (let i = 0; i < toks.length; i++) {
    const ph = [3, 2].map(n => toks.slice(i, i + n).join(' ')).find((p, k) => HKX.has(p) && toks.length >= i + 3 - k)
    const t = ph ?? toks[i]
    if (ph) i += ph.split(' ').length - 1
    const part = !ph && PART[t]
    const prev = out[out.length - 1]
    if (part === 'past') { if (prev?.e?.sub === 'verb') prev.past = true; rows.push([t, '', 'past particle']); continue }
    if (part === 'future') { out.push({ w: 'will' }); rows.push([t, 'will', '']); continue }
    if (part === 'not') { out.push({ neg: true }); rows.push([t, 'not', '']); continue }
    if (part === 'question') { ask = true; rows.push([t, '?', 'question particle']); continue }
    if (part === 'topic') { topicAt = out.length; rows.push([t, '', 'topic marker, not translated']); continue }
    if (part === 'plural' && prev) { prev.w += 's'; rows.push([t, 's', 'plural']); continue }
    if (part === 'possessive' && prev) {
      const o = HKX.get(toks[i + 1] ?? '')
      if (o?.sub === 'pronoun') { prev.w = POSSEN[gloss(o)] + ' ' + prev.w; rows.push([t, '', 'owner follows: ' + gloss(o)]); i++; continue }
    }
    const e = HKX.get(t)
    if (!e) { out.push({ w: '[' + t + ']', unk: true }); rows.push([t, '', 'not in the dictionary']); continue }
    out.push({ w: gloss(e), e }); rows.push([t, gloss(e), e.sub])
  }
  const words = []
  out.forEach((it, k) => {
    const before = out[k - 1]
    if (it.neg) { const nx = out[k + 1]; words.push(nx?.e?.sub === 'verb' ? 'do not' : (before?.e?.sub === 'pronoun' ? BE[gloss(before.e)] ?? 'is' : 'is') + ' not'); return }
    if (it.e?.sub === 'adjective' && before?.e?.sub === 'pronoun') words.push(BE[gloss(before.e)] ?? 'is')
    else if (it.e?.sub === 'adjective' && before?.e?.sub === 'noun' && !before.w.includes(' ') && topicAt !== k) { words.splice(words.length - 1, 0, it.w); return } // house big -> big house
    else if (it.e?.sub === 'adjective' && before?.e?.sub === 'noun') words.push('is')
    words.push(it.past ? pastOf(it.w) : SHOW[it.w] ?? it.w)
  })
  let text = words.join(' ')
  text = text ? text[0].toUpperCase() + text.slice(1) + (ask ? '?' : '.') : ''
  return { pieces: out.map(p => ({ en: p.w, src: p.unk ? p.w : undefined })), text, rows, unknown: out.filter(p => p.unk).map(p => p.w.slice(1, -1)) }
}
