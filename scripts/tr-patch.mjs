// node scripts/tr-patch.mjs  (dari root project, aman diulang)
import { existsSync, readFileSync, writeFileSync } from 'fs'

const long = 'This translator is not run by a server or by AI, it only uses the dictionary and a few simple rules. The result may not be satisfying.'
const PATCH = {
  'src/dictionary.jsx': [
    ['<h2>Word Classes</h2>', "<h2>{tr(hk, 'Word Classes')}</h2>"],
    ['<h2>Tags</h2>', "<h2>{tr(hk, 'Tags')}</h2>"],
    ['♥ Favourites</Card>', "♥ {tr(hk, 'Favourites')}</Card>"],
  ],
  'src/translator.jsx': [
    ["copied === lang ? 'Copied ✓' :", "copied === lang ? tr(hk, 'Copied ✓') :"],
    [": 'Type English…'}", ": txt(hk, 'Type English…')}"],
    [`<p>${long}</p>`, `<p>{tr(hk, '${long}')}</p>`],
    ['Not in the dictionary: {', "{tr(hk, 'Not in the dictionary:')} {"],
  ],
  'src/main.jsx': [
    ["? 'No favourites yet. Tap ♡ next to a word to save it.' :", "? tr(hk, 'No favourites yet. Tap ♡ next to a word to save it.') :"],
  ],
  'src/word.jsx': [
    ["{copied ? 'Copied ✓' :", "{copied ? tr(hk, 'Copied ✓') :"],
  ],
}
for (const [file, list] of Object.entries(PATCH)) {
  if (!existsSync(file)) { console.warn('file tidak ada:', file); continue }
  let s = readFileSync(file, 'utf8')
  for (const [from, to] of list) {
    if (s.includes(to)) continue
    if (s.includes(from)) s = s.replace(from, () => to)
    else console.warn(`tidak ketemu di ${file}: ${from.slice(0, 50)}`)
  }
  writeFileSync(file, s)
}
console.log('selesai')
