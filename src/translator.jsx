// translator.jsx
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import flag from './flag.png'
import { toIPA } from './data'
import { planWord } from './speak'
import { compose, decompose, blockIndex } from './hankan'
import { Blocks, tr, txt, Say } from './ui'
import { enToHk, hkToEn } from './translate'
import './pages.css'

const UK = () => <svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c8102e" strokeWidth="3" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60"/></svg>
const Flag = ({ lang }) => <span className="flag" role="img" aria-label={lang === 'hk' ? 'Hankanese' : 'English'}>{lang === 'hk' ? <img src={flag} alt="" /> : <UK />}</span>

const sayEn = s => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = 'en'; speechSynthesis.speak(u) }

export default function Translator() {
  const { hk, input, osk } = useOutletContext()
  const [src, setSrc] = useState('en') // bahasa sumber: 'en' atau 'hk'
  const [text, setText] = useState('') // teks asli (bukan blok)
  const [copied, setCopied] = useState('')
  const [turn, setTurn] = useState(0)
  const ref = useRef(), caret = useRef(0), edit = useRef()
  const dst = src === 'en' ? 'hk' : 'en'
  const out = useMemo(() => text.trim() ? (src === 'en' ? enToHk(text) : hkToEn(text)) : null, [text, src])

  // ketik di tengah teks, lalu gambar ulang sebagai blok (sama seperti kolom pencarian)
  edit.current = ch => {
    const el = ref.current
    let a = decompose(el.value.slice(0, el.selectionStart)).length
    const b = decompose(el.value.slice(0, el.selectionEnd)).length
    const raw = decompose(el.value)
    if (ch === null) { if (a === b) a = Math.max(0, a - 1); ch = '' }
    caret.current = a + ch.length
    setText(raw.slice(0, a) + ch + raw.slice(b))
    el.focus({ preventScroll: true })
  }
  // keyboard layar milik Layout mengirim huruf lewat event ini
  useEffect(() => {
    const el = ref.current
    el.dataset.own = '1'
    const on = e => edit.current(e.detail)
    el.addEventListener('hktype', on)
    return () => el.removeEventListener('hktype', on)
  }, [])
  useEffect(() => {
    const el = ref.current
    input.current = src === 'hk' ? el : null // keyboard layar hanya untuk sisi Hankana
    return () => { if (input.current === el) input.current = null }
  }, [src, input])
  useLayoutEffect(() => {
    const el = ref.current
    if (src === 'hk' && document.activeElement === el) { const i = blockIndex(el.value, caret.current); el.setSelectionRange(i, i) }
  })

  const swap = () => { setText(out?.text ?? ''); setSrc(dst); setTurn(turn + 1) }
  const copy = (which, s) => navigator.clipboard.writeText(s).then(() => { setCopied(which); setTimeout(() => setCopied(''), 1200) }).catch(() => prompt('Copy', s))
  const side = (lang, s) => <div className="tbar">
    <button disabled={!s} onClick={() => copy(lang, s)}>{copied === lang ? tr(hk, 'Copied ✓') : tr(hk, 'Copy')}</button>
    {lang === 'hk' ? <Say disabled={!s} ipa={s ? toIPA(s) : ''} plan={() => planWord(s)} />
      : <button disabled={!s} aria-label="Speak" onClick={() => sayEn(s)}>🔊</button>}
  </div>

  return <section className="trans">
    <h1>{tr(hk, 'Translator')}</h1>
    <div className="flags">
      <Flag lang={src} />
      <button className="swap" aria-label="Swap languages" style={{ transform: `rotate(${turn * 180}deg)` }} onClick={swap}>⇄</button>
      <Flag lang={dst} />
    </div>
    <div className="panes">
      <div>
        <textarea ref={ref} className={src === 'hk' ? 'hks' : ''} rows="7" aria-label="Text to translate" spellCheck="false"
          inputMode={src === 'hk' && osk ? 'none' : undefined}
          placeholder={src === 'hk' ? txt(hk, 'Write Hankana here…') : txt(hk, 'Type English…')}
          value={src === 'hk' ? compose(text) : text}
          onChange={e => { caret.current = decompose(e.target.value.slice(0, e.target.selectionStart)).length; setText(decompose(e.target.value)) }}
          onKeyDown={e => { if (src === 'hk' && e.key === 'Backspace' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); edit.current(null) } }} />
        {side(src, text.trim())}
      </div>
      <div>
        <div className={'result' + (dst === 'hk' ? ' hks' : '')} aria-live="polite">
          {out && (dst === 'hk'
            ? out.pieces.map((p, i) => <span key={i}>{i > 0 && ' '}{p.hk ? <Blocks text={p.hk} /> : <span className="unk">[{p.src}]</span>}</span>)
            : out.pieces.length ? <>{out.text.split(' ').map((w, i) => <span key={i} className={w.startsWith('[') ? 'unk' : ''}>{i > 0 && ' '}{w.startsWith('[') ? <Blocks text={w} /> : w}</span>)}</> : null)}
        </div>
        {side(dst, out?.text ?? '')}
      </div>
    </div>
    <div className="explain">
      {!out ? <p>{tr(hk, 'This translator is not run by a server or by AI, it only uses the dictionary and a few simple rules. The result may not be satisfying.')}</p> : <>
        {out.unknown.length > 0 && <p className="unk">{tr(hk, 'Not in the dictionary:')} {out.unknown.join(', ')}</p>}
        <table><tbody>{out.rows.map(([a, b, note], i) => <tr key={i}><td>{a}</td><td className={dst === 'hk' ? 'hks' : ''}>{dst === 'hk' && b ? <Blocks text={b} /> : b}</td><td>{note}</td></tr>)}</tbody></table>
      </>}
    </div>
  </section>
}
