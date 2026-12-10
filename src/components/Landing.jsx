import { mainStations, stations, totalResources } from '../data/ruta.js'
import { stationHref } from '../lib/route.js'
import { plural } from '../lib/text.js'
import { Logos } from './Logos.jsx'
import Footer from './Footer.jsx'
import { ArrowRight, Chevron, Plus } from './Icons.jsx'

const detour = stations.find((station) => station.detour)

function RouteMap() {
  return (
    <div className="relative border-2 border-negro bg-white p-4 sm:rounded-md sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-display text-2xl font-extrabold uppercase sm:text-[26px]">Mapa de la ruta</h2>
        <span className="text-sm text-secundario">5 estaciones y 1 desvío</span>
      </div>

      <div className="relative mt-4">
        <div className="absolute bottom-6 left-[19px] top-6 w-2 border-x-2 border-negro bg-amarillo" aria-hidden="true" />
        <ol className="relative">
          {mainStations.map((station) => (
            <li key={station.id}>
              <a
                href={stationHref(station.id)}
                className="group flex min-h-[58px] items-center gap-3.5 rounded py-1 pr-2 no-underline hover:bg-amarillo-claro"
              >
                <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border-[3px] border-negro bg-white font-display text-xl font-extrabold group-hover:bg-amarillo">
                  {station.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold leading-tight">{station.title}</span>
                  <span className="block text-sm text-secundario">{plural(station.resources.length, 'recurso', 'recursos')}</span>
                </span>
                <Chevron />
              </a>
            </li>
          ))}
        </ol>
      </div>

      <a
        href={stationHref(detour.id)}
        className="mt-2 flex items-center gap-3.5 border-t-2 border-dashed border-rojo pr-2 pt-3 no-underline hover:bg-amarillo-claro"
      >
        <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-rojo text-white">
          <Plus />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold leading-tight">Desvío: {detour.title}</span>
          <span className="block text-sm text-secundario">Si tu estudio usa cuestionarios o escalas</span>
        </span>
        <Chevron />
      </a>
    </div>
  )
}

function Landing() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden border-t-8 border-amarillo bg-papel">
      <header className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-10">
        <div className="flex items-center gap-3">
          <Logos size="h-10 sm:h-11" />
          <p className="hidden text-sm leading-snug text-secundario md:block">
            Sociedad Científica de San Fernando
            <br />
            Comité Permanente Académico
          </p>
        </div>
        <a href={stationHref(stations[0].id)} className="flex min-h-[44px] items-center font-bold no-underline">
          Recursos
        </a>
      </header>

      <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-wrap items-center gap-10 px-5 pb-0 pt-4 sm:px-10 lg:gap-14 lg:pb-14 lg:pt-10">
        <section className="min-w-0 flex-[1_1_520px]">
          <p className="text-sm text-secundario md:hidden">Sociedad Científica de San Fernando · Comité Permanente Académico</p>
          <h1 className="mt-3 font-display text-[clamp(3.5rem,6.6vw,6rem)] font-extrabold uppercase leading-[0.9] md:mt-0">
            La Ruta del
            <br />
            <span className="marcador px-1">Societario</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-[#2E2E2E] sm:text-xl">
            {totalResources} recursos para investigar en salud, ordenados en cinco estaciones. Del primer artículo que lees a tu primera
            revisión sistemática.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={stationHref(stations[0].id)} className="boton-principal">
              Empezar la ruta <ArrowRight />
            </a>
            <a href={`${stationHref(stations[0].id)}?buscar`} className="boton-secundario">
              Buscar un recurso
            </a>
          </div>
        </section>

        <section className="relative -mx-5 w-[calc(100%+2.5rem)] flex-[1_1_420px] bg-amarillo px-4 py-6 sm:mx-0 sm:w-auto sm:max-w-[480px] sm:bg-transparent sm:p-0">
          <div className="absolute -bottom-14 -top-10 left-16 right-[-100vw] hidden bg-amarillo sm:block" aria-hidden="true" />
          <RouteMap />
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Landing
