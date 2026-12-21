import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider, NavLink, Link, Outlet, useLocation, useNavigate, useOutletContext } from 'react-router-dom'
import { LETTERS, ROWS, ENTRIES, BY_ID, TAGS, toIPA } from './data'
import { toRom } from './vocab'
import { speak, planWord, letterPlan } from './speak'
import { RULES } from './grammar'
import { FACTS } from './wiki'
import { compose, decompose, blockIndex } from './hankan'
import { HK } from './i18n'
import flag from './flag.png'
import './styles.css'

const UK = () => <svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c8102e" strokeWidth="3" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60"/></svg>
// teks asli tetap ada di DOM (bisa Ctrl+F & copy), blok cuma digambar di atasnya
const Blocks = ({ text }) => [...compose(text)].map((ch, i) => {
  const raw = decompose(ch)
  return raw === ch ? ch : <span key={i} className={`syl n${raw.length}`} data-b={ch}><span>{raw}</span></span>
})
// mode Hankan: tr = blok yang bisa di-Ctrl+F, txt = string biasa (placeholder, option)
const tr = (hk, k) => hk && HK[k] ? <Blocks text={HK[k]} /> : k
const txt = (hk, k) => hk && HK[k] ? compose(HK[k]) : k
// tombol suara: mesin eSpeak (±24 MB) baru diunduh saat pertama kali diklik
const Say = ({ plan }) => {
  const [busy, setBusy] = useState(false)
  return <button className="say" aria-label="Play pronunciation" disabled={busy}
    onClick={() => { setBusy(true); speak(plan()).catch(console.error).finally(() => setBusy(false)) }}>{busy ? '…' : '🔊'}</button>
}
const Go = p => <Link viewTransition {...p} />

function Layout() {
  const [hk, setHk] = useState(false)
  const [q, setQ] = useState('')
  const [osk, setOsk] = useState(false)
  const [focusNext, setFocusNext] = useState(false)
  const input = useRef()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const page = pathname.split('/')[1] || 'home'
  const toSearch = () => page !== 'search' && navigate('/search', { viewTransition: true })

  // tombol kaca pembesar: ke kamus lalu fokus ke kolom pencarian
  const goSearch = () => { toSearch(); setFocusNext(true) }
  useEffect(() => { if (focusNext && input.current) { input.current.focus(); setFocusNext(false) } }, [focusNext, page])

  // edit selalu di teks asli, lalu digambar ulang sebagai blok
  const show = (raw, caret) => {
    const el = input.current
    el.value = compose(raw)
    const i = blockIndex(el.value, caret)
    el.setSelectionRange(i, i)
    setQ(raw)
    if (raw) toSearch()
  }
  const type = (ch) => {
    const el = input.current
    let a = decompose(el.value.slice(0, el.selectionStart)).length
    const b = decompose(el.value.slice(0, el.selectionEnd)).length
    const raw = decompose(el.value)
    if (ch === null) { if (a === b) a = Math.max(0, a - 1); ch = '' }
    el.focus({ preventScroll: true })
    show(raw.slice(0, a) + ch + raw.slice(b), a + ch.length)
  }
  const onInput = e => {
    if (e.nativeEvent.isComposing) return // tunggu IME selesai
    const el = e.target
    show(decompose(el.value), decompose(el.value.slice(0, el.selectionStart)).length)
  }

  return <div className={`app ${page} ${osk ? 'osk-open' : ''}`}>
    <header>
      <Go to="/" className="brand">{tr(hk, 'Hankanese')}</Go>
      <nav>{['dictionary', 'grammar', 'phrase', 'wiki'].map(p => <NavLink viewTransition key={p} to={'/' + p}>{tr(hk, p)}</NavLink>)}</nav>
        <button className="icon" aria-pressed={page === 'search'} aria-label="Search" onClick={goSearch}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
      </button>
      <button className="icon" aria-pressed={osk} aria-label="Hankan keyboard" onClick={() => setOsk(!osk)}>力</button>
      <button className="icon" onClick={() => setHk(!hk)} aria-label={hk ? 'Mode: Hankanese' : 'Mode: English'}>
        {hk ? <img src={flag} alt="" /> : <UK />}
      </button>
    </header>
    <main>
      {['home', 'search', 'script'].includes(page) &&
        <input ref={input} className="search" type="search" defaultValue={compose(q)} inputMode={osk ? 'none' : 'search'}
          aria-label="Search" placeholder={txt(hk, 'Type English word, Hankanese word, or anything…')}
          onClick={toSearch} onInput={onInput} onCompositionEnd={onInput}
          onKeyDown={e => { if (e.key === 'Backspace' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); type(null) } }} />}
      <div className="page"><Outlet context={{ hk, q }} /></div>
    </main>
    {osk && <Keyboard hk={hk} type={type} close={() => setOsk(false)} />}
  </div>
}

// urutan kolom: mode Hankan = script dulu, English = script setelah IPA
const Head = ({ e, hk, word = e.rom }) => {
  const s = <b className="hks" key="s"><Blocks text={e.hk} /></b>, r = <b key="r">{word}</b>, i = <span className="ipa" key="i">{e.ipa}</span>
  return hk ? [s, r, i] : [r, i, s]
}

function Home() {
  const { hk } = useOutletContext()
  const [kind, setKind] = useState('word')
  const [n, setN] = useState(0)
  const list = ENTRIES.filter(e => e.type === kind && e.status === 'active')
  const e = list[n % list.length]
  return <section className="hero">
    <div className="intro">
      <img src={flag} alt="Hankanese flag" />
      <p>{hk ? <Blocks text={HK.intro} /> : <><b>Hankanese</b> is an artistic language inspired by Asian languages, with its own phonology and writing system, called Hankana.</>}</p>
      <Go to="/script">{tr(hk, 'Click here to see the script')}</Go>
    </div>
    <article>
      <div className="row">
        <select aria-label="Entry type" value={kind} onChange={x => { setKind(x.target.value); setN(0) }}>
          {['Word', 'Grammar', 'Phrase'].map(k => <option key={k} value={k.toLowerCase()}>{txt(hk, k)}</option>)}
        </select>
        <button className="dice" aria-label="Random entry" onClick={() => setN(n + 1 + Math.floor(Math.random() * Math.max(1, list.length - 1)))}>🎲</button>
      </div>
      <div className="head"><Head e={e} hk={hk} word={e.en || e.rom} /><Say plan={() => planWord(e.hk)} /></div>
      <p><b>{tr(hk, 'Definition')}</b> {e.desc || e.en}</p>
      <p><b>{tr(hk, 'Notes')}</b> {tr(hk, e.sub)}</p>
    </article>
  </section>
}

function Search() {
  const { hk, q } = useOutletContext()
  const [sel, setSel] = useState([]) // tag terpilih; kosong = tampilkan semua
  const t = q.trim().toLowerCase()
  const hits = ENTRIES.filter(e => (!sel.length || sel.some(x => e.all.includes(x))) && [e.hk, e.rom, e.en, e.desc, e.extra, ...e.tags].join(' ').toLowerCase().includes(t))
  return <section>
    <div className="filters">
      <div className="tags">
        {TAGS.map(f => <button key={f} className="chip" aria-pressed={sel.includes(f)} onClick={() => setSel(sel.includes(f) ? sel.filter(y => y !== f) : [...sel, f])}>{tr(hk, f)}</button>)}
      </div>
      <div className="sorts">
        {['List', 'A–Z by usage'].map(o => <select key={o} aria-label={o}><option>{txt(hk, o)}</option></select>)}
      </div>
    </div>
    <ul className="results">
      {hits.map(e => {
        const next = BY_ID[e.replacedBy]
        return <li key={e.id}>
          <Head e={e} hk={hk} /><Say plan={() => planWord(e.hk)} /><em className={e.type}>{tr(hk, e.type)}</em><small>{[e.sub, ...e.tags].map((x, i) => <span key={x + i}>{i > 0 && ' · '}{tr(hk, x)}</span>)}</small>
          <span>{e.en && <b>{e.en}. </b>}{e.desc}</span>
          {e.ex && <ul className="ex-inline">{e.ex.map(x => <li key={x.hk}><Head e={x} hk={hk} /><span>{x.en}</span></li>)}</ul>}
          {e.parts && <small className="parts">= {e.parts.map(([h, en], i) => <span key={i}>{i > 0 && ' + '}<Blocks text={h} /> {en}</span>)}</small>}
          {e.status === 'obsolete' && <small>{tr(hk, 'Old word')}{next && <>, {tr(hk, 'now')}: <Blocks text={next.hk} /> {next.rom}</>}</small>}
        </li>
      })}
      {!hits.length && <li>{tr(hk, 'No entry matches')} “{compose(q)}” {tr(hk, 'Try another spelling.')}</li>}
    </ul>
  </section>
}

const fx = hk => ({ hk, rom: toRom(hk), ipa: toIPA(hk) })

const Grammar = () => {
  const { hk } = useOutletContext()
  return <section>
    <h1>{tr(hk, 'Grammar')}</h1>
    <div className="rules">
      {RULES.map(r => <article key={r.id} className="rule">
        <h2>{r.title}</h2>
        {r.hk && <div className="head"><Head e={fx(r.hk)} hk={hk} /><em className="grammar">{tr(hk, 'grammar')}</em><small>{tr(hk, r.sub)}</small></div>}
        <p>{r.note}</p>
        <ul className="ex">{r.ex.map(([x, en]) => <li key={x}><Head e={fx(x)} hk={hk} /><span>{en}</span></li>)}</ul>
      </article>)}
    </div>
  </section>
}

const Script = () => {
  const { hk } = useOutletContext()
  return <section>
    <h1><Go to="/" aria-label="Back">‹</Go> {tr(hk, 'Script')}</h1>
  <div className="letters">
    {LETTERS.map(([g, ipa, name]) => <div key={g}><b>{g}</b><Say plan={() => letterPlan(g)} /><span className="ipa">/{g === 'ㅇ' ? '∅, ŋ' : ipa}/</span><span><Blocks text={name} /></span></div>)}
  </div>
  </section>
}

function Keyboard({ hk, type, close }) {
  const [shift, setShift] = useState(false)
  const [pos, setPos] = useState(null) // null = menempel di bawah
  const box = useRef()
  const drag = useRef(null)
  const clamp = (x, y) => ({
    x: Math.max(0, Math.min(x, innerWidth - box.current.offsetWidth)),
    y: Math.max(0, Math.min(y, innerHeight - box.current.offsetHeight)),
  })
  useEffect(() => {
    const fit = () => setPos(p => p && clamp(p.x, p.y))
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [])

  const down = e => {
    if (e.target.closest('button')) return
    e.preventDefault()
    const r = box.current.getBoundingClientRect()
    drag.current = { dx: (e.clientX - r.left) / r.width, dy: e.clientY - r.top, sx: e.clientX, sy: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = e => {
    const d = drag.current
    if (!d || Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4) return
    d.moved = true
    const w = Math.min(600, innerWidth - 16)
    setPos(clamp(e.clientX - d.dx * w, e.clientY - d.dy))
  }
  const up = e => {
    if (drag.current?.moved && e.clientY > innerHeight - 40) setPos(null) // lepas di tepi bawah = tempel lagi
    drag.current = null
  }
  const press = ch => { type(ch); setShift(false) }
  const Key = ({ ch, label = ch, ...p }) => <button onClick={() => press(ch)} {...p}>{label}</button>

  return <div ref={box} className={`osk ${pos ? 'float' : ''}`} style={pos ? { left: pos.x, top: pos.y } : undefined}
    onPointerDown={e => e.preventDefault()}>
    <div className="bar" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <span>{tr(hk, 'Hankanese script')}</span>
      {pos && <button onClick={() => setPos(null)}>{tr(hk, 'Dock')}</button>}
      <button aria-label="Close keyboard" onClick={close}>✕</button>
    </div>
    <div className="keys">
      {ROWS.map((r, i) => <div key={i}>
        {i === 3 && <button className="wide" aria-pressed={shift} onClick={() => setShift(!shift)}>⇧</button>}
        {r.map(([a, b]) => <button key={a} onClick={() => press(shift ? b : a)}>{shift ? b : a}</button>)}
        {i === 3 && <button className="wide" aria-label="Backspace" onClick={() => press(null)}>⌫</button>}
      </div>)}
      <div><Key ch="{" /><Key ch="}" /><Key ch="," /><Key ch=" " label={txt(hk, 'space')} className="space" /><Key ch="." /></div>
    </div>
  </div>
}

const Wiki = () => {
  const { hk } = useOutletContext()
  return <section>
    <h1>{tr(hk, 'Wiki')}</h1>
    <div className="rules">
      {FACTS.map(f => <article key={f.id} className="rule"><h2>{f.title}</h2><p>{f.text}</p></article>)}
    </div>
  </section>
}

const Soon = ({ name }) => {
  const { hk } = useOutletContext()
  return <section><h1>{tr(hk, name)}</h1><p>{tr(hk, 'This page is not written yet.')}</p></section>
}

// salin / potong / seret: yang keluar selalu huruf asli, bukan blok
const selected = t => t?.tagName === 'INPUT' ? t.value.slice(t.selectionStart, t.selectionEnd) : String(getSelection())
for (const kind of ['copy', 'cut']) document.addEventListener(kind, e => {
  const text = selected(e.target)
  if (!text) return
  e.preventDefault()
  e.clipboardData.setData('text/plain', decompose(text))
  if (kind === 'cut' && e.target.tagName === 'INPUT') {
    e.target.setRangeText('')
    e.target.dispatchEvent(new Event('input', { bubbles: true }))
  }
})
document.addEventListener('dragstart', e => {
  const text = selected(e.target.nodeType === 1 ? e.target : null)
  if (text) e.dataTransfer.setData('text/plain', decompose(text))
})

const router = createHashRouter([{ element: <Layout />, children: [
  { path: '/', element: <Home /> },
  { path: '/search', element: <Search /> },
  { path: '/dictionary', element: <Soon name="Dictionary" /> },
  { path: '/script', element: <Script /> },
  { path: '/grammar', element: <Grammar /> },
  { path: '/phrase', element: <Soon name="Phrase" /> },
  { path: '/wiki', element: <Wiki /> },
  { path: '*', element: <Home /> },
] }])
createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)