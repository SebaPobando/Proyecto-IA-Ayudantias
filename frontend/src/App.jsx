import Asistente from './componentes/Asistente.jsx'
import BuscadorCodigo from './componentes/BuscadorCodigo.jsx'
import Catalogo from './componentes/Catalogo.jsx'
import Encabezado from './componentes/Encabezado.jsx'
import './App.css'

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

        <section id="asistente" className="seccion contenedor" aria-labelledby="titulo-asistente">
          <h2 id="titulo-asistente" className="seccion__titulo">
            Asistente
          </h2>
          <Asistente />
        </section>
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