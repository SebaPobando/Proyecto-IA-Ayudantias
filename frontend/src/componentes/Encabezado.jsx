import EstadoServicio from './EstadoServicio.jsx'
import './Encabezado.css'

// Secciones de la página; cada href apunta al id de una <section> de App.jsx.
const ENLACES = [
  { href: '#catalogo', texto: 'Catálogo' },
  { href: '#buscar', texto: 'Buscar por código' },
  { href: '#asistente', texto: 'Asistente' },
]

function Encabezado() {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado__fila">
        <a className="marca" href="#inicio" aria-label="Jengismart, ir al inicio">
          <svg className="marca__icono" viewBox="0 0 64 64" aria-hidden="true">
            <rect x="6" y="6" width="52" height="52" rx="12" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M38 16v22a10 10 0 0 1-20 0" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            <circle cx="38" cy="16" r="4" fill="var(--color-ok)" />
          </svg>
          <span className="marca__nombre">
            Jengi<span className="marca__acento">smart</span>
          </span>
        </a>

        <nav className="navegacion" aria-label="Secciones de la tienda">
          <ul>
            {ENLACES.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href}>{enlace.texto}</a>
              </li>
            ))}
          </ul>
        </nav>

        <EstadoServicio />
      </div>
    </header>
  )
}

export default Encabezado