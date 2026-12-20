import { compose, decompose } from './hankan.js'

// Bunyi Hankana ditiru dengan suara Korea (ko) dan Jepang (ja) dari eSpeak NG.
// Hankana -> Hangul: [inisial, inisial bila diikuti ㅗ/ㅜ/ㅡ dst tidak dipakai]
const L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
const M = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'
const T = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'
const hangul = (l, m, t = '') => String.fromCharCode(0xAC00 + (L.indexOf(l) * 21 + M.indexOf(m)) * 28 + T.indexOf(t || ' '))

const INIT = { エ: 'ㅇ', ㅇ: 'ㅇ', 力: 'ㄲ', キ: 'ㅋ', コ: 'ㄱ', チ: 'ㅈ', ス: 'ㅈ', サ: 'ㅅ', セ: 'ㅉ', タ: 'ㄸ', テ: 'ㄷ', ハ: 'ㅎ', ヒ: 'ㅃ', ヘ: 'ㅂ', フ: 'ㅍ', ム: 'ㅁ', ヨ: 'ㅇ', ロ: 'ㄹ', ㄹ: 'ㄹ', ワ: 'ㅇ', ン: 'ㄴ' }
const VOW = { ㅏ: 'ㅏ', ㅐ: 'ㅐ', ㅑ: 'ㅘ', ㅒ: 'ㅟ', ㅓ: 'ㅓ', ㅔ: 'ㅔ', ㅕ: 'ㅏㅜ', ㅖ: 'ㅖ', ㅗ: 'ㅗ', ㅛ: 'ㅜㅗ', ㅜ: 'ㅜ', ㅠ: 'ㅓ', ㅡ: 'ㅡ', ㅣ: 'ㅣ' }
const GLIDE = { ヨ: { ㅏ: 'ㅑ', ㅓ: 'ㅕ', ㅗ: 'ㅛ', ㅜ: 'ㅠ', ㅔ: 'ㅖ', ㅐ: 'ㅒ' }, ワ: { ㅏ: 'ㅘ', ㅓ: 'ㅝ', ㅔ: 'ㅞ', ㅐ: 'ㅙ', ㅣ: 'ㅟ' } }
const FIN = { 力: 'ㄱ', コ: 'ㄱ', キ: 'ㄱ', タ: 'ㄷ', テ: 'ㄷ', チ: 'ㄷ', ス: 'ㄷ', セ: 'ㄷ', サ: 'ㄷ', ヒ: 'ㅂ', ヘ: 'ㅂ', フ: 'ㅂ', ム: 'ㅁ', ン: 'ㄴ', ㅇ: 'ㅇ', ㄹ: 'ㄹ', ロ: 'ㄹ', ヨ: '', ワ: '', ハ: '', エ: '' }
// suara Jepang untuk bunyi yang tidak ada di Korea (b, ɸ, dʑ, ts)
const JA = { ヘ: { ㅏ: 'ば', ㅣ: 'び', ㅜ: 'ぶ', ㅔ: 'べ', ㅗ: 'ぼ' }, フ: { ㅜ: 'ふ', ㅏ: 'ふぁ', ㅣ: 'ふぃ', ㅔ: 'ふぇ', ㅗ: 'ふぉ' }, ス: { ㅣ: 'じ' }, セ: { ㅜ: 'つ' } }

// satu suku kata Hankana -> [{ voice, text }]
export function plan(block) {
  const [c, v, f] = decompose(block)
  if (!VOW[v]) return [{ voice: 'ko', text: INIT[c] ? hangul(INIT[c], 'ㅡ') : c }] // huruf tunggal
  const t = f ? FIN[f] ?? '' : ''
  if (!t && JA[c]?.[v]) return [{ voice: 'ja', text: JA[c][v] }]
  const m = GLIDE[c]?.[v] ?? VOW[v][0]
  return [{ voice: 'ko', text: hangul(INIT[c] ?? 'ㅇ', m, VOW[v][1] ? '' : t) + (VOW[v][1] ? hangul('ㅇ', VOW[v][1], t) : '') }]
}

// satu huruf: konsonan dibunyikan dengan ㅡ, vokal dengan ㅇ
export const letterPlan = ch => ch === 'ㅇ' ? [{ voice: 'ko', text: '응' }] : plan([...compose('ヨワ'.includes(ch) ? ch + 'ㅏ' : 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅛㅜㅠㅡㅣ'.includes(ch) ? 'エ' + ch : ch + 'ㅡ')][0])

export const planWord = hk => hk.split(' ').map(w => [...compose(w)].flatMap(b => decompose(b).length > 1 ? plan(b) : letterPlan(b)))

let engine, ctx
const load = async () => {
  if (!engine) engine = (async () => {
    const url = new URL('espeak/espeak-ng.js', document.baseURI).href
    const init = (await import(/* @vite-ignore */ url)).default
    const m = await init({ locateFile: f => new URL('espeak/' + f, document.baseURI).href })
    const w = new m.eSpeakNGWorker()
    w.set_rate(150)
    w.set_range(10) // nada datar: bawaan eSpeak menurunkan nada di tiap suku kata, jadi terdengar patah-patah
    return w
  })()
  return engine
}

// buang hening di ujung, beri fade pendek, samakan volume antar suku kata
function tidy(a) {
  let peak = 0
  for (const x of a) peak = Math.max(peak, Math.abs(x))
  const th = peak * 0.04
  let s = 0, e = a.length
  while (s < e && Math.abs(a[s]) < th) s++
  while (e > s && Math.abs(a[e - 1]) < th) e--
  s = Math.max(0, s - 220); e = Math.min(a.length, e + 330) // sisakan ±10 ms dan ±15 ms
  const o = Float32Array.from(a.subarray(s, e), x => x / peak * 0.85)
  const f = Math.min(130, o.length >> 2)
  for (let i = 0; i < f; i++) { o[i] *= i / f; o[o.length - 1 - i] *= i / f }
  return o
}

const cache = new Map()
async function render(w, { voice, text }) {
  const key = voice + text
  if (!cache.has(key)) {
    w.set_voice(voice)
    const parts = []
    w.synthesize(text, a => { parts.push(a) }) // callback tidak boleh mengembalikan nilai: nilai benar = hentikan sintesis
    const out = new Int16Array(parts.reduce((n, p) => n + p.length, 0))
    let i = 0
    for (const p of parts) { out.set(p, i); i += p.length }
    cache.set(key, tidy(out))
  }
  return cache.get(key)
}

// words = hasil planWord / letterPlan; ucapkan berurutan, jeda antar kata
export async function speak(plans) {
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') await ctx.resume()
  const w = await load()
  const rate = w.get_samplerate()
  const list = Array.isArray(plans[0]) ? plans : [plans]
  const chunks = []
  for (const word of list) {
    for (const s of word) chunks.push(await render(w, s), new Float32Array(rate * 0.01))
    chunks.push(new Float32Array(rate * 0.2))
  }
  const buf = ctx.createBuffer(1, chunks.reduce((n, c) => n + c.length, 0), rate)
  const data = buf.getChannelData(0)
  let i = 0
  for (const c of chunks) { data.set(c, i); i += c.length }
  const src = ctx.createBufferSource()
  src.buffer = buf
  src.connect(ctx.destination)
  src.start()
}