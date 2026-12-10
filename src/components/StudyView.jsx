import { useEffect, useMemo, useRef, useState } from 'react'
import { TYPES, stations, totalResources } from '../data/ruta.js'
import { shareLink } from '../lib/progress.js'
import { stationHref } from '../lib/route.js'
import { MIN_QUERY, searchRoute, splitMatch } from '../lib/search.js'
import { plural } from '../lib/text.js'
import Footer from './Footer.jsx'
import { ArrowLeft, ArrowRight, Check, Close, Copy, LinkIcon, Search } from './Icons.jsx'

const TYPE_STYLES = {
  Curso: 'bg-negro text-white',
  Video: 'bg-rojo text-white',
  Herramienta: 'bg-amarillo text-negro',
  Guía: 'bg-[#E4E4E4] text-negro',
}

const ACTIONS = {
  PDF: 'Abrir PDF',
  YouTube: 'Ver en YouTube',
  Web: 'Ir al sitio',
}

const FREQUENT = ['PubMed', 'Zotero', 'STROBE', 'PRISMA', 'RStudio']

function TypeTag({ type }) {
  return <span className={`inline-block rounded-[3px] px-2 py-1 text-xs font-bold tracking-[0.04em] ${TYPE_STYLES[type]}`}>{type}</span>
}

function Commands({ commands }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(commands.join('\n'))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }
  return (
    <div className="mt-2 flex flex-wrap items-start gap-2">
      <pre className="min-w-0 flex-1 overflow-x-auto rounded-[3px] bg-negro px-3 py-2 font-mono text-[13px] leading-6 text-white">
        {commands.join('\n')}
      </pre>
      <button type="button" onClick={copy} className="boton-chico">
        <Copy /> {copied ? 'Copiado' : 'Copiar'}
      </button>
    </div>
  )
}

function ResourceRow({ resource, seen, onToggle, query, startHere }) {
  const parts = query ? splitMatch(resource.name, query) : null
  const isSeen = seen.has(resource.id)
  const external = resource.format !== 'PDF'

  return (
    <li className="grid grid-cols-1 gap-3 border-b border-[#DADAD4] p-4 last:border-b-0 hover:bg-amarillo-claro/60 md:grid-cols-[112px_minmax(0,1fr)_auto] md:items-center md:gap-5 md:px-5">
      <div className="flex items-center gap-2 md:block">
        <TypeTag type={resource.type} />
        {startHere ? <span className="text-xs font-bold md:mt-2 md:block">Empieza aquí</span> : null}
      </div>
      <div className="min-w-0">
        <h3 className="text-[17px] font-bold leading-snug md:text-base">
          {parts ? (
            <>
              {parts[0]}
              <mark className="bg-amarillo px-px text-negro">{parts[1]}</mark>
              {parts[2]}
            </>
          ) : (
            resource.name
          )}
        </h3>
        <p className="mt-1 max-w-[68ch] text-[15px] leading-normal text-texto md:text-sm">{resource.description}</p>
        {resource.commands ? <Commands commands={resource.commands} /> : null}
        {resource.fileInfo ? <p className="mt-1 text-[13px] text-secundario">{resource.fileInfo}</p> : null}
      </div>
      <div className="flex gap-2 md:items-center md:gap-4">
        <a
          className="boton-chico flex-1 justify-center bg-negro text-white hover:text-amarillo md:flex-none md:border-0 md:bg-transparent md:px-0 md:text-negro md:underline md:decoration-amarillo md:decoration-2 md:underline-offset-4 md:hover:text-rojo"
          href={resource.link}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        >
          {ACTIONS[resource.format]}
          {external ? <span className="sr-only"> (se abre en otra pestaña)</span> : null}
        </a>
        <button
          type="button"
          aria-pressed={isSeen}
          onClick={() => onToggle(resource.id)}
          className={`boton-chico whitespace-nowrap ${isSeen ? 'bg-amarillo' : 'bg-white'}`}
        >
          <span className={isSeen ? '' : 'opacity-25'}>
            <Check />
          </span>
          {isSeen ? 'Visto' : 'Marcar visto'}
        </button>
      </div>
    </li>
  )
}

function TypeFilter({ types, active, onPick }) {
  return (
    <div role="group" aria-label="Filtrar por tipo" className="-mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:gap-1 md:rounded-md md:border-2 md:border-negro md:bg-white md:p-1">
      {['Todo', ...types].map((type) => (
        <button
          key={type}
          type="button"
          aria-pressed={active === type}
          onClick={() => onPick(type)}
          className={`h-11 shrink-0 rounded px-4 text-sm font-semibold max-md:border-2 max-md:border-negro md:h-10 md:rounded-[3px] ${
            active === type ? 'bg-amarillo' : 'bg-white'
          }`}
        >
          {type === 'Todo' ? 'Todo' : `${type}s`}
        </button>
      ))}
    </div>
  )
}

function ProgressCard({ seen, dark = true }) {
  const [state, setState] = useState('idle')
  const share = async () => {
    const url = shareLink(seen)
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        await navigator.share({ title: 'Mi avance en La Ruta del Societario', url })
        return
      }
      await navigator.clipboard.writeText(url)
      setState('copied')
    } catch {
      setState('error')
    }
  }
  const pct = `${Math.round((seen.size / totalResources) * 100)}%`

  return (
    <div className={`rounded-md p-4 ${dark ? 'bg-[#1C1C1C] text-white' : 'border-2 border-negro bg-white'}`}>
      <p className={`text-[13px] ${dark ? 'text-[#CFCFCF]' : 'text-secundario'}`}>Tu avance</p>
      <p className="mt-1 font-display text-4xl font-extrabold leading-none">
        {seen.size} <span className={`text-xl ${dark ? 'text-[#CFCFCF]' : 'text-secundario'}`}>de {totalResources}</span>
      </p>
      <div className={`mt-2.5 h-2 rounded-sm ${dark ? 'bg-secundario' : 'bg-[#E4E4E4]'}`}>
        <div className="h-2 rounded-sm bg-amarillo" style={{ width: pct }} />
      </div>
      <button
        type="button"
        onClick={share}
        disabled={seen.size === 0}
        className={`mt-3 flex min-h-[44px] items-center gap-2 text-left text-[13px] font-semibold underline decoration-amarillo decoration-2 underline-offset-4 disabled:no-underline disabled:opacity-50 ${
          dark ? 'text-white' : 'text-negro'
        }`}
      >
        <LinkIcon /> Llevar mi avance a otro dispositivo
      </button>
      <p role="status" className={`text-[13px] ${dark ? 'text-[#CFCFCF]' : 'text-secundario'}`}>
        {state === 'copied' ? 'Enlace copiado. Ábrelo en el otro dispositivo.' : null}
        {state === 'error' ? 'No se pudo copiar el enlace.' : null}
      </p>
    </div>
  )
}

function Sidebar({ current, seen, hits }) {
  return (
    <aside className="hidden w-[288px] shrink-0 flex-col gap-6 border-t-[6px] border-amarillo bg-cpa px-4 py-6 text-white lg:flex">
      <a href="#/" className="flex items-center gap-2.5 px-1.5 text-white no-underline hover:text-amarillo">
        <img src="/assets/logo-scsf.png" alt="" className="h-10 w-auto" />
        <span className="font-display text-[22px] font-extrabold uppercase leading-[0.95]">
          La Ruta del
          <br />
          Societario
        </span>
      </a>
      <ProgressCard seen={seen} />
      <nav aria-label="Estaciones">
        <p className="mb-2 ml-1.5 text-[13px] font-semibold text-[#CFCFCF]">Estaciones</p>
        <div className="relative">
          <div className="absolute bottom-6 left-[25px] top-6 w-1.5 bg-amarillo" aria-hidden="true" />
          {stations.map((station) => {
            const active = !hits && station.id === current
            const done = station.resources.filter((resource) => seen.has(resource.id)).length
            const hitCount = hits?.get(station.id) ?? 0
            const dot = active
              ? 'border-amarillo bg-amarillo text-negro'
              : station.detour
                ? 'border-rojo bg-rojo text-white'
                : hits && !hitCount
                  ? 'border-[#6A6A6A] bg-cpa text-white'
                  : 'border-amarillo bg-cpa text-white'
            return (
              <a
                key={station.id}
                href={stationHref(station.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex min-h-[52px] items-center gap-3 rounded-md py-0.5 pl-1.5 pr-2 text-white no-underline hover:bg-[#3A3A3A] hover:text-white ${
                  active ? 'bg-[#3A3A3A]' : ''
                }`}
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] font-display text-lg font-extrabold ${dot}`}>
                  {station.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-sm leading-tight ${active ? 'font-bold' : 'font-medium'}`}>{station.title}</span>
                  <span className={`block text-xs ${hits && hitCount ? 'text-amarillo' : 'text-[#CFCFCF]'}`}>
                    {hits
                      ? hitCount
                        ? plural(hitCount, 'resultado', 'resultados')
                        : 'Sin resultados'
                      : `${done} de ${station.resources.length} vistos`}
                  </span>
                </span>
              </a>
            )
          })}
        </div>
      </nav>
      <div className="mt-auto flex items-center gap-2.5 px-1.5">
        <img src="/assets/logo-cpa.png" alt="" className="h-8 w-auto rounded bg-white p-0.5" />
        <span className="text-xs leading-snug text-[#CFCFCF]">Revisado por el Comité Permanente Académico</span>
      </div>
    </aside>
  )
}

function MobileBar({ current, seen }) {
  const strip = useRef(null)
  useEffect(() => {
    strip.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [current])

  return (
    <header className="sticky top-0 z-20 border-t-[5px] border-amarillo bg-cpa text-white lg:hidden">
      <div className="flex items-center gap-2.5 py-2 pl-4 pr-3">
        <a href="#/" className="flex flex-1 items-center gap-2.5 text-white no-underline">
          <img src="/assets/logo-scsf.png" alt="" className="h-8 w-auto" />
          <span className="font-display text-xl font-extrabold uppercase leading-none">La Ruta del Societario</span>
        </a>
        <span className="whitespace-nowrap text-[13px] text-[#CFCFCF]">
          {seen.size} de {totalResources}
        </span>
      </div>
      <div className="h-1 bg-secundario">
        <div className="h-1 bg-amarillo" style={{ width: `${Math.round((seen.size / totalResources) * 100)}%` }} />
      </div>
      <nav aria-label="Estaciones" ref={strip} className="overflow-x-auto pb-3.5 pt-3">
        <div className="relative flex w-max px-3">
          <div className="absolute left-[44px] right-[44px] top-5 h-[5px] bg-amarillo" aria-hidden="true" />
          {stations.map((station) => {
            const active = station.id === current
            const dot = active ? 'border-amarillo bg-amarillo text-negro' : station.detour ? 'border-rojo bg-rojo' : 'border-amarillo bg-cpa'
            return (
              <a
                key={station.id}
                href={stationHref(station.id)}
                aria-current={active ? 'page' : undefined}
                className="relative flex w-[88px] flex-col items-center gap-1.5 text-white no-underline"
              >
                <span className={`flex h-11 w-11 items-center justify-center rounded-full border-[3px] font-display text-lg font-extrabold ${dot}`}>
                  {station.number}
                </span>
                <span className={`text-center text-[11px] leading-tight ${active ? 'font-bold text-white' : 'text-[#CFCFCF]'}`}>{station.short}</span>
              </a>
            )
          })}
        </div>
      </nav>
    </header>
  )
}

function StationView({ station, type, setType, seen, toggle }) {
  const index = stations.indexOf(station)
  const next = !station.detour ? stations[index + 1] : null
  const types = TYPES.filter((item) => station.resources.some((resource) => resource.type === item))
  const visible = station.resources.filter((resource) => type === 'Todo' || resource.type === type)

  return (
    <>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-5 border-b-[3px] border-negro pb-4 md:mt-8">
        <div className="flex min-w-0 flex-[1_1_420px] items-end gap-4">
          <span className={`numero-estacion font-display text-[72px] font-extrabold leading-[0.8] md:text-8xl ${station.detour ? 'text-rojo' : 'text-amarillo'}`}>
            {station.number}
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-[34px] font-extrabold uppercase leading-[0.95] md:text-[44px]">{station.title}</h1>
            <p className="mt-2 hidden max-w-[560px] text-[15px] leading-normal text-texto md:block">{station.description}</p>
          </div>
        </div>
        <p className="w-full text-base leading-normal text-texto md:hidden">{station.description}</p>
        <TypeFilter types={types} active={type} onPick={setType} />
      </div>

      {visible.length ? (
        <ul className="mt-4 flex flex-col gap-2.5 md:mt-6 md:block md:rounded-md md:border-2 md:border-negro md:bg-white [&>li]:max-md:rounded-md [&>li]:max-md:border-2 [&>li]:max-md:border-negro [&>li]:max-md:bg-white">
          {visible.map((resource) => (
            <ResourceRow
              key={resource.id}
              resource={resource}
              seen={seen}
              onToggle={toggle}
              startHere={resource.id === station.resources[0].id}
            />
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-texto">No hay recursos de este tipo en esta estación.</p>
      )}

      {next ? (
        <a
          href={stationHref(next.id)}
          className="mt-6 flex items-center justify-between gap-4 rounded-md border-2 border-negro bg-white px-4 py-3.5 no-underline hover:bg-amarillo-claro md:mt-7 md:px-6 md:py-4"
        >
          <span>
            <span className="block text-[13px] text-secundario">{next.detour ? 'Desvío opcional' : 'Siguiente estación'}</span>
            <span className="block font-display text-2xl font-extrabold uppercase md:text-[28px]">
              {next.number === '+' ? next.title : `${next.number} · ${next.title}`}
            </span>
          </span>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-negro bg-amarillo">
            <ArrowRight size={20} weight={2.6} />
          </span>
        </a>
      ) : null}
    </>
  )
}

function SearchResults({ result, query, seen, toggle, onPick, onClear }) {
  if (!result.total) {
    return (
      <section className="mt-10 max-w-[620px]">
        <h1 className="break-words font-display text-4xl font-extrabold uppercase leading-none">No hay resultados para «{query.trim()}»</h1>
        <p className="mt-3 text-base text-texto">Revisa cómo está escrita o prueba con un término más general.</p>
        <p className="mb-2.5 mt-7 text-sm font-semibold">Búsquedas frecuentes</p>
        <div className="flex flex-wrap gap-2">
          {FREQUENT.map((term) => (
            <button key={term} type="button" onClick={() => onPick(term)} className="boton-chico bg-white">
              {term}
            </button>
          ))}
        </div>
        <button type="button" onClick={onClear} className="mt-6 flex min-h-[44px] items-center gap-1.5 font-bold">
          <ArrowLeft /> Volver a la ruta
        </button>
      </section>
    )
  }

  return (
    <>
      <p className="mt-6 text-[15px] text-texto" role="status">
        <strong className="text-negro">
          {plural(result.total, 'resultado', 'resultados')} en {plural(result.groups.length, 'estación', 'estaciones')}
        </strong>{' '}
        para «{query.trim()}»
      </p>
      {result.groups.map(({ station, resources }) => (
        <section key={station.id} className="mt-6">
          <h2 className="flex items-center gap-2.5 font-display text-2xl font-extrabold uppercase">
            <span
              className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-negro text-base ${
                station.detour ? 'bg-rojo text-white' : 'bg-amarillo'
              }`}
            >
              {station.number}
            </span>
            {station.title}
          </h2>
          <ul className="mt-2.5 rounded-md border-2 border-negro bg-white">
            {resources.map((resource) => (
              <ResourceRow key={resource.id} resource={resource} seen={seen} onToggle={toggle} query={result.q} />
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}

function StudyView({ stationId, progress }) {
  const { seen, toggle, imported, dismissImported } = progress
  const station = stations.find((item) => item.id === stationId)
  const [query, setQuery] = useState('')
  const [type, setType] = useState('Todo')
  const input = useRef(null)

  useEffect(() => {
    setType('Todo')
    setQuery('')
    if (window.location.hash.includes('?buscar')) input.current?.focus()
  }, [stationId])

  const result = useMemo(() => searchRoute(query, type), [query, type])
  const hits = result ? new Map(result.groups.map((group) => [group.station.id, group.resources.length])) : null

  return (
    <div className="flex min-h-screen flex-col bg-fondo">
      <div className="flex flex-1">
        <Sidebar current={station.id} seen={seen} hits={hits} />
        <div className="flex min-w-0 flex-1 flex-col">
          <MobileBar current={station.id} seen={seen} />
          <main className="mx-auto w-full max-w-[1100px] flex-1 px-4 pb-12 pt-4 md:px-10 md:pt-6">
            <div className="flex flex-wrap items-center gap-4">
              <a href="#/" className="hidden min-h-[44px] items-center gap-1.5 text-sm font-semibold no-underline lg:flex">
                <ArrowLeft /> Inicio
              </a>
              <label className="flex h-[52px] min-w-0 flex-[1_1_380px] items-center gap-3 rounded-md border-2 border-negro bg-white pl-4 pr-1.5">
                <Search />
                <span className="sr-only">Buscar en toda la ruta</span>
                <input
                  ref={input}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Busca en toda la ruta: STROBE, Rayyan, lectura crítica…"
                  className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-secundario"
                />
                {query ? (
                  <button type="button" onClick={() => setQuery('')} aria-label="Borrar búsqueda" className="flex h-10 w-10 items-center justify-center rounded bg-fondo">
                    <Close />
                  </button>
                ) : null}
              </label>
            </div>

            {imported ? (
              <div role="status" className="mt-4 flex items-center justify-between gap-3 rounded-md border-2 border-negro bg-amarillo px-4 py-2.5 text-sm font-semibold">
                Se sumó el avance de otro dispositivo: {plural(imported, 'recurso visto', 'recursos vistos')}.
                <button type="button" onClick={dismissImported} aria-label="Cerrar aviso" className="flex h-9 w-9 shrink-0 items-center justify-center">
                  <Close />
                </button>
              </div>
            ) : null}

            {result ? (
              <>
                {query.trim().length >= MIN_QUERY && result.total ? (
                  <div className="mt-4">
                    <TypeFilter types={TYPES} active={type} onPick={setType} />
                  </div>
                ) : null}
                <SearchResults result={result} query={query} seen={seen} toggle={toggle} onPick={setQuery} onClear={() => setQuery('')} />
              </>
            ) : (
              <StationView station={station} type={type} setType={setType} seen={seen} toggle={toggle} />
            )}

            <div className="mt-10 lg:hidden">
              <ProgressCard seen={seen} dark={false} />
              <a href="#/" className="mt-4 flex min-h-[44px] items-center gap-1.5 text-sm font-semibold no-underline">
                <ArrowLeft /> Volver al inicio
              </a>
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default StudyView
