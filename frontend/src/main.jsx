import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './estilos/tokens.css'
import './estilos/global.css'
import App from './App.jsx'

// Punto de entrada: carga los estilos globales y monta <App /> en el <div id="root">.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)