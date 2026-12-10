export function Logos({ size = 'h-11', framed = false }) {
  const frame = framed ? 'rounded bg-white p-0.5' : ''
  return (
    <div className="flex items-center gap-3">
      <img className={`${size} w-auto`} src="/assets/logo-scsf.png" alt="Escudo de la Sociedad Científica de San Fernando" />
      <img className={`${size} w-auto ${frame}`} src="/assets/logo-cpa.png" alt="Escudo del Comité Permanente Académico" />
    </div>
  )
}
