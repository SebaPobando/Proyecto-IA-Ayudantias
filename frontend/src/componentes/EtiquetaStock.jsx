import { nivelStock } from '../utilidades/formato.js'
import './EtiquetaStock.css'

// Punto de color + texto del stock. La usan la tarjeta del catálogo y la ficha del buscador.
function EtiquetaStock({ stock }) {
  const nivel = nivelStock(stock)

  return (
    <p className={`stock stock--${nivel.clave}`}>
      <span className="stock__punto" aria-hidden="true" />
      {nivel.texto}
    </p>
  )
}

export default EtiquetaStock