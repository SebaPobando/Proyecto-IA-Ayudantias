import { useEffect, useState } from 'react'
import { obtenerSalud } from '../api/cliente.js'
import './EstadoServicio.css'

// Cada cuánto se vuelve a preguntar a la API si está en línea.
const INTERVALO_MS = 15000

const TEXTOS = {
  comprobando: 'Comprobando…',
  'en-linea': 'Asistente en línea',
  'sin-conexion': 'Sin conexión',
}

function EstadoServicio() {
  const [estado, setEstado] = useState('comprobando')

  useEffect(() => {
    // Evita actualizar el estado si el componente ya se desmontó.
    let activo = true

    async function comprobar() {
      try {
        await obtenerSalud()
        if (activo) setEstado('en-linea')
      } catch {
        if (activo) setEstado('sin-conexion')
      }
    }

    comprobar()
    const intervalo = setInterval(comprobar, INTERVALO_MS)

    // Limpieza: se ejecuta al desmontar el componente.
    return () => {
      activo = false
      clearInterval(intervalo)
    }
  }, [])

  return (
    <p className={`estado estado--${estado}`} role="status">
      <span className="estado__punto" aria-hidden="true" />
      {TEXTOS[estado]}
    </p>
  )
}

export default EstadoServicio