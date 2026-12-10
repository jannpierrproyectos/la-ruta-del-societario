import { useCallback, useEffect, useState } from 'react'
import { allResources } from '../data/ruta.js'

const STORAGE_KEY = 'ruta-del-societario:vistos'
const ids = allResources.map((resource) => resource.id)

function readStored() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
    return new Set(parsed.filter((id) => ids.includes(id)))
  } catch {
    return new Set()
  }
}

function store(seen) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...seen]))
  } catch {
    // Sin almacenamiento (modo privado estricto): el avance dura lo que dure la pestaña.
  }
}

// El avance viaja en el enlace como un número en base 36: un bit por recurso, en el orden de la ruta.
export function encodeProgress(seen) {
  let value = 0n
  ids.forEach((id, index) => {
    if (seen.has(id)) value |= 1n << BigInt(index)
  })
  return value.toString(36)
}

export function decodeProgress(code) {
  if (!/^[0-9a-z]{1,16}$/.test(code)) return null
  let value = 0n
  for (const char of code) value = value * 36n + BigInt(parseInt(char, 36))
  return new Set(ids.filter((_, index) => (value >> BigInt(index)) & 1n))
}

export function shareLink(seen) {
  const { origin, pathname } = window.location
  return `${origin}${pathname}#/ruta?avance=${encodeProgress(seen)}`
}

export function useProgress() {
  const [seen, setSeen] = useState(readStored)
  const [imported, setImported] = useState(0)

  // Carga el avance que llega en un enlace y lo suma al de este dispositivo.
  useEffect(() => {
    const importFromHash = () => {
      const match = window.location.hash.match(/[?&]avance=([0-9a-z]+)/)
      if (!match) return
      const incoming = decodeProgress(match[1])
      const cleanHash = window.location.hash.replace(/[?&]avance=[0-9a-z]+/, '')
      window.history.replaceState(null, '', `${window.location.pathname}${cleanHash}`)
      if (!incoming) return
      setSeen((current) => {
        const merged = new Set([...current, ...incoming])
        store(merged)
        return merged
      })
      setImported(incoming.size)
    }
    importFromHash()
    window.addEventListener('hashchange', importFromHash)
    return () => window.removeEventListener('hashchange', importFromHash)
  }, [])

  const toggle = useCallback((id) => {
    setSeen((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      store(next)
      return next
    })
  }, [])

  return { seen, toggle, imported, dismissImported: () => setImported(0) }
}
