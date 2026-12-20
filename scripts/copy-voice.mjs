// salin mesin suara (eSpeak NG, WASM) ke public/ supaya bisa dimuat saat dibutuhkan
import { cpSync, mkdirSync } from 'node:fs'
mkdirSync('public/espeak', { recursive: true })
for (const f of ['espeak-ng.js', 'espeak-ng.data'])
  cpSync(`node_modules/@echogarden/espeak-ng-emscripten/${f}`, `public/espeak/${f}`)
