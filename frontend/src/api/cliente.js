// Única puerta del frontend hacia la API de Jengismart.
// Las rutas empiezan con /api: el proxy de Vite quita ese prefijo y las envía a FastAPI.
// Ningún componente llama a fetch: todos usan las funciones exportadas al final.

const BASE = '/api'
const TIEMPO_MAXIMO_MS = 10000
// El modelo real se crea con timeout=30 s (src/configuracion.py); se deja un margen.
const TIEMPO_MAXIMO_CONSULTA_MS = 35000

// Códigos que el proxy devuelve, sin JSON, cuando FastAPI no responde.
const SIN_BACKEND = new Set([502, 503, 504])

// Error con la misma forma que el JSON de error de la API: codigo, mensaje y campos.
export class ErrorApi extends Error {
    constructor({ estado, codigo, mensaje, campos = [] }) {
        super(mensaje)
        this.name = 'ErrorApi'
        this.estado = estado // código HTTP; 0 cuando no hubo respuesta
        this.codigo = codigo
        this.campos = campos
    }
}

// Lee el cuerpo como JSON solo si el servidor dice que lo es.
async function leerJson(respuesta) {
    const tipo = respuesta.headers.get('Content-Type') ?? ''
    if (!tipo.includes('application/json')) return null
    try {
        return await respuesta.json()
    } catch {
        return null
    }
}

async function pedir(ruta, { metodo = 'GET', cuerpo, signal, tiempoMaximoMs = TIEMPO_MAXIMO_MS } = {}) {
    // Señal que se activa sola al pasar el tiempo máximo; se combina con la del componente.
    const limite = AbortSignal.timeout(tiempoMaximoMs)
    const senal = signal ? AbortSignal.any([signal, limite]) : limite

    let respuesta
    try {
        respuesta = await fetch(`${BASE}${ruta}`, {
            method: metodo,
            headers: cuerpo === undefined ? undefined : { 'Content-Type': 'application/json' },
            body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
            signal: senal,
        })
    } catch (error) {
        // Cancelación pedida por el componente: se propaga tal cual para que la ignore.
        if (signal?.aborted) throw error
        if (limite.aborted) {
            throw new ErrorApi({ estado: 0, codigo: 'tiempo_agotado', mensaje: 'La tienda tardó demasiado en responder.' })
        }
        throw new ErrorApi({ estado: 0, codigo: 'sin_conexion', mensaje: 'No hay conexión con la tienda.' })
    }

    const datos = await leerJson(respuesta)
    if (respuesta.ok) return datos

    if (datos === null && SIN_BACKEND.has(respuesta.status)) {
        throw new ErrorApi({ estado: respuesta.status, codigo: 'sin_conexion', mensaje: 'La API no está disponible.' })
    }

    // Formato común de la API: { codigo, mensaje, campos? } (API/servicio/errores.py).
    throw new ErrorApi({
        estado: respuesta.status,
        codigo: datos?.codigo ?? `http_${respuesta.status}`,
        mensaje: datos?.mensaje ?? `Error HTTP ${respuesta.status}.`,
        campos: datos?.campos ?? [],
    })
}

// ---- Funciones públicas: una por endpoint ----

export function obtenerSalud(opciones) {
    return pedir('/salud', opciones)
}

export function listarProductos(opciones) {
    return pedir('/productos', opciones)
}

export function obtenerProducto(codigo, opciones) {
    return pedir(`/productos/${encodeURIComponent(codigo)}`, opciones)
}

export function consultarAsistente(pregunta, opciones) {
    return pedir('/consultas', {
        tiempoMaximoMs: TIEMPO_MAXIMO_CONSULTA_MS,
        ...opciones,
        metodo: 'POST',
        cuerpo: { pregunta },
    })
}

// ---- Ayudas para los componentes ----

// true cuando el error viene de una cancelación hecha por el propio componente.
export function esCancelacion(error) {
    return error?.name === 'AbortError'
}

const MENSAJES = {
    sin_conexion: 'No pudimos conectar con la tienda. Revisa que la API esté en marcha.',
    tiempo_agotado: 'La tienda tardó demasiado en responder. Intenta de nuevo.',
    entrada_invalida: 'Revisa los datos ingresados.',
    error_interno: 'Ocurrió un error inesperado en la tienda. Intenta más tarde.',
}

// Texto en español, apto para mostrar a quien compra.
export function describirError(error) {
    if (!(error instanceof ErrorApi)) return 'Ocurrió un error inesperado.'
    // El 404 de un producto ya trae un mensaje claro: "No existe el producto Z99."
    if (error.codigo === 'no_encontrado') return error.message
    return MENSAJES[error.codigo] ?? error.message
}