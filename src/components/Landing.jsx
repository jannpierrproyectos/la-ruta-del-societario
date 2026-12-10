import { useRef } from 'react'
import { mainStations, stations, totalResources } from '../data/ruta.js'
import { stationHref } from '../lib/route.js'
import { plural } from '../lib/text.js'
import { Logos } from './Logos.jsx'
import Footer from './Footer.jsx'
import { ArrowRight, Chevron, Close, Plus } from './Icons.jsx'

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

function SobreElCPA({ dialog }) {
  const close = () => dialog.current?.close()
  return (
    <dialog
      ref={dialog}
      aria-labelledby="sobre-el-cpa-titulo"
      onClick={(event) => event.target === dialog.current && close()}
      className="sobre-dialogo m-0 mt-auto w-full max-w-none overflow-y-auto rounded-t-md border-t-8 border-amarillo bg-white p-0 text-texto sm:m-auto sm:max-w-[640px] sm:rounded-md sm:border-[3px] sm:border-negro sm:border-t-8 sm:border-t-amarillo"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-white px-5 pb-3 pt-4 sm:px-9 sm:pb-2 sm:pt-7">
          <h2 id="sobre-el-cpa-titulo" className="font-display text-[30px] font-extrabold uppercase leading-[0.95] text-negro sm:text-[40px]">
            Sobre el CPA
          </h2>
          <button type="button" onClick={close} className="boton-chico -mr-2 border-transparent px-3" aria-label="Cerrar">
            <Close size={20} />
          </button>
      </div>
      <div className="px-5 pb-6 sm:px-9 sm:pb-9">
        <div className="mt-1 space-y-3 text-[15px] leading-normal sm:mt-3 sm:space-y-4 sm:text-base sm:leading-relaxed">
          <p>
            El Comité Permanente Académico (CPA) es uno de los comités de la Sociedad Científica de San Fernando (SCSF). La SCSF la
            fundaron estudiantes y docentes de la Facultad de Medicina de la Universidad Nacional Mayor de San Marcos el 7 de junio de
            1991, para promover la investigación científica en el pregrado.
          </p>
          <p>
            El CPA se encarga de la formación académica de los socios: organiza clases y cursos que van desde repasos de ciencias básicas
            hasta lectura crítica y metodología de la investigación. La Ruta del Societario reúne los recursos que el comité recomienda a
            quien recién empieza a investigar.
          </p>
        </div>
        <dl className="mt-5 border-t-[3px] border-negro pt-4 text-sm leading-snug sm:mt-7 sm:pt-5 sm:text-[15px]">
          <div className="grid gap-0.5 sm:grid-cols-[150px_1fr] sm:gap-4">
            <dt className="font-bold text-negro">Iniciativa</dt>
            <dd className="m-0">
              Sarah Berenice Quiroz Bobadilla
              <br />
              <span className="text-secundario">Directora del Comité Permanente Académico</span>
            </dd>
          </div>
          <div className="mt-3 grid gap-0.5 sm:mt-4 sm:grid-cols-[150px_1fr] sm:gap-4">
            <dt className="font-bold text-negro">Diseño y desarrollo</dt>
            <dd className="m-0">
              Jann Pierr Franco Manrique Hidalgo
              <br />
              <span className="text-secundario">Coordinador de Investigación del Comité Permanente Académico</span>
            </dd>
          </div>
          <div className="mt-3 grid gap-0.5 sm:mt-4 sm:grid-cols-[150px_1fr] sm:gap-4">
            <dt className="font-bold text-negro">Gestión</dt>
            <dd className="m-0">2026</dd>
          </div>
        </dl>
      </div>
    </dialog>
  )
}

function Landing() {
  const dialog = useRef(null)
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
        <nav className="flex items-center gap-6">
          <a href={stationHref(stations[0].id)} className="hidden min-h-[44px] items-center font-bold no-underline sm:flex">
            Recursos
          </a>
          <button
            type="button"
            onClick={() => dialog.current?.showModal()}
            className="flex min-h-[44px] cursor-pointer items-center bg-transparent p-0 font-bold text-negro hover:text-rojo"
          >
            Sobre el CPA
          </button>
        </nav>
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

      <SobreElCPA dialog={dialog} />

      <Footer />
    </div>
  )
}

export default Landing
