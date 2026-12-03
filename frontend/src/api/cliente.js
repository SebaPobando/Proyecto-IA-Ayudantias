// Única puerta del frontend hacia la API de Jengismart.
// Las rutas empiezan con /api: el proxy de Vite quita ese prefijo y las envía a FastAPI.
// En el paso 4 este archivo suma el catálogo, las consultas y el manejo de errores.

const BASE = '/api'

export async function obtenerSalud() {
    const respuesta = await fetch(`${BASE}/salud`)
    if (!respuesta.ok) {
        throw new Error(`HTTP ${respuesta.status}`)
    }
    return respuesta.json()
}