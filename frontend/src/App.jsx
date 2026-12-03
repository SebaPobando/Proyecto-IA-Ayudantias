import { useEffect, useState } from 'react'

// Componente TEMPORAL del paso 2: solo comprueba que el proxy llega a FastAPI.
// En los pasos 3 y 4 se reemplaza por la tienda real y el cliente de la API.
function App() {
  const [estado, setEstado] = useState('Comprobando conexión…')

  useEffect(() => {
    fetch('/api/salud')
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
        return respuesta.json()
      })
      .then((datos) => setEstado(`API en línea: ${JSON.stringify(datos)}`))
      .catch((error) => setEstado(`Sin conexión con la API (${error.message})`))
  }, [])

  return (
    <main>
      <h1>Jengismart</h1>
      <p>{estado}</p>
    </main>
  )
}

export default App