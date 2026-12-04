import IconoCategoria from './IconoCategoria.jsx'
import { formatearPrecio, nivelStock } from '../utilidades/formato.js'
import './TarjetaProducto.css'

// Muestra un producto del catálogo. Solo recibe datos: no llama a la API.
function TarjetaProducto({ producto }) {
  const stock = nivelStock(producto.stock)

  return (
    <article className={`tarjeta tarjeta--${stock.clave}`}>
      <div className="tarjeta__vitrina">
        <IconoCategoria categoria={producto.categoria} className="tarjeta__icono" />
        <span className="tarjeta__codigo mono">{producto.codigo}</span>
      </div>

      <div className="tarjeta__cuerpo">
        <p className="tarjeta__categoria">{producto.categoria ?? 'Sin categoría'}</p>
        <h3 className="tarjeta__nombre">{producto.nombre}</h3>
        <p className="tarjeta__precio mono">{formatearPrecio(producto.precio)}</p>
        <p className={`stock stock--${stock.clave}`}>
          <span className="stock__punto" aria-hidden="true" />
          {stock.texto}
        </p>
      </div>
    </article>
  )
}

export default TarjetaProducto