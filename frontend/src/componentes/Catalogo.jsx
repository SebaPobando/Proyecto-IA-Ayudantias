import { useEffect, useState } from 'react'
import { describirError, esCancelacion, listarProductos } from '../api/cliente.js'
import TarjetaProducto from './TarjetaProducto.jsx'
import './Catalogo.css'

const TODAS = 'Todas'
const TARJETAS_DE_CARGA = 6

// Estado inicial y de cada reintento: todavía no hay productos ni error.
const CARGANDO = { fase: 'cargando', productos: [], error: null }

function Catalogo() {
  const [estado, setEstado] = useState(CARGANDO)
  const [intento, setIntento] = useState(0)
  const [categoria, setCategoria] = useState(TODAS)

  // Pide el catálogo al montar y cada vez que cambia "intento" (botón Reintentar).
  useEffect(() => {
    const control = new AbortController()

    listarProductos({ signal: control.signal })
      .then((productos) => setEstado({ fase: 'listo', productos, error: null }))
      .catch((error) => {
        if (!esCancelacion(error)) setEstado({ fase: 'error', productos: [], error })
      })

    // Si el componente se desmonta antes de la respuesta, se cancela la petición.
    return () => control.abort()
  }, [intento])

  function reintentar() {
    setEstado(CARGANDO)
    setIntento((anterior) => anterior + 1)
  }

  if (estado.fase === 'cargando') {
    return (
      <div className="catalogo__grilla" aria-busy="true">
        <p className="visualmente-oculto" role="status">
          Cargando catálogo…
        </p>
        {Array.from({ length: TARJETAS_DE_CARGA }, (_, indice) => (
          <div key={indice} className="tarjeta-carga" aria-hidden="true" />
        ))}
      </div>
    )
  }

  if (estado.fase === 'error') {
    return (
      <div className="aviso aviso--error" role="alert">
        <p>{describirError(estado.error)}</p>
        <button type="button" className="boton" onClick={reintentar}>
          Reintentar
        </button>
      </div>
    )
  }

  if (estado.productos.length === 0) {
    return (
      <div className="aviso">
        <p>Todavía no hay productos en el catálogo.</p>
      </div>
    )
  }

  // Categorías en el orden en que aparecen en el catálogo, sin repetir.
  const categorias = [TODAS, ...new Set(estado.productos.map((producto) => producto.categoria ?? 'Otros'))]
  const visibles =
    categoria === TODAS
      ? estado.productos
      : estado.productos.filter((producto) => (producto.categoria ?? 'Otros') === categoria)

  return (
    <>
      <div className="catalogo__barra">
        <div className="filtros" role="group" aria-label="Filtrar por categoría">
          {categorias.map((nombre) => (
            <button
              key={nombre}
              type="button"
              className="filtro"
              aria-pressed={categoria === nombre}
              onClick={() => setCategoria(nombre)}
            >
              {nombre}
            </button>
          ))}
        </div>
        <p className="catalogo__conteo" aria-live="polite">
          {visibles.length} {visibles.length === 1 ? 'producto' : 'productos'}
        </p>
      </div>

      <ul className="catalogo__grilla">
        {visibles.map((producto) => (
          <li key={producto.codigo}>
            <TarjetaProducto producto={producto} />
          </li>
        ))}
      </ul>
    </>
  )
}

export default Catalogo