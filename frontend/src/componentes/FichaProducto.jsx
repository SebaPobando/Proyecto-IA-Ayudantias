import EtiquetaStock from './EtiquetaStock.jsx'
import IconoCategoria from './IconoCategoria.jsx'
import { formatearPrecio, nivelStock } from '../utilidades/formato.js'
import './FichaProducto.css'

// Ficha detallada de un producto: además de los datos, muestra el texto del corpus y su fuente.
function FichaProducto({ producto }) {
  const { clave } = nivelStock(producto.stock)
  const idTitulo = `ficha-${producto.codigo}`

  return (
    <article className={`ficha ficha--${clave}`} aria-labelledby={idTitulo}>
      <div className="ficha__vitrina">
        <IconoCategoria categoria={producto.categoria} className="ficha__icono" />
      </div>

      <div className="ficha__datos">
        <p className="ficha__meta">
          <span className="mono">{producto.codigo}</span> · {producto.categoria ?? 'Sin categoría'}
        </p>
        <h3 id={idTitulo} className="ficha__nombre">
          {producto.nombre}
        </h3>
        <p className="ficha__precio mono">{formatearPrecio(producto.precio)}</p>
        <EtiquetaStock stock={producto.stock} />

        <figure className="ficha__respaldo">
          <blockquote>
            <p>{producto.descripcion}</p>
          </blockquote>
          <figcaption>
            Fuente: <span className="mono">{producto.fuente}</span>
          </figcaption>
        </figure>
      </div>
    </article>
  )
}

export default FichaProducto