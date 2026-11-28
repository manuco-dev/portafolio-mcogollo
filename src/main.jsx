import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const contenedor = document.getElementById('root')

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// En produccion el HTML llega prerenderizado: se hidrata para reutilizar el DOM.
// En desarrollo esta vacio, asi que se monta desde cero.
if (contenedor.hasChildNodes()) {
  hydrateRoot(contenedor, app)
} else {
  createRoot(contenedor).render(app)
}
