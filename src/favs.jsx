import { useSyncExternalStore } from 'react'
import { keyOf } from './ui'

// kata favorit disimpan di localStorage (kunci = keyOf(kata))
const KEY = 'hankanese-favs'
const read = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')) } catch { return new Set() } }
let favs = read()
const subs = new Set()
const emit = () => subs.forEach(f => f())
addEventListener('storage', e => { if (e.key === KEY) { favs = read(); emit() } }) // tab lain ikut berubah

export const useFavs = () => useSyncExternalStore(cb => { subs.add(cb); return () => subs.delete(cb) }, () => favs)
export const toggleFav = key => {
  favs = new Set(favs)
  favs.has(key) ? favs.delete(key) : favs.add(key)
  try { localStorage.setItem(KEY, JSON.stringify([...favs])) } catch { /* mode privat: tetap jalan sampai tab ditutup */ }
  emit()
}

export const FavButton = ({ e }) => {
  const on = useFavs().has(keyOf(e))
  return <button className="fav" aria-pressed={on} aria-label={on ? 'Remove from favourites' : 'Add to favourites'}
    onClick={ev => { ev.stopPropagation(); toggleFav(keyOf(e)) }}>{on ? '♥' : '♡'}</button>
}
