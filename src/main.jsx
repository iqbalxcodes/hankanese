// main.jsx
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider, NavLink, Link, Outlet, ScrollRestoration, useLocation, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { LETTERS, ROWS, ENTRIES, BY_ID, TAGS, toIPA, JOINED } from './data'
import { toRom } from './vocab'
import { planWord, letterPlan } from './speak'
import { RULES } from './grammar'
import { compose, decompose, blockIndex, C, V } from './hankan'
import { HK } from './i18n'
import PAGES from './i18n-pages.json'
import { DETAILS } from './details'
import { Blocks, tr, txt, Say, linkOf, keyOf } from './ui'
import Word from './word'
import Dictionary, { ORDERS, CLASSES } from './dictionary'
import Translator from './translator'
import { FavButton, useFavs } from './favs'
import './pages.css'
import flag from './flag.png'
import './styles.css'
import './home.css'

Object.assign(HK, PAGES)
for (const k in HK) HK[k] = JOINED[HK[k]] ?? HK[k]

const UK = () => <svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c8102e" strokeWidth="3" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60"/></svg>
// urutan alfabet Hankana
const ORDER = 'エハ力キコタテサセチスヨヒフヘムロㄹンワㅇㅏㅐㅔㅣㅓㅡㅗㅛㅜㅠㅒㅑㅕㅖ'
const SORTED = [...LETTERS].sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0]))
const Go = p => <Link viewTransition {...p} />

function Layout() {
  const [hk, setHk] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState([]) // filter tag, tidak reset saat back
  const [osk, setOsk] = useState(false)
  const [focusNext, setFocusNext] = useState(false)
  const input = useRef()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const page = pathname.split('/')[1] || 'home'
  const scoped = pathname.startsWith('/dictionary/browse/') // halaman kamus terfilter: kolom cari tetap di halaman ini
  const toSearch = () => page !== 'search' && !scoped && navigate('/search', { viewTransition: true })

  // tombol kaca pembesar: ke pencarian lalu fokus ke kolom pencarian
  const goSearch = () => { if (page !== 'search') navigate('/search', { viewTransition: true }); setFocusNext(true) }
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
    if (el.dataset.own) return el.dispatchEvent(new CustomEvent('hktype', { detail: ch })) // kolom yang punya logika sendiri (Translator)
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
      <Go to="/" className="brand" onClick={() => scrollTo(0, 0)}>{tr(hk, 'Hankanese')}</Go>
      <nav>{['dictionary', 'grammar', 'translator'].map(p => <NavLink viewTransition key={p} to={'/' + p}>{tr(hk, p)}</NavLink>)}</nav>
      <button className="icon" aria-pressed={page === 'search'} aria-label="Search" onClick={goSearch}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
      </button>
      <button className="icon" aria-pressed={osk} aria-label="Hankan keyboard" onClick={() => { setOsk(!osk); if (!osk && !input.current) goSearch() }}>力</button>
      <button className="icon" onClick={() => setHk(!hk)} aria-label={hk ? 'Mode: Hankanese' : 'Mode: English'}>
        {hk ? <img src={flag} alt="" /> : <UK />}
      </button>
    </header>
    <main>
      {(['search', 'script'].includes(page) || scoped) &&
        <input ref={input} className="search" type="search" defaultValue={compose(q)} inputMode={osk ? 'none' : 'search'}
          aria-label="Search" placeholder={txt(hk, 'Type English word, Hankanese word, or anything…')}
          onClick={toSearch} onInput={onInput} onCompositionEnd={onInput}
          onKeyDown={e => { if (e.key === 'Backspace' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); type(null) } }} />}
      <div className="page"><Outlet context={{ hk, q, setQ, sel, setSel, input, osk }} /></div>
    </main>
    <ScrollRestoration />
    {osk && <Keyboard hk={hk} type={type} close={() => setOsk(false)} />}
  </div>
}

// urutan kolom: mode Hankan = script dulu, English = script setelah IPA
const Head = ({ e, hk, word = e.rom }) => {
  const s = <b className="hks" key="s"><Blocks text={e.hk} /></b>, r = <b key="r">{word}</b>, i = <Say key={e.hk} ipa={e.ipa} plan={() => planWord(e.hk)} />
  return hk ? [s, r, i] : [r, i, s]
}

const WORDS = ENTRIES.filter(e => e.type === 'word' && e.status === 'active')
const randomWord = () => WORDS[Math.floor(Math.random() * WORDS.length)]

// kartu trivia: hk / hkText = versi mode Hankan, ex = [Hankana, arti]
const FACTS = [
  { title: 'Words never change shape', text: 'No conjugation, no declension. Time, negation and questions are small separate particles, and the word order is subject, verb, object.', hk: 'ムㅏㅇ ヒㅖン ヘㅜタ', hkText: 'ンㅔ ムㅏㅇ セㅗ ヒㅖン, ンㅔ ムㅏㅇ ムㅗタ力ㅏン ヒㅖン. サㅣ力ㅏン, ムㅏㅇ ヘㅜタ ワㅏン ムㅜンタㅣㅇ ンㅜン ムㅏㅇ スㅣ力.', ex: [['ヨㅣ ムㅓ力 ㄹㅔ ヘㅏヒ', 'I ate rice'], ['ヨㅣ ヘㅜタ ムㅓ力', 'I do not eat']] },
  { title: '300 core words', text: 'The v2 vocabulary is built on 300 core words. Any other word is made by joining core words, with the main word first and the describer after.', hk: 'ムㅏㅇ コㅔン', hkText: 'ムㅏㅇ チㅣヒ v2 力ㅣン スㅐ ムㅏㅇ コㅔン サㅏム ヘㅐ力. ムㅏㅇ テㅕㅇ チㅔㅇ, ムㅏㅇ ンㅏㄹヨㅏㅇ ハㅛ.', ex: [['チㅣヒ チㅔ力', 'library (house + book)']] },
  { title: 'Two ages of vocabulary', text: 'v1 is the older vocabulary and v2 is the newer one. When v2 gives an important idea a new word, the v1 word is marked obsolete and points to its replacement.', hk: 'ムㅏㅇ ㄹㅕ ワㅏン ムㅏㅇ サㅣン', hkText: 'v1 ンㅜン ムㅏㅇ チㅣヒ ㄹㅕ ワㅏン v2 ンㅜン ムㅏㅇ チㅣヒ サㅣン.' },
  { title: 'Names from classical words', text: 'About a hundred old, poetic words are set aside for names, for example wisdom, lotus or crane. Family names are a single syllable, like surnames across East Asia.', hk: 'ムㅣㅇ タㅜ ムㅏㅇ ㄹㅕ', hkText: 'ムㅏㅇ ㄹㅕ ムㅔ ヘㅐ力 スㅏヒ フㅏㅇ テㅕ ムㅣㅇ. ムㅣㅇ 力ㅏスㅜ力 ンㅜン サㅓㅇ エㅣタ スㅣ力.' },
  { title: 'Words built like Lego', text: 'Tears are "water" + "eye", a volcano is "mountain" + "fire", a library is "house" + "book". The main word always comes first.', hk: 'ムㅏㅇ ハㅏム エㅣタ', hkText: 'ムㅏㅇ テㅕㅇ チㅔㅇ.', ex: [['スㅖ ムㅏタ', 'tears'], ['サㅏン ヒㅏ', 'volcano']] },
  { title: 'Numbers from many languages', text: 'The numbers are borrowed from different Asian languages. Six sounds like Cantonese, seven like Korean and ten like Hokkien.', hk: 'ムㅏㅇ エㅣタ', hkText: 'ムㅏㅇ エㅣタ ンㅏヒ タㅜ エㅜヨㅔン ムㅗン エㅏサㅣエㅏ.', ex: [['ㄹㅜ力', 'six'], ['チㅣㄹ', 'seven'], ['チㅏヒ', 'ten']] },
  { title: 'Verbs in a row', text: 'There is no small word for "to". To say "I go to eat", put the verbs side by side: I, go, eat.', hk: 'ムㅏㅇ セㅗ ムㅗン', hkText: 'フㅏㅇ ムㅏㅇ セㅗ エㅣタ ハㅛ エㅣタ.', ex: [['ヨㅣ ハㅐㅇ ムㅓ力', 'I go to eat']] },
  { title: 'No word for "is"', text: 'An adjective can be the whole predicate. "I good" means "I am good".', hk: 'ンㅔ ムㅏㅇ "is"', hkText: 'ムㅏㅇ ンㅏㄹヨㅏㅇ ンㅔㅇ サㅣ力.', ex: [['ヨㅣ タㅗタ', 'I am good']] },
]

function Carousel({ children }) {
  const track = useRef()
  const [i, setI] = useState(0)
  const n = children.length
  const go = k => track.current.scrollTo({ left: k * track.current.clientWidth, behavior: 'smooth' })
  return <div className="carousel">
    <div className="track" ref={track} onScroll={e => setI(Math.round(e.target.scrollLeft / e.target.clientWidth))}>{children}</div>
    <div className="nav">
      <button aria-label="Previous" disabled={i === 0} onClick={() => go(i - 1)}>&lt;</button>
      <span>{i + 1} / {n}</span>
      <button aria-label="Next" disabled={i >= n - 1} onClick={() => go(i + 1)}>&gt;</button>
    </div>
  </div>
}

// kotak tulis Hankana + romanisasi + suara. Punya keyboard sendiri, bukan search bar.
function TryIt({ hk }) {
  const input = useRef(), box = useRef()
  const [raw, setRaw] = useState('')
  const [open, setOpen] = useState(false)

  const paint = (text, caret) => {
    const el = input.current
    el.value = compose(text)
    const i = blockIndex(el.value, caret)
    el.setSelectionRange(i, i)
    setRaw(text)
  }
  const type = ch => {
    const el = input.current
    let a = decompose(el.value.slice(0, el.selectionStart)).length
    const b = decompose(el.value.slice(0, el.selectionEnd)).length
    const text = decompose(el.value)
    if (ch === null) { if (a === b) a = Math.max(0, a - 1); ch = '' }
    el.focus({ preventScroll: true })
    paint(text.slice(0, a) + ch + text.slice(b), a + ch.length)
  }

  // dorong isi ke atas seperlunya supaya tidak tertutup keyboard
  useLayoutEffect(() => {
    const slide = box.current.closest('.slide')
    if (!open) { slide.style.removeProperty('--up'); return }
    const kb = document.querySelector('.osk'), head = document.querySelector('header')
    const need = box.current.getBoundingClientRect().bottom + 56 - (innerHeight - kb.offsetHeight)
    const room = input.current.getBoundingClientRect().top - head.offsetHeight - 8
    slide.style.setProperty('--up', Math.max(0, Math.min(need, room)) + 'px') // seluruh isi naik, tidak saling tindih
  }, [open])

  // pindah segmen = keyboard tutup
  useEffect(() => {
    const io = new IntersectionObserver(([x]) => { if (!x.isIntersecting) input.current.blur() })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])

  const clean = [...raw].filter(c => c === ' ' || C.includes(c) || V.includes(c)).join('').trim()

  return <div className="trybox" ref={box}>
    <input ref={input} className="hks" inputMode="none" autoComplete="off" spellCheck="false"
      aria-label="Hankanese script input" placeholder={txt(hk, 'Write Hankana here…')}
      onFocus={() => setOpen(true)} onClick={() => setOpen(true)} onBlur={() => setOpen(false)}
      onChange={e => { if (!e.nativeEvent.isComposing) paint(decompose(e.target.value), decompose(e.target.value.slice(0, e.target.selectionStart)).length) }}
      onCompositionEnd={e => paint(decompose(e.target.value), decompose(e.target.value).length)}
      onKeyDown={e => { if (e.key === 'Backspace' && !e.ctrlKey && !e.metaKey) { e.preventDefault(); type(null) } }} />
    <div className="romrow">
      <i>{clean ? toRom(clean) : tr(hk, 'Romanization')}</i>
      <Say disabled={!clean} ipa={toIPA(clean)} plan={() => planWord(clean)} />
    </div>
    {open && createPortal(<Keyboard hk={hk} type={type} close={() => input.current.blur()} />, document.body)}
  </div>
}

function Home() {
  const { hk } = useOutletContext()
  const story = useRef()
  const next = useRef()
  const [word, setWord] = useState(randomWord) // baru tiap buka / refresh
  const info = DETAILS[word.en]
  const demo = [['力ㅏ', "The vowel sits to the right of the consonant."], ['サㅣム', "A final consonant goes underneath."], ['ムㅗ', "Some vowels sit below the consonant."], ['タㅗタ', "Consonant on top, vowel in the middle, final consonant at the bottom."]]

  // animasi muncul per segmen
  useEffect(() => {
    const io = new IntersectionObserver(list => list.forEach(x => x.isIntersecting && x.target.setAttribute('data-in', '')), { threshold: .2 })
    story.current.querySelectorAll('.slide').forEach(s => io.observe(s))
    return () => io.disconnect()
  }, [])

  // tombol besar terbang ke header mengikuti scroll
  useEffect(() => {
    const root = document.documentElement, head = document.querySelector('header')
    const btns = [...story.current.querySelectorAll('.bigbtn')]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const draw = () => {
      raf = 0
      const hh = head.offsetHeight
      root.style.setProperty('--hh', hh + 'px')
      const p = Math.min(1, Math.max(0, scrollY / (next.current.offsetTop - hh)))
      const e = p * p * (3 - 2 * p)
      root.style.setProperty('--p', p)
      root.style.setProperty('--in', Math.max(0, (p - .8) * 5))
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
    <section className="slide first">
      <img src={flag} alt="Hankanese flag" />
      <div className="lead">
        <p>{tr(hk, "Hankanese (Hankana) is an artistic language inspired by various Asian languages. It combines a minimalist grammatical structure, a compact vocabulary, and a unique syllabic writing system. Hankanese is designed to be simple, flexible, and accessible while maintaining its own linguistic and cultural identity.")}</p>
        <p>{hk ? <Blocks text={'タㅜㅇ 力ㅜ力 コㅔ ハㅏン力ㅏンㅏ ンㅜン ハㅑ 力ㅏン. ムㅏㅇ v1 コㅔ "ハㅑ 力ㅏン" テㅜㅇ ムㅣㅇ コㅔ タㅜㅇ ムㅏㅇ, ハㅏン力ㅏンㅏ.'} /> : <>The flag of Hankanese is a sunflower. The v1 word for "sunflower" is the same as the name of the writing system, <Blocks text="ハㅏン力ㅏンㅏ" />.</>}</p>
      </div>
      <div className="bigbtns">
        {[['Dictionary', '/dictionary'], ['Grammar', '/grammar'], ['Translator', '/translator'], ['Search', '/search']].map(([n, to]) => <Go key={to} className="bigbtn" to={to}>{tr(hk, n)}</Go>)}
      </div>
      <button className="cue" aria-label="Scroll down" onClick={() => next.current.scrollIntoView({ behavior: 'smooth' })}>
        <svg viewBox="0 0 32 18" width="32" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4l13 10L29 4" /></svg>
      </button>
    </section>

    <section className="slide" ref={next}>
      <h1>{tr(hk, "Sounds from all over Asia")}</h1>
      <p>{tr(hk, "Hankanese draws its phonetic inspiration from a diverse range of Asian languages, including Japanese, Korean, Mandarin, Cantonese, Hokkien, Hakka, Vietnamese, Thai, and Indonesian. Its sound inventory combines distinctive consonants, vowels, and phonetic features from these languages, featuring sounds such as /kʰ/, /t͡ɕ/, /ɸ/, and /ɰ/. Rather than directly replicating the pronunciation of any single language, Hankanese blends these influences into a unique and cohesive sound system, creating a language that feels familiar to speakers of various Asian languages while maintaining its own phonetic identity.")}</p>
      <article className="rule sample">
        <div className="row">
          <h2>{tr(hk, "Example of Word")}</h2>
          <button className="dice" aria-label="Random word" onClick={() => setWord(randomWord())}>🎲</button>
        </div>
        <div className="head"><Head e={word} hk /></div>
        <p><b>{word.en}</b></p>
        {info?.deep && <p>{info.deep}</p>}
        {info?.ex && <ul className="ex"><li><Head e={fx(info.ex[0])} hk /><span>{info.ex[1]}</span></li></ul>}
        <div className="chips">{word.tags.map(t => <span key={t}>{tr(hk, t)}</span>)}</div>
      </article>
    </section>

    <section className="slide">
      <h1>{tr(hk, "A script built from three scripts")}</h1>
      <div className="letters">
        {SORTED.map(([g, ipa, name]) => <div key={g}><b>{g}</b><Say ipa={`/${g === 'ㅇ' ? '∅, ŋ' : ipa}/`} plan={() => letterPlan(g)} /><span className="lname"><Blocks text={name} /></span></div>)}
      </div>
      <div className="lead"><p>{tr(hk, "The 35 letters of Hankana borrow shapes from Japanese katakana, the Korean Hangul vowels, and the Han character 力.")}</p><p>{tr(hk, "Hankanese features an inventory of 21 consonants and 14 vowels, allowing for a diverse range of syllables while maintaining a relatively simple phonological structure.")}</p></div>
    </section>

    <section className="slide">
      <h1>{tr(hk, "Written in blocks, stored as letters")}</h1>
      <p>{tr(hk, "Its writing system accommodates different vowel positions, with some vowels placed to the right of the initial consonant (ㅏ, ㅐ, ㅓ, ㅣ) and others positioned below it (ㅗ, ㅜ, ㅡ), creating a compact and visually structured syllabic system.")}</p>
      <div className="demo">
        {demo.map(([x, t]) => <div key={x}><b className="hks"><Blocks text={x} /></b><span>{tr(hk, t)}</span></div>)}
      </div>
      <p className="low">{tr(hk, "The Hankanese writing system combines the visual structure of syllable blocks with the digital flexibility of individual letters. Each syllable is displayed as a single block through a specially designed font, while its underlying characters remain separate Unicode characters. For example, サㅣム consists of three individual characters that are visually arranged into one syllable block. This approach preserves compatibility with standard text operations, including copying, pasting, searching, and digital text processing.")}</p>
    </section>

    <section className="slide">
      <h1>{tr(hk, "Try to Write and Listen how it sounds!")}</h1>
      <div className="lead">
        <p><b>{tr(hk, "The silent ㅇ")}</b><br />{tr(hk, "ㅇ at the start of a syllable makes no sound, as in Korean. At the end of a syllable it is the sound /ŋ/, like \"ng\" in \"song\".")}</p>
        <p>{tr(hk, "A syllable can end in k, t, p, m, n, ng or l. The stops k, t and p are held back and not released, as in Cantonese, Hokkien and Korean.")}</p>
        <p>{tr(hk, "Sounds are produced artificially (not by human yet).")}</p>
      </div>
      <TryIt hk={hk} />
    </section>

    <section className="slide">
      <h1>{tr(hk, "How sentence is made?")}</h1>
      <Carousel>{RULES.map(r => <RuleCard key={r.id} r={r} hk={hk} />)}</Carousel>
    </section>

    <section className="slide">
      <h1>{tr(hk, 'Trivia')}</h1>
      <Carousel>{FACTS.map(f => <article key={f.title} className="rule">
        <h2>{hk ? <Blocks text={f.hk} /> : f.title}</h2>
        <p>{hk ? <Blocks text={f.hkText} /> : f.text}</p>
        {f.ex && <ul className="ex">{f.ex.map(([x, en]) => <li key={x}><Head e={fx(x)} hk={hk} /><span>{en}</span></li>)}</ul>}
      </article>)}</Carousel>
      <button className="gotop" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>{tr(hk, "↑ Go top")}</button>
    </section>
  </div>
}

function Search({ scoped }) {
  const { hk, q, sel, setSel } = useOutletContext() // sel kosong = tampilkan semua
  const { kind, value } = useParams() // halaman terfilter: /dictionary/browse/:kind/:value
  const navigate = useNavigate()
  const favs = useFavs()
  const [cls, setCls] = useState([]) // chip kelas kata (khusus kind = class)
  useEffect(() => { setCls(scoped && kind === 'class' ? [value] : []) }, [scoped, kind, value])
  const byClass = scoped && kind === 'class', byTag = scoped && kind === 'tag'
  const t = q.trim().toLowerCase()
  const flat = x => x.toLowerCase().replaceAll(' ', '') // cari dengan atau tanpa spasi
  const base = byTag ? ENTRIES.filter(e => value === 'favourite' ? favs.has(keyOf(e)) : e.all.includes(value))
    : scoped ? ENTRIES.filter(e => e.type !== 'grammar') : ENTRIES
  const pass = e => byTag || (byClass ? !cls.length || cls.includes(e.sub) : !sel.length || sel.some(x => e.all.includes(x)))
  let hits = base.filter(e => pass(e) &&
    ([e.hk, e.rom, e.en, e.desc, e.extra, ...e.tags].join(' ').toLowerCase().includes(t) || [e.hk, e.rom].some(x => flat(x).includes(flat(t)))))
  if (scoped && kind === 'order' && ORDERS[value]) hits = [...hits].sort(ORDERS[value][2])
  const chips = byClass ? CLASSES : TAGS, on = byClass ? cls : sel
  const set = byClass ? setCls : setSel
  return <section>
    {scoped && <div className="scope">
      <Go to="/dictionary" aria-label="Back">‹</Go>
      <b>{byTag ? (value === 'favourite' ? '♥ Favourites' : tr(hk, value)) : byClass ? 'Word Classes' : ORDERS[value]?.slice(0, 2).join(' · ')}</b>
      <small>{hits.length}</small>
    </div>}
    {!byTag && <div className="filters">
      <div className="tags">
        {chips.map(f => <button key={f} className="chip" aria-pressed={on.includes(f)} onClick={() => set(on.includes(f) ? on.filter(y => y !== f) : [...on, f])}>{tr(hk, f)}</button>)}
      </div>
      <div className="sorts">
        {['List', 'A–Z by usage'].map(o => <select key={o} aria-label={o}><option>{txt(hk, o)}</option></select>)}
      </div>
    </div>}
    <ul className="results">
      {hits.map(e => {
        const next = BY_ID[e.replacedBy]
        const rule = e.type === 'grammar' // judul & catatan grammar ikut diterjemahkan
        const open = ev => {
          // abaikan speaker, link, gelembung IPA (portal), dan saat user blok teks
          if (!ev.currentTarget.contains(ev.target) || ev.target.closest('a,button,.speakwrap') || String(getSelection())) return
          navigate(linkOf(e), { viewTransition: true })
        }
        return <li key={e.id} className="open" onClick={open}>
          <Head e={e} hk={hk} word={<Link viewTransition to={linkOf(e)}>{e.rom}</Link>} />{!rule && <FavButton e={e} />}<em className={e.type}>{tr(hk, e.type)}</em><small>{[e.sub, ...e.tags].map((x, i) => <span key={x + i}>{i > 0 && ' · '}{tr(hk, x)}</span>)}</small>
          <span>{e.en && <b>{rule ? tr(hk, e.en) : e.en}. </b>}{rule ? tr(hk, e.desc) : e.desc}</span>
          {e.ex && <ul className="ex-inline">{e.ex.map(x => <li key={x.hk}><Head e={x} hk={hk} /><span>{x.en}</span></li>)}</ul>}
          {e.parts && <small className="parts">= {e.parts.map(([h, en], i) => <span key={i}>{i > 0 && ' + '}<Blocks text={h} /> {en}</span>)}</small>}
          {e.status === 'obsolete' && <small>{tr(hk, 'Old word')}{next && <>, {tr(hk, 'now')}: <Blocks text={next.hk} /> {next.rom}</>}</small>}
        </li>
      })}
      {!hits.length && <li>{byTag && value === 'favourite' && !q ? 'No favourites yet. Tap ♡ next to a word to save it.' : <>{tr(hk, 'No entry matches')} “{compose(q)}” {tr(hk, 'Try another spelling.')}</>}</li>}
    </ul>
  </section>
}

const fx = hk => ({ hk, rom: toRom(hk), ipa: toIPA(hk) })

const RuleCard = ({ r, hk }) => <article className="rule">
  <h2>{tr(hk, r.title)}</h2>
  {r.hk && <div className="head"><Head e={fx(r.hk)} hk={hk} /><em className="grammar">{tr(hk, 'grammar')}</em><small>{tr(hk, r.sub)}</small></div>}
  <p>{tr(hk, r.note)}</p>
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
      {SORTED.map(([g, ipa, name]) => <div key={g}><b>{g}</b><Say ipa={`/${g === 'ㅇ' ? '∅, ŋ' : ipa}/`} plan={() => letterPlan(g)} /><span><Blocks text={name} /></span></div>)}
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
  { path: '/dictionary', element: <Dictionary /> },
  { path: '/dictionary/browse/:kind/:value', element: <Search scoped /> },
  { path: '/dictionary/:key', element: <Word /> },
  { path: '/script', element: <Script /> },
  { path: '/grammar', element: <Grammar /> },
  { path: '/translator', element: <Translator /> },
  { path: '*', element: <Home /> },
] }])
createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)