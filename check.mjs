import assert from 'node:assert'
import { LETTERS, ROWS } from './src/data.js'
const keys = new Set(ROWS.flat(2))
assert.equal(LETTERS.length, 35)
for (const [g] of LETTERS) assert(keys.has(g), 'tidak bisa diketik: ' + g)
console.log('ok')

const { compose, decompose } = await import('./src/hankan.js')
for (const s of ['サㅣム', 'カㅓン', 'サㅣムㅏ', 'ハㅏ タㅜ', 'abc エ ㅏ']) assert.equal(decompose(compose(s)), s)
assert.equal([...compose('サㅣム')].length, 1)
assert.equal([...compose('サㅣムㅏ')].length, 2)
console.log('blok ok')
