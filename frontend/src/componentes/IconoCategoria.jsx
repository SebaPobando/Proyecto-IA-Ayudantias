// Íconos de línea propios, uno por categoría del catálogo.
// Todos usan un lienzo de 24×24 y toman el color del texto que los rodea (currentColor).

const TRAZOS = {
  Periféricos: (
    <>
      <rect x="1.5" y="8" width="14" height="10" rx="2" />
      <path d="M5 11.5h.01M8.5 11.5h.01M12 11.5h.01M5.5 14.5h6" />
      <rect x="17.5" y="7" width="5" height="9" rx="2.5" />
      <path d="M20 9v2" />
    </>
  ),
  Audio: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <circle cx="12" cy="14" r="4" />
      <circle cx="12" cy="6.5" r="1" />
    </>
  ),
  Almacenamiento: (
    <>
      <rect x="3" y="7" width="18" height="10" rx="2" />
      <path d="M7 12h.01M11 12h6" />
    </>
  ),
  Accesorios: <path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5" />,
  Monitores: (
    <>
      <rect x="2" y="3" width="20" height="13" rx="2" />
      <path d="M8 21h8M12 16v5" />
    </>
  ),
  Redes: <path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01" />,
}

// Chip genérico para productos sin categoría o con una categoría nueva.
const TRAZO_GENERICO = (
  <>
    <rect x="6" y="6" width="12" height="12" rx="1" />
    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
  </>
)

function IconoCategoria({ categoria, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {TRAZOS[categoria] ?? TRAZO_GENERICO}
    </svg>
  )
}

export default IconoCategoria