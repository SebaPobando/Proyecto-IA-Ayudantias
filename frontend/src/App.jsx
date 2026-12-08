import BuscadorCodigo from './componentes/BuscadorCodigo.jsx'
import Catalogo from './componentes/Catalogo.jsx'
import Encabezado from './componentes/Encabezado.jsx'
import './App.css'

// Secciones que se completan en los próximos pasos del roadmap.
const SECCIONES_PENDIENTES = [
  { id: 'asistente', titulo: 'Asistente', paso: 'P7', detalle: 'Preguntas al RAG con POST /consultas, con fuentes y trace_id.' },
]

const BENEFICIOS = ['Catálogo en vivo desde la API', 'Asistente que cita sus fuentes', 'Retiro en tienda']

// Se calcula una vez al cargar el módulo, no en cada renderizado.
const ANIO_ACTUAL = new Date().getFullYear()

function App() {
  return (
    <>
      <Encabezado />

      <main id="inicio">
        <section className="portada contenedor" aria-labelledby="titulo-portada">
          <p className="portada__etiqueta mono">// tienda de electrónica</p>
          <h1 id="titulo-portada" className="portada__titulo">
            Tecnología al día, <span className="portada__resalte">respuestas con fuente.</span>
          </h1>
          <p className="portada__bajada">
            Revisa el catálogo, busca un producto por su código o pregúntale al asistente: cada respuesta
            indica de dónde sale la información.
          </p>
          <ul className="portada__beneficios">
            {BENEFICIOS.map((beneficio) => (
              <li key={beneficio}>{beneficio}</li>
            ))}
          </ul>
          <a className="boton" href="#catalogo">
            Ver catálogo
          </a>
        </section>

        <section id="catalogo" className="seccion contenedor" aria-labelledby="titulo-catalogo">
          <h2 id="titulo-catalogo" className="seccion__titulo">
            Catálogo
          </h2>
          <Catalogo />
        </section>

        <section id="buscar" className="seccion contenedor" aria-labelledby="titulo-buscar">
          <h2 id="titulo-buscar" className="seccion__titulo">
            Buscar por código
          </h2>
          <BuscadorCodigo />
        </section>

        {SECCIONES_PENDIENTES.map((seccion) => (
          <section key={seccion.id} id={seccion.id} className="seccion contenedor" aria-labelledby={`titulo-${seccion.id}`}>
            <h2 id={`titulo-${seccion.id}`} className="seccion__titulo">
              {seccion.titulo}
            </h2>
            <div className="pendiente">
              <span className="pendiente__paso mono">{seccion.paso}</span>
              <p>{seccion.detalle}</p>
            </div>
          </section>
        ))}
      </main>

      <footer className="pie">
        <div className="contenedor pie__fila">
          <span>© {ANIO_ACTUAL} Jengismart</span>
          <span>Proyecto de la Especialización en IA · Datos de práctica</span>
        </div>
      </footer>
    </>
  )
}

export default App