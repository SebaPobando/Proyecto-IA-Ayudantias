// Reglas del asistente que no dependen de React: validación de la pregunta
// e interpretación de la respuesta de POST /consultas.

// Mismos límites que el esquema Consulta del backend (API/servicio/esquemas.py).
export const LARGO_MINIMO = 3
export const LARGO_MAXIMO = 500

// El RAG local antepone esta marca a sus respuestas extractivas (src/registro_rag.py).
const PREFIJO_SIMULACION = 'SIMULACION: '

// Devuelve el mensaje de validación, o '' si la pregunta se puede enviar.
export function validarPregunta(pregunta) {
    const largo = pregunta.trim().length
    if (largo === 0) return 'Escribe una pregunta para el asistente.'
    if (largo < LARGO_MINIMO) return `La pregunta necesita al menos ${LARGO_MINIMO} caracteres.`
    if (largo > LARGO_MAXIMO) return `La pregunta puede tener hasta ${LARGO_MAXIMO} caracteres.`
    return ''
}

// Convierte el JSON de la API en un mensaje listo para mostrar.
// Sin fuentes no hay respaldo: es una abstención (o una consulta retenida), no un error.
export function interpretarRespuesta({ respuesta, fuentes, trace_id: traceId }) {
    const simulada = respuesta.startsWith(PREFIJO_SIMULACION)
    return {
        tipo: fuentes.length > 0 ? 'respuesta' : 'sin-respaldo',
        texto: simulada ? respuesta.slice(PREFIJO_SIMULACION.length) : respuesta,
        simulada,
        fuentes,
        traceId,
    }
}