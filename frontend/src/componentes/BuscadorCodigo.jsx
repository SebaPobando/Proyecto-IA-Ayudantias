import { useEffect, useRef, useState } from 'react'
import { ErrorApi, describirError, esCancelacion, obtenerProducto } from '../api/cliente.js'
import FichaProducto from './FichaProducto.jsx'
import './BuscadorCodigo.css'

// Misma regla que el backend: Path(pattern=r"^[A-Z][0-9]{2}$") en API/servicio/main.py.
const FORMATO_CODIGO = /^[A-Z][0-9]{2}$/
const SUGERENCIAS = ['T01', 'D09', 'S06']
const SIN_RESULTADO = { fase: 'inicial', producto: null, mensaje: '' }

// Devuelve el mensaje de validación, o '' si el código tiene buen formato.
function validarCodigo(codigo) {
  if (codigo === '') return 'Escribe un código para buscar.'
  if (!FORMATO_CODIGO.test(codigo)) return 'El código tiene una letra y dos dígitos, por ejemplo T01.'
  return ''
}

function BuscadorCodigo() {
  const [codigo, setCodigo] = useState('')
  const [errorFormato, setErrorFormato] = useState('')
  const [resultado, setResultado] = useState(SIN_RESULTADO)
  const entrada = useRef(null)
  const busquedaEnCurso = useRef(null)

  // Al desmontar el componente se cancela la búsqueda que siga pendiente.
  useEffect(() => () => busquedaEnCurso.current?.abort(), [])

  async function buscar(valor) {
    const limpio = valor.trim().toUpperCase()
    setCodigo(limpio)

    // Toda búsqueda nueva cancela la anterior: solo cuenta la última respuesta.
    busquedaEnCurso.current?.abort()

    // Primera capa: se valida en el navegador y no se molesta a la API.
    const problema = validarCodigo(limpio)
    setErrorFormato(problema)
    if (problema) {
      setResultado(SIN_RESULTADO)
      entrada.current?.focus()
      return
    }

    const control = new AbortController()
    busquedaEnCurso.current = control
    setResultado({ fase: 'buscando', producto: null, mensaje: '' })

    try {
      const producto = await obtenerProducto(limpio, { signal: control.signal })
      setResultado({ fase: 'encontrado', producto, mensaje: '' })
    } catch (error) {
      if (esCancelacion(error)) return
      const noExiste = error instanceof ErrorApi && error.codigo === 'no_encontrado'
      setResultado({ fase: noExiste ? 'no-encontrado' : 'error', producto: null, mensaje: describirError(error) })
    }
  }

  function enviar(evento) {
    evento.preventDefault()
    buscar(codigo)
  }

  const buscando = resultado.fase === 'buscando'

  return (
    <div className="buscador">
      <form className="buscador__formulario" onSubmit={enviar} noValidate>
        <label htmlFor="codigo-producto" className="buscador__etiqueta">
          Código del producto
        </label>
        <div className="buscador__fila">
          <input
            id="codigo-producto"
            ref={entrada}
            className="campo mono buscador__campo"
            value={codigo}
            onChange={(evento) => setCodigo(evento.target.value.toUpperCase())}
            placeholder="T01"
            autoComplete="off"
            spellCheck={false}
            aria-invalid={errorFormato ? 'true' : 'false'}
            aria-describedby={errorFormato ? 'codigo-error' : 'codigo-ayuda'}
          />
          <button type="submit" className="boton" disabled={buscando}>
            {buscando ? 'Buscando…' : 'Buscar'}
          </button>
        </div>

        {errorFormato ? (
          <p id="codigo-error" className="buscador__mensaje buscador__mensaje--error" role="alert">
            {errorFormato}
          </p>
        ) : (
          <p id="codigo-ayuda" className="buscador__mensaje">
            Una letra y dos dígitos. Las minúsculas se convierten solas.
          </p>
        )}

        <div className="buscador__sugerencias">
          <span>Prueba con:</span>
          {SUGERENCIAS.map((sugerencia) => (
            <button
              key={sugerencia}
              type="button"
              className="sugerencia mono"
              onClick={() => buscar(sugerencia)}
              disabled={buscando}
            >
              {sugerencia}
            </button>
          ))}
        </div>
      </form>

      <div className="buscador__resultado" aria-live="polite" aria-busy={buscando}>
        {resultado.fase === 'encontrado' && <FichaProducto producto={resultado.producto} />}

        {resultado.fase === 'no-encontrado' && (
          <div className="aviso">
            <p>
              {resultado.mensaje} Revisa el código o busca el producto en el <a href="#catalogo">catálogo</a>.
            </p>
          </div>
        )}

        {resultado.fase === 'error' && (
          <div className="aviso aviso--error" role="alert">
            <p>{resultado.mensaje}</p>
            <button type="button" className="boton" onClick={() => buscar(codigo)}>
              Reintentar
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default BuscadorCodigo