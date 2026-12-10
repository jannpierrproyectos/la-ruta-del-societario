import { useEffect, useState } from 'react'
import { stations } from '../data/ruta.js'

// Rutas por hash para que el sitio funcione en cualquier hosting estático:
//   #/                 portada
//   #/ruta/<estación>  vista de estudio
function parse(hash) {
  const path = hash.replace(/^#/, '').split('?')[0]
  const match = path.match(/^\/ruta(?:\/([\w-]+))?/)
  if (!match) return { view: 'inicio' }
  const station = stations.find((item) => item.id === match[1]) ?? stations[0]
  return { view: 'ruta', stationId: station.id }
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))
  useEffect(() => {
    const onChange = () => {
      setRoute(parse(window.location.hash))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const stationHref = (id) => `#/ruta/${id}`
