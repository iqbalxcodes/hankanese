  // Teks asli <-> blok. Blok = satu codepoint Private Use (U+F0000+), digambar oleh font HankanBlocks.
  // Urutan C dan V harus sama dengan font/make.py
  export const C = 'エキコサスセタチテハヒフヘムヨロワンㄹㅇ力カ'
  export const V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅣㅗㅛㅜㅠㅡ'
  const BASE = 0xF0000, F = C.length + 1

  export function compose(s) {
    const a = [...s]
    let out = ''
    for (let i = 0; i < a.length; i++) {
      const c = C.indexOf(a[i]), v = V.indexOf(a[i + 1])
      if (c < 0 || v < 0) { out += a[i]; continue }
      // konsonan berikutnya jadi "bawah", kecuali dia membuka suku kata baru
      let f = C.indexOf(a[i + 2])
      if (V.includes(a[i + 3] || ' ')) f = -1
      out += String.fromCodePoint(BASE + (c * V.length + v) * F + f + 1)
      i += f < 0 ? 1 : 2
    }
    return out
  }

  export const decompose = s => s.replace(/[\u{F0000}-\u{F3FFF}]/gu, ch => {
    const n = ch.codePointAt(0) - BASE, cv = Math.floor(n / F), f = n % F
    return C[Math.floor(cv / V.length)] + V[cv % V.length] + (f ? C[f - 1] : '')
  })

  // posisi kursor: teks asli -> teks blok
  export function blockIndex(shown, rawPos) {
    let i = 0, n = 0
    for (const ch of shown) {
      if (n >= rawPos) break
      n += decompose(ch).length
      i += ch.length
    }
    return i
  }
