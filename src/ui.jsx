// ui.jsx
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { speak } from './speak'
import { compose, decompose } from './hankan'
import { HK } from './i18n'

// alamat + kunci details.json untuk satu kata
export const keyOf = e => [e.hk, e.en, e.sub].join('~')
export const linkOf = e => e.type === 'grammar' ? '/grammar' : '/dictionary/' + encodeURIComponent(keyOf(e))

// teks asli tetap ada di DOM (bisa Ctrl+F & copy), blok cuma digambar di atasnya
export const Blocks = ({ text }) => [...compose(text)].map((ch, i) => {
  const raw = decompose(ch)
  return raw === ch ? ch : <span key={i} className={`syl n${raw.length}`} data-b={ch}><span>{raw}</span></span>
})
// mode Hankan: tr = blok yang bisa di-Ctrl+F, txt = string biasa (placeholder, option)
export const tr = (hk, k) => hk && HK[k] ? <Blocks text={HK[k]} /> : k
export const txt = (hk, k) => hk && HK[k] ? compose(HK[k]) : k
// tombol suara + gelembung IPA. Gelembung ditaruh di body supaya tidak terpotong kartu / carousel.
export const Say = ({ plan, ipa, disabled }) => {
  const [busy, setBusy] = useState(false)
  const [at, setAt] = useState(null)
  const btn = useRef()
  useEffect(() => {
    if (!at) return
    // tutup kalau klik di luar tombol ini, atau tombolnya bergeser karena scroll
    const off = e => {
      if (e.type === 'pointerdown' ? e.target !== btn.current : Math.abs(btn.current.getBoundingClientRect().bottom + 9 - at.y) > 8) setAt(null)
    }
    const events = ['pointerdown', 'scroll', 'resize']
    events.forEach(n => addEventListener(n, off, true))
    return () => events.forEach(n => removeEventListener(n, off, true))
  }, [at])
  const play = () => {
    const r = btn.current.getBoundingClientRect()
    setAt({ x: r.x + r.width / 2, y: r.bottom + 9 })
    setBusy(true)
    speak(plan()).catch(console.error).finally(() => setBusy(false))
  }
  const place = el => {
    if (!el) return
    const left = Math.max(8, Math.min(at.x - el.offsetWidth / 2, innerWidth - el.offsetWidth - 8))
    el.style.left = left + 'px'
    el.style.setProperty('--ax', at.x - left + 'px')
  }
  return <span className="speakwrap">
    <button ref={btn} className="say" aria-label="Play pronunciation" disabled={disabled || busy}
      onPointerDown={e => e.preventDefault()} onClick={play}>{busy ? '…' : '🔊'}</button>
    {at && ipa && createPortal(<span ref={place} className="bubble" role="status" style={{ top: at.y }}>{ipa}</span>, document.body)}
  </span>
}