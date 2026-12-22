import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider, NavLink, Link, Outlet, useLocation, useNavigate, useOutletContext } from 'react-router-dom'
import { LETTERS, ROWS, ENTRIES, BY_ID, TAGS, toIPA } from './data'
import { toRom } from './vocab'
import { speak, planWord, letterPlan } from './speak'
import { RULES } from './grammar'
import { compose, decompose, blockIndex } from './hankan'
import { HK } from './i18n'
import flag from './flag.png'
import './styles.css'
import './home.css'
import { DETAILS } from './details'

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
  const [lite, setLite] = useState(false) // true = header disederhanakan (hanya bendera) di bagian paling atas Home
  const input = useRef()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const page = pathname.split('/')[1] || 'home'
  const toSearch = () => page !== 'search' && navigate('/search', { viewTransition: true })

  useEffect(() => {
    if (page !== 'home') return setLite(false)
    const on = () => setLite(scrollY < innerHeight * 0.4)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [page])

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
    if (!el) return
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
    <header className={lite ? 'lite' : ''}>
      <Go to="/" className="brand hide-lite" onClick={() => scrollTo(0, 0)}>{tr(hk, 'Hankanese')}</Go>
      <nav className="hide-lite">{['dictionary', 'grammar', 'translator'].map(p => <NavLink viewTransition key={p} to={'/' + p}>{tr(hk, p)}</NavLink>)}</nav>
      <button className="icon hide-lite" aria-pressed={page === 'search'} aria-label="Search" onClick={goSearch}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
      </button>
      <button className="icon hide-lite" aria-pressed={osk} aria-label="Hankan keyboard" onClick={() => { setOsk(!osk); if (!osk && !input.current) goSearch() }}>力</button>
      <button className="icon" onClick={() => setHk(!hk)} aria-label={hk ? 'Mode: Hankanese' : 'Mode: English'}>
        {hk ? <img src={flag} alt="" /> : <UK />}
      </button>
    </header>
    <main>
      {['search', 'script'].includes(page) &&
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

// Home = satu halaman panjang, tujuh bagian. Baru kerangka: belum ada fitur interaktif.
function Home() {
  const { hk } = useOutletContext()
  const next = useRef()
  const word = ENTRIES.find(e => e.en === 'water' && e.core)
  const sentence = 'ヨㅣ スㅖム スㅖ'
  const demo = [['力ㅏ', 'The vowel sits to the right of the consonant.'], ['サㅣム', 'A final consonant goes underneath.'], ['ムㅗ', 'Some vowels sit below the consonant.'], ['タㅗタ', 'Consonant on top, vowel in the middle, final consonant at the bottom.']]
  return <div className="story">
    <section className="slide hero">
      <img src={flag} alt="Hankanese flag" />
      <p>Hankanese (Hankana) is an artistic language inspired by various Asian languages. It combines a minimalist grammatical structure, a compact vocabulary, and a unique syllabic writing system. Hankanese is designed to be simple, flexible, and accessible while maintaining its own linguistic and cultural identity.</p>
      <p>The flag of Hankanese is a sunflower. The v1 word for "sunflower" is the same as the name of the writing system, <Blocks text="ハㅏン力ㅏンㅏ" />.</p>
      <div className="bigbtns">
        {[['Dictionary', '/dictionary'], ['Grammar', '/grammar'], ['Translator', '/translator'], ['Search', '/search']].map(([n, to]) => <Go key={to} className="bigbtn" to={to}>{tr(hk, n)}</Go>)}
      </div>
      <button className="more" aria-label="Scroll down" onClick={() => next.current.scrollIntoView({ behavior: 'smooth' })}>⌄</button>
    </section>

    <section className="slide" ref={next}>
      <h1>Sounds from all over Asia</h1>
      <p>Hankanese draws its phonetic inspiration from a diverse range of Asian languages, including Japanese, Korean, Mandarin, Cantonese, Hokkien, Hakka, Vietnamese, Thai, and Indonesian. Its sound inventory combines distinctive consonants, vowels, and phonetic features from these languages, featuring sounds such as /kʰ/, /t͡ɕ/, /ɸ/, and /ɰ/. Rather than directly replicating the pronunciation of any single language, Hankanese blends these influences into a unique and cohesive sound system, creating a language that feels familiar to speakers of various Asian languages while maintaining its own phonetic identity.</p>
      <article className="rule sample">
        <h2>Example of Word</h2>
        <div className="head"><Head e={word} hk={hk} word={word.en} /></div>
        <p><b>{tr(hk, 'Definition')}</b> A clear liquid that people drink.</p>
        <p><b>Example</b></p>
        <ul className="ex"><li><Head e={fx(sentence)} hk={hk} /><span>I drink water</span></li></ul>
        <p className="tagline">{word.tags.join(' · ')}</p>
      </article>
    </section>

    <section className="slide">
      <h1>A script built from three scripts</h1>
      <div className="letters">
        {LETTERS.map(([g, ipa, name]) => <div key={g}><b>{g}</b><span className="ipa">/{g === 'ㅇ' ? '∅, ŋ' : ipa}/</span><span><Blocks text={name} /></span></div>)}
      </div>
      <p>The 35 letters of Hankana borrow shapes from Japanese katakana, the Korean Hangul vowels, and the Han character 力.</p>
      <p>Hankanese features an inventory of 21 consonants and 14 vowels, allowing for a diverse range of syllables while maintaining a relatively simple phonological structure.</p>
    </section>

    <section className="slide">
      <h1>Written in blocks, stored as letters</h1>
      <p>Its writing system accommodates different vowel positions, with some vowels placed to the right of the initial consonant (ㅏ, ㅐ, ㅓ, ㅣ) and others positioned below it (ㅗ, ㅜ, ㅡ), creating a compact and visually structured syllabic system.</p>
      <div className="demo">
        {demo.map(([x, t]) => <div key={x}><b className="hks"><Blocks text={x} /></b><span>{t}</span></div>)}
      </div>
      <p>The Hankanese writing system combines the visual structure of syllable blocks with the digital flexibility of individual letters. Each syllable is displayed as a single block through a specially designed font, while its underlying characters remain separate Unicode characters. For example, サㅣム consists of three individual characters that are visually arranged into one syllable block. This approach preserves compatibility with standard text operations, including copying, pasting, searching, and digital text processing.</p>
    </section>

    <section className="slide">
      <h1>Try to Write and Listen how it sounds!</h1>
      <p><b>The silent ㅇ</b><br />ㅇ at the start of a syllable makes no sound, as in Korean. At the end of a syllable it is the sound /ŋ/, like "ng" in "song".</p>
      <p>A syllable can end in k, t, p, m, n, ng or l. The stops k, t and p are held back and not released, as in Cantonese, Hokkien and Korean.</p>
      <p>Sounds are produced artificially (not by human yet).</p>
      <div className="trybox">
        <input disabled placeholder="Hankanese script input (coming soon)" aria-label="Hankanese script input" />
        <div><i>Romanization</i> <button className="say" disabled aria-label="Speaker">🔊</button></div>
      </div>
    </section>

    <section className="slide">
      <h1>How sentence is made?</h1>
      <div className="rules">{RULES.map(r => <RuleCard key={r.id} r={r} hk={hk} />)}</div>
    </section>

    <section className="slide">
      <button className="gotop" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>↑ Go top</button>
    </section>
  </div>
}

const WORDS = ENTRIES.filter(e => e.type === 'word' && e.status === 'active')
const randomWord = () => WORDS[Math.floor(Math.random() * WORDS.length)]

function Home() {
  const { hk } = useOutletContext()
  const story = useRef()
  const next = useRef()
  const [word, setWord] = useState(randomWord) // baru tiap buka / refresh
  const info = DETAILS[word.en]
  const demo = [['力ㅏ', 'The vowel sits to the right of the consonant.'], ['サㅣム', 'A final consonant goes underneath.'], ['ムㅗ', 'Some vowels sit below the consonant.'], ['タㅗタ', 'Consonant on top, vowel in the middle, final consonant at the bottom.']]

  // tombol besar terbang ke header mengikuti scroll
  useEffect(() => {
    const root = document.documentElement, head = document.querySelector('header')
    const btns = [...story.current.querySelectorAll('.bigbtn')]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const draw = () => {
      raf = 0
      const hh = head.offsetHeight
      const p = Math.min(1, Math.max(0, scrollY / (next.current.offsetTop - hh)))
      const e = p * p * (3 - 2 * p)
      const fade = Math.max(0, (p - .8) * 5)
      root.style.setProperty('--hh', hh + 'px')
      root.style.setProperty('--p', p)
      root.style.setProperty('--in', fade)
      head.toggleAttribute('data-off', p < .8)
      btns.forEach((b, i) => {
        b.style.transform = ''
        b.style.pointerEvents = p > .8 ? 'none' : ''
        const to = head.querySelector(i < 3 ? `nav a:nth-child(${i + 1})` : '[aria-label=Search]')
        if (still || !to) return
        const a = b.getBoundingClientRect(), z = to.getBoundingClientRect()
        b.style.transform = `translate(${(z.x + z.width / 2 - a.x - a.width / 2) * e}px,${(z.y + z.height / 2 - a.y - a.height / 2) * e}px) scale(${1 - .35 * e})`
      })
    }
    const on = () => { raf ||= requestAnimationFrame(draw) }
    draw()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', on)
      removeEventListener('resize', on)
      head.removeAttribute('data-off')
      for (const v of ['--p', '--in']) root.style.removeProperty(v)
    }
  }, [hk])

  return <div className="story" ref={story}>
    <section className="slide">
      <img src={flag} alt="Hankanese flag" />
      <p>Hankanese (Hankana) is an artistic language inspired by various Asian languages. It combines a minimalist grammatical structure, a compact vocabulary, and a unique syllabic writing system. Hankanese is designed to be simple, flexible, and accessible while maintaining its own linguistic and cultural identity.</p>
      <p>The flag of Hankanese is a sunflower. The v1 word for "sunflower" is the same as the name of the writing system, <Blocks text="ハㅏン力ㅏンㅏ" />.</p>
      <div className="bigbtns">
        {[['Dictionary', '/dictionary'], ['Grammar', '/grammar'], ['Translator', '/translator'], ['Search', '/search']].map(([n, to]) => <Go key={to} className="bigbtn" to={to}>{tr(hk, n)}</Go>)}
      </div>
      <button className="cue" aria-label="Scroll down" onClick={() => next.current.scrollIntoView({ behavior: 'smooth' })}>
        <svg viewBox="0 0 32 18" width="32" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4l13 10L29 4" /></svg>
      </button>
    </section>

    <section className="slide" ref={next}>
      <h1>Sounds from all over Asia</h1>
      <p>Hankanese draws its phonetic inspiration from a diverse range of Asian languages, including Japanese, Korean, Mandarin, Cantonese, Hokkien, Hakka, Vietnamese, Thai, and Indonesian. Its sound inventory combines distinctive consonants, vowels, and phonetic features from these languages, featuring sounds such as /kʰ/, /t͡ɕ/, /ɸ/, and /ɰ/. Rather than directly replicating the pronunciation of any single language, Hankanese blends these influences into a unique and cohesive sound system, creating a language that feels familiar to speakers of various Asian languages while maintaining its own phonetic identity.</p>
      <article className="rule sample">
        <div className="row">
          <h2>Example of Word</h2>
          <button className="dice" aria-label="Random word" onClick={() => setWord(randomWord())}>🎲</button>
        </div>
        <div className="head"><Head e={word} hk /><Say key={word.id} plan={() => planWord(word.hk)} /></div>
        <p><b>{word.en}</b></p>
        {info?.deep && <p className="deep">{info.deep}</p>}
        {info?.ex && <ul className="ex"><li><Head e={fx(info.ex[0])} hk /><Say key={word.id} plan={() => planWord(info.ex[0])} /><span>{info.ex[1]}</span></li></ul>}
        <div className="chips">{word.tags.map(t => <span key={t}>{tr(hk, t)}</span>)}</div>
      </article>
    </section>

    <section className="slide">
      <h1>A script built from three scripts</h1>
      <div className="letters">
        {LETTERS.map(([g, ipa, name]) => <div key={g}><b>{g}</b><span className="ipa">/{g === 'ㅇ' ? '∅, ŋ' : ipa}/</span><span><Blocks text={name} /></span></div>)}
      </div>
      <p>The 35 letters of Hankana borrow shapes from Japanese katakana, the Korean Hangul vowels, and the Han character 力.</p>
      <p>Hankanese features an inventory of 21 consonants and 14 vowels, allowing for a diverse range of syllables while maintaining a relatively simple phonological structure.</p>
    </section>

    <section className="slide">
      <h1>Written in blocks, stored as letters</h1>
      <p>Its writing system accommodates different vowel positions, with some vowels placed to the right of the initial consonant (ㅏ, ㅐ, ㅓ, ㅣ) and others positioned below it (ㅗ, ㅜ, ㅡ), creating a compact and visually structured syllabic system.</p>
      <div className="demo">
        {demo.map(([x, t]) => <div key={x}><b className="hks"><Blocks text={x} /></b><span>{t}</span></div>)}
      </div>
      <p>The Hankanese writing system combines the visual structure of syllable blocks with the digital flexibility of individual letters. Each syllable is displayed as a single block through a specially designed font, while its underlying characters remain separate Unicode characters. For example, サㅣム consists of three individual characters that are visually arranged into one syllable block. This approach preserves compatibility with standard text operations, including copying, pasting, searching, and digital text processing.</p>
    </section>

    <section className="slide">
      <h1>Try to Write and Listen how it sounds!</h1>
      <p><b>The silent ㅇ</b><br />ㅇ at the start of a syllable makes no sound, as in Korean. At the end of a syllable it is the sound /ŋ/, like "ng" in "song".</p>
      <p>A syllable can end in k, t, p, m, n, ng or l. The stops k, t and p are held back and not released, as in Cantonese, Hokkien and Korean.</p>
      <p>Sounds are produced artificially (not by human yet).</p>
      <div className="trybox">
        <input disabled placeholder="Hankanese script input (coming soon)" aria-label="Hankanese script input" />
        <div><i>Romanization</i> <button className="say" disabled aria-label="Speaker">🔊</button></div>
      </div>
    </section>

    <section className="slide">
      <h1>How sentence is made?</h1>
      <div className="rules">{RULES.map(r => <RuleCard key={r.id} r={r} hk={hk} />)}</div>
    </section>

    <section className="slide">
      <button className="gotop" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>↑ Go top</button>
    </section>
  </div>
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

const RuleCard = ({ r, hk }) => <article className="rule">
  <h2>{r.title}</h2>
  {r.hk && <div className="head"><Head e={fx(r.hk)} hk={hk} /><em className="grammar">{tr(hk, 'grammar')}</em><small>{tr(hk, r.sub)}</small></div>}
  <p>{r.note}</p>
  <ul className="ex">{r.ex.map(([x, en]) => <li key={x}><Head e={fx(x)} hk={hk} /><span>{en}</span></li>)}</ul>
</article>

const Grammar = () => {
  const { hk } = useOutletContext()
  return <section>
    <h1>{tr(hk, 'Grammar')}</h1>
    <div className="rules">{RULES.map(r => <RuleCard key={r.id} r={r} hk={hk} />)}</div>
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

const Soon = ({ name, note = 'This page is not written yet.' }) => {
  const { hk } = useOutletContext()
  return <section><h1>{tr(hk, name)}</h1><p>{tr(hk, note)}</p></section>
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
  { path: '/translator', element: <Soon name="Translator" note="Under development" /> },
  { path: '*', element: <Home /> },
] }])
createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)