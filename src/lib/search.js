import { stations } from '../data/ruta.js'
import { fold } from './text.js'

export const MIN_QUERY = 2

export function searchRoute(query, type) {
  const q = fold(query.trim())
  if (q.length < MIN_QUERY) return null

  const groups = stations
    .map((station) => ({
      station,
      resources: station.resources.filter((resource) => {
        if (type !== 'Todo' && resource.type !== type) return false
        return fold([resource.name, resource.description, resource.keywords].join(' ')).includes(q)
      }),
    }))
    .filter((group) => group.resources.length > 0)

  const total = groups.reduce((sum, group) => sum + group.resources.length, 0)
  return { q, groups, total }
}

// Parte el nombre en antes / coincidencia / después para resaltarla.
export function splitMatch(text, q) {
  const index = fold(text).indexOf(q)
  if (index < 0) return null
  return [text.slice(0, index), text.slice(index, index + q.length), text.slice(index + q.length)]
}
