// word.jsx

import { useState } from 'react'
import { Link, useLocation, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { ENTRIES, BY_ID, toIPA } from './data'
import { toRom } from './vocab'
import { planWord } from './speak'
import { compose, decompose } from './hankan'
import DETAILS from './details.json'
import { Blocks, tr, Say, keyOf, linkOf } from './ui'
import './word.css'

const EXTRA = Object.assign({}, ...Object.values(import.meta.glob('./details-batch/*.json', { eager: true, import: 'default' })))
const FLAG = { Japanese: '🇯🇵', Korean: '🇰🇷', Mandarin: '🇨🇳', Cantonese: '🇭🇰', Hokkien: '🇹🇼', Hakka: '🇹🇼', Vietnamese: '🇻🇳', Thai: '🇹🇭', Indonesian: '🇮🇩' }
const pick = a => a[Math.floor(Math.random() * a.length)]

// kalimat SVO otomatis: [Hankana, Inggris]
const SUBJ = [['ヨㅣ', 'I'], ['ンㅓン', 'you'], ['エㅜㄹ', 'we'], ['タㅏム', 'they']]
const VERB = [['タㅐン', 'see'], ['ハㅣ', 'like']]
const NOUN = [['ヘㅏヒ', 'rice'], ['スㅖ', 'water'], ['チㅔ力', 'book'], ['チㅣヒ', 'house'], ['コㅑ', 'fruit']]
const OBJECT = { eat: ['ヘㅏヒ', 'コㅑ', 'ヒㅏㄹㅏ'], drink: ['スㅖ'], read: ['チㅔ力', 'サㅣㅇ'], write: ['サㅣㅇ', 'チㅔ力'], make: ['チㅣヒ', 'タㅜㅇ'], buy: ['チㅔ力', 'エㅗタ'], see: ['チㅣヒ'], like: ['コㅑ'] }
const EN = { ヘㅏヒ: 'rice', コㅑ: 'fruit', ヒㅏㄹㅏ: 'fish', スㅖ: 'water', チㅔ力: 'book', サㅣㅇ: 'letter', チㅣヒ: 'house', タㅜㅇ: 'picture', エㅗタ: 'clothes' }

function makeSentence(e) {
  const [s, sEn] = pick(SUBJ), [v, vEn] = pick(VERB), [n, nEn] = pick(NOUN)
  const word = e.en.split('; ')[0]
  if (e.sub === 'noun') return [`${s} ${v} ${e.hk}`, `${sEn} ${vEn} the ${word}`]
  if (e.sub === 'adjective') return [`${s} ${v} ${n} ${e.hk}`, `${sEn} ${vEn} the ${word} ${nEn}`]
  if (e.sub === 'verb') {
    const o = OBJECT[word] && pick(OBJECT[word])
    return o ? [`${s} ${e.hk} ${o}`, `${sEn} ${word} the ${EN[o]}`] : [`${s} ${e.hk}`, `${sEn} ${word}`]
  }
  return null // kelas kata lain: hanya contoh buatan sendiri
}

// tiap suku kata satu warna: blok di atas, romanisasi sejajar di bawahnya
const Syllables = ({ hk }) => hk.split(' ').map((w, k) => <span className="sylword" key={k}>
  {[...compose(w)].map((b, i) => <span className={`sylcol c${i % 5}`} key={i}>
    <b><Blocks text={decompose(b)} /></b><span>{toRom(decompose(b))}</span>
  </span>)}
</span>)

const Words = ({ list }) => <div className="wchips">{list.map(([label, e], i) => e
  ? <Link key={i} to={linkOf(e)}><span className="hks"><Blocks text={e.hk} /></span> {label}</Link>
  : <span key={i}>{label}</span>)}</div>

const Section = ({ title, show = true, children }) => show ? <section><h2>{title}</h2>{children}</section> : null

export default function Word() {
  const { key } = useParams()
  const e = ENTRIES.find(x => x.type !== 'grammar' && keyOf(x) === key)
  return e ? <Page key={key} e={e} /> : <p>Word not found. <Link to="/search">Search</Link></p>
}

function Page({ e }) {
  const { hk } = useOutletContext()
  const navigate = useNavigate()
  const fresh = useLocation().key === 'default' // dibuka langsung dari link: tidak ada riwayat
  const d = { ...DETAILS[keyOf(e)], ...EXTRA[keyOf(e)] }
  const written = (d.senses ?? []).filter(s => s.en || s.deep)
  const senses = written.length ? written : e.en.split('; ').map(en => ({ en }))
  const own = (d.examples ?? []).filter(x => x[0])
  const [ex, setEx] = useState(() => own[0] ?? makeSentence(e))
  const [copied, setCopied] = useState(false)

  const another = () => {
    const made = makeSentence(e)
    const pool = [...own, ...(made ? [made] : [])].filter(x => x[0] !== ex[0])
    if (pool.length) setEx(pick(pool))
  }
  const share = () => navigator.clipboard.writeText(location.href)
    .then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) })
    .catch(() => prompt('Copy this link', location.href))

  // cari kata lain dari arti Inggris atau kunci lengkap
  const find = name => [name, ENTRIES.find(x => x.type !== 'grammar' && (keyOf(x) === name || x.en === name))]
  const derived = ENTRIES.filter(x => x.parts?.some(([h]) => h === e.hk)).slice(0, 24)
  const related = [...(e.parts ?? []).map(([h, en]) => [en, ENTRIES.find(x => x.hk === h && x.type !== 'grammar')]), ...derived.map(x => [x.en, x])]
  const newer = BY_ID[e.replacedBy], older = ENTRIES.filter(x => x.replacedBy === e.id)

  return <article className="word">
    <div className="wbar">
      <button onClick={() => fresh ? navigate('/search') : navigate(-1)} aria-label="Back">‹</button>
      <h1>{toRom(e.hk)}</h1>
      <button onClick={() => print()}>{tr(hk, 'Print')}</button>
      <button onClick={share}>{copied ? tr(hk, 'Copied ✓') : tr(hk, 'Share')}</button>
    </div>

    <div className="hero-word">
      <em>{tr(hk, e.sub)}</em>
      <div className="sylrow"><Syllables hk={e.hk} /></div>
      <Say plan={() => planWord(e.hk)} />
      <span className="ipa">{toIPA(e.hk)}</span>
    </div>

    <p className="meanings">{senses.map((s, i) => <span key={i}>{i > 0 && ', '}{s.en}{i > 0 && <sup>{i + 1}</sup>}</span>)}</p>
    {senses.map((s, i) => s.deep && <p key={i}>{senses.length > 1 && <b>{i + 1}. {s.en} – </b>}{s.deep}</p>)}
    {d.note && <p><small>{d.note}</small></p>}

    <Section title={tr(hk, 'Examples')} show={!!ex}>
      {ex && <>
        <p className="exhk hks"><Blocks text={ex[0]} /></p>
        <p>{toRom(ex[0])} <Say key={ex[0]} plan={() => planWord(ex[0])} /></p>
        <p>{ex[1]}</p>
        <button className="again" onClick={another}>🎲 {tr(hk, 'Another')}</button>
      </>}
    </Section>

    <Section title={tr(hk, 'Tags')}><div className="wchips">{e.all.map(t => <span key={t}>{tr(hk, t)}</span>)}</div></Section>
    <Section title={tr(hk, 'Synonyms')} show={!!d.syn?.length}><Words list={(d.syn ?? []).map(find)} /></Section>
    <Section title={tr(hk, 'Antonyms')} show={!!d.ant?.length}><Words list={(d.ant ?? []).map(find)} /></Section>
    <Section title={tr(hk, 'Related words')} show={!!related.length}><Words list={related} /></Section>

    <Section title={tr(hk, 'Origin')} show={!!d.origin?.length}>
      {(d.origin ?? []).map((o, i) => {
        const word = <>{o.word} <i>{o.rom}</i></>
        return <p key={i}>{o.flag ?? FLAG[o.lang]} <b>{o.lang}</b>{' '}
          {o.url?.startsWith('https://') ? <a href={o.url} target="_blank" rel="noreferrer">{word} ↗</a> : word}
          {o.meaning && ` “${o.meaning}”`}{o.dict && <small> · {o.dict}</small>}{o.note && <><br /><small>{o.note}</small></>}</p>
      })}
    </Section>

    <Section title={tr(hk, 'History')} show={!!(d.history || newer || older.length)}>
      {older.length > 0 && <Words list={older.map(x => ['v1: ' + x.en, x])} />}
      {newer && <><p>{tr(hk, 'Old word')} → {tr(hk, 'now')}:</p><Words list={[[newer.en, newer]]} /></>}
      {d.history && <p>{d.history}</p>}
    </Section>
  </article>
}