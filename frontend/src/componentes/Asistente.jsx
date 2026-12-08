import { useEffect, useRef, useState } from 'react'
import { consultarAsistente, describirError, esCancelacion } from '../api/cliente.js'
import { LARGO_MAXIMO, interpretarRespuesta, validarPregunta } from '../utilidades/respuesta.js'
import MensajeChat from './MensajeChat.jsx'
import './Asistente.css'

// Una pregunta de cada tipo: producto, despacho, retiro y una que el corpus no cubre.
const SUGERENCIAS = [
  '¿Qué precio tiene el monitor?',
  '¿Desde qué subtotal el despacho es gratis?',
  '¿Cuánto cuesta el retiro en tienda?',
  '¿Cuál es la garantía del teclado T01?',
]

function Asistente() {
  const [mensajes, setMensajes] = useState([])
  const [pregunta, setPregunta] = useState('')
  const [errorPregunta, setErrorPregunta] = useState('')
  const [enviando, setEnviando] = useState(false)
  const siguienteId = useRef(1)
  const consultaEnCurso = useRef(null)
  const historial = useRef(null)
  const campo = useRef(null)

  // Al desmontar el componente se cancela la consulta que siga pendiente.
  useEffect(() => () => consultaEnCurso.current?.abort(), [])

  // Con cada mensaje nuevo, el historial baja hasta el final (solo dentro de su caja).
  useEffect(() => {
    const caja = historial.current
    if (caja) caja.scrollTop = caja.scrollHeight
  }, [mensajes, enviando])

  function agregarMensaje(mensaje) {
    const id = siguienteId.current
    siguienteId.current += 1
    setMensajes((anteriores) => [...anteriores, { id, ...mensaje }])
  }

  // Envía una pregunta ya validada y agrega la respuesta (o el error) al historial.
  async function consultar(texto) {
    const control = new AbortController()
    consultaEnCurso.current = control
    setEnviando(true)

    try {
      const respuesta = await consultarAsistente(texto, { signal: control.signal })
      agregarMensaje({ rol: 'asistente', ...interpretarRespuesta(respuesta) })
    } catch (error) {
      if (esCancelacion(error)) return
      agregarMensaje({ rol: 'asistente', tipo: 'error', texto: describirError(error), pregunta: texto })
    } finally {
      setEnviando(false)
    }
  }

  function preguntar(texto) {
    const limpia = texto.trim()
    const problema = validarPregunta(limpia)
    setErrorPregunta(problema)
    if (problema) {
      campo.current?.focus()
      return
    }

    agregarMensaje({ rol: 'usuario', texto: limpia })
    setPregunta('')
    consultar(limpia)
  }

  // Reintentar quita el mensaje de error y repite la misma pregunta, sin duplicarla.
  function reintentar(mensaje) {
    setMensajes((anteriores) => anteriores.filter((otro) => otro.id !== mensaje.id))
    consultar(mensaje.pregunta)
  }

  function enviar(evento) {
    evento.preventDefault()
    if (!enviando) preguntar(pregunta)
  }

  // Enter envía; Shift+Enter agrega un salto de línea.
  function alPresionarTecla(evento) {
    if (evento.key === 'Enter' && !evento.shiftKey && !evento.nativeEvent.isComposing) {
      evento.preventDefault()
      if (!enviando) preguntar(pregunta)
    }
  }

  function limpiarConversacion() {
    setMensajes([])
    setErrorPregunta('')
    campo.current?.focus()
  }

  const largo = pregunta.trim().length

  return (
    <div className="asistente">
      <div className="asistente__cabecera">
        <p>
          Pregunta por precios, stock, despacho o retiro. Cada pregunta se responde por separado: el asistente no
          recuerda las anteriores.
        </p>
        {mensajes.length > 0 && (
          <button type="button" className="asistente__limpiar" onClick={limpiarConversacion} disabled={enviando}>
            Limpiar conversación
          </button>
        )}
      </div>

      <div ref={historial} className="asistente__historial">
        {mensajes.length === 0 ? (
          <div className="asistente__vacio">
            <p>Prueba con una de estas preguntas:</p>
            <div className="asistente__sugerencias">
              {SUGERENCIAS.map((sugerencia) => (
                <button
                  key={sugerencia}
                  type="button"
                  className="asistente__sugerencia"
                  onClick={() => preguntar(sugerencia)}
                >
                  {sugerencia}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <ol className="asistente__mensajes" role="log" aria-label="Conversación con el asistente">
            {mensajes.map((mensaje) => (
              <MensajeChat
                key={mensaje.id}
                mensaje={mensaje}
                onReintentar={() => reintentar(mensaje)}
                deshabilitado={enviando}
              />
            ))}
          </ol>
        )}

        {enviando && (
          <p className="asistente__escribiendo" role="status">
            <span className="asistente__puntos" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            Buscando en el catálogo…
          </p>
        )}
      </div>

      <form className="asistente__formulario" onSubmit={enviar} noValidate>
        <label htmlFor="pregunta-asistente" className="visualmente-oculto">
          Tu pregunta
        </label>
        <textarea
          id="pregunta-asistente"
          ref={campo}
          className="campo asistente__campo"
          rows={2}
          value={pregunta}
          onChange={(evento) => {
            setPregunta(evento.target.value)
            // Al volver a escribir, el aviso anterior deja de aplicar.
            if (errorPregunta) setErrorPregunta('')
          }}
          onKeyDown={alPresionarTecla}
          placeholder="Ej.: ¿Cuánto cuesta el parlante?"
          aria-invalid={errorPregunta ? 'true' : 'false'}
          aria-describedby={errorPregunta ? 'pregunta-error' : 'pregunta-ayuda'}
        />
        <div className="asistente__pie">
          {errorPregunta ? (
            <p id="pregunta-error" className="asistente__mensaje asistente__mensaje--error" role="alert">
              {errorPregunta}
            </p>
          ) : (
            <p id="pregunta-ayuda" className="asistente__mensaje">
              Enter para enviar · Shift+Enter para una nueva línea
            </p>
          )}
          <span className={`asistente__contador mono${largo > LARGO_MAXIMO ? ' asistente__contador--excedido' : ''}`}>
            {largo}/{LARGO_MAXIMO}
          </span>
          <button type="submit" className="boton" disabled={enviando}>
            {enviando ? 'Enviando…' : 'Enviar'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Asistente