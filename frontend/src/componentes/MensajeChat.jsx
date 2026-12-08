import { useEffect, useState } from 'react'
import './MensajeChat.css'

// Marca las citas [1], [2]… del texto para que se vean como referencias.
function TextoConCitas({ texto }) {
  return texto.split(/(\[\d+\])/).map((parte, indice) =>
    /^\[\d+\]$/.test(parte) ? (
      <sup key={indice} className="mensaje__cita">
        {parte}
      </sup>
    ) : (
      parte
    ),
  )
}

// Muestra el trace_id con un botón para copiarlo y buscarlo en los logs del backend.
function TrazaCopiable({ traceId }) {
  const [copiado, setCopiado] = useState(false)

  // El aviso "Copiado" desaparece a los 2 segundos.
  useEffect(() => {
    if (!copiado) return
    const temporizador = setTimeout(() => setCopiado(false), 2000)
    return () => clearTimeout(temporizador)
  }, [copiado])

  async function copiar() {
    try {
      await navigator.clipboard.writeText(traceId)
      setCopiado(true)
    } catch {
      // Sin permiso de portapapeles: el identificador sigue visible para copiarlo a mano.
    }
  }

  return (
    <p className="mensaje__traza">
      <span>trace_id</span>
      <code className="mono">{traceId}</code>
      <button type="button" className="mensaje__copiar" onClick={copiar}>
        {copiado ? 'Copiado' : 'Copiar'}
      </button>
    </p>
  )
}

function MensajeChat({ mensaje, onReintentar, deshabilitado }) {
  if (mensaje.rol === 'usuario') {
    return (
      <li className="mensaje mensaje--usuario">
        <span className="visualmente-oculto">Tú: </span>
        <p>{mensaje.texto}</p>
      </li>
    )
  }

  return (
    <li className={`mensaje mensaje--asistente mensaje--${mensaje.tipo}`}>
      <span className="mensaje__avatar mono" aria-hidden="true">
        J
      </span>
      <div className="mensaje__cuerpo">
        <span className="visualmente-oculto">Jengismart: </span>

        {mensaje.simulada && <span className="mensaje__modo">Modo simulado · respuesta extractiva</span>}

        <p className="mensaje__texto">
          <TextoConCitas texto={mensaje.texto} />
        </p>

        {mensaje.tipo === 'respuesta' && (
          <div className="mensaje__fuentes">
            <span>Fuentes:</span>
            <ul>
              {mensaje.fuentes.map((fuente) => (
                <li key={fuente} className="mono">
                  {fuente}
                </li>
              ))}
            </ul>
          </div>
        )}

        {mensaje.tipo === 'sin-respaldo' && (
          <p className="mensaje__nota">
            No hay fuentes que respalden una respuesta, así que el asistente prefiere no inventar.
          </p>
        )}

        {mensaje.tipo === 'error' && (
          <button type="button" className="boton" onClick={onReintentar} disabled={deshabilitado}>
            Reintentar
          </button>
        )}

        {mensaje.traceId && <TrazaCopiable traceId={mensaje.traceId} />}
      </div>
    </li>
  )
}

export default MensajeChat