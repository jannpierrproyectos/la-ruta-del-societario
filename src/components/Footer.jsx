import { LAST_UPDATED } from '../data/ruta.js'

function Footer() {
  return (
    <footer className="border-t-2 border-negro bg-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-texto sm:px-10">
        <p>
          <strong className="text-negro">La Ruta del Societario</strong> · Comité Permanente Académico, Sociedad Científica de San Fernando
        </p>
        <p>Última actualización: {LAST_UPDATED}</p>
      </div>
    </footer>
  )
}

export default Footer
