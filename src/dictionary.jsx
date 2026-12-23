//dictionary.jsx
import { Link, useOutletContext } from 'react-router-dom'
import { ENTRIES, TAGS } from './data'
import { tr, keyOf } from './ui'
import { useFavs } from './favs'
import { hkCompare } from './alphabet'
import './pages.css'

const WORDS = ENTRIES.filter(e => e.type !== 'grammar')

// empat urutan untuk kartu "Dictionary"
export const ORDERS = {
  az: ['EN → HK', 'A – Z', (a, b) => a.en.localeCompare(b.en)],
  za: ['EN → HK', 'Z – A', (a, b) => b.en.localeCompare(a.en)],
  hk: ['HK → EN', 'エ – ㅖ', (a, b) => hkCompare(a.hk, b.hk) || a.en.localeCompare(b.en)],
  hkr: ['HK → EN', 'ㅖ – エ', (a, b) => hkCompare(b.hk, a.hk) || a.en.localeCompare(b.en)],
}

// kelas kata yang benar-benar ada di kosakata
const COUNT = {}
for (const e of WORDS) COUNT[e.sub] = (COUNT[e.sub] || 0) + 1
const FIRST = ['noun', 'proper noun', 'pronoun', 'verb', 'auxiliary', 'adjective', 'adverb', 'numeral', 'determiner', 'particle', 'adposition', 'conjunction', 'interjection', 'affix', 'phrase']
export const CLASSES = [...FIRST.filter(c => COUNT[c]), ...Object.keys(COUNT).filter(c => !FIRST.includes(c))]
const plural = s => s.endsWith('y') ? s.slice(0, -1) + 'ies' : s + 's'
const TAGCOUNT = {}
for (const e of ENTRIES) for (const t of e.all) TAGCOUNT[t] = (TAGCOUNT[t] || 0) + 1

export default function Dictionary() {
  const { hk, setQ } = useOutletContext()
  const favs = useFavs()
  const mine = WORDS.filter(e => favs.has(keyOf(e))).length // favorit yang masih ada di kamus
  const Card = ({ to, children, n }) => <Link viewTransition className="hubcard" to={'/dictionary/browse/' + to} onClick={() => setQ('')}>
    <span>{children}</span>{n != null && <small>{n}</small>}
  </Link>
  return <section className="hub">
    <h1>{tr(hk, 'Dictionary')}</h1>
    <div className="cards">
      {Object.entries(ORDERS).map(([k, [dir, range]]) => <Card key={k} to={'order/' + k} n={WORDS.length}><b>{dir}</b><br />{range}</Card>)}
    </div>
    <h2>{tr(hk, 'Word Classes')}</h2>
    <div className="cards">
      {CLASSES.map(c => <Card key={c} to={'class/' + encodeURIComponent(c)} n={COUNT[c]}>{hk ? tr(hk, c) : plural(c[0].toUpperCase() + c.slice(1))}</Card>)}
    </div>
    <h2>{tr(hk, 'Tags')}</h2>
    <div className="cards">
      <Card to="tag/favourite" n={mine}>♥ {tr(hk, 'Favourites')}</Card>
      {TAGS.map(t => <Card key={t} to={'tag/' + encodeURIComponent(t)} n={TAGCOUNT[t]}>{tr(hk, t)}</Card>)}
    </div>
  </section>
}
