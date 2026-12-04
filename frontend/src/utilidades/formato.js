// Funciones puras de presentación: reciben datos de la API y devuelven texto listo para mostrar.

// Desde cuántas unidades (inclusive) se avisa que quedan pocas.
export const UMBRAL_STOCK_BAJO = 3

// Se crea una sola vez y se reutiliza: construir un Intl.NumberFormat es costoso.
const PESOS_CHILENOS = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
})

// 10000 → "$10.000"
export function formatearPrecio(precio) {
    return PESOS_CHILENOS.format(precio)
}

// Clasifica el stock en tres niveles; la clave se usa también como clase CSS.
export function nivelStock(stock) {
    if (stock <= 0) {
        return { clave: 'agotado', texto: 'Agotado' }
    }
    if (stock <= UMBRAL_STOCK_BAJO) {
        const texto = stock === 1 ? 'Última unidad' : `Últimas ${stock} unidades`
        return { clave: 'bajo', texto }
    }
    return { clave: 'disponible', texto: `${stock} disponibles` }
}