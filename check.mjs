import assert from 'node:assert'
import { LETTERS, ROWS } from './src/data.js'
const keys = new Set(ROWS.flat(2))
assert.equal(LETTERS.length, 35)
for (const [g] of LETTERS) assert(keys.has(g), 'tidak bisa diketik: ' + g)
console.log('ok')
