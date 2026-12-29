import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
// Publicada, la página ya viene escrita (ver scripts/prerender.mjs) y React solo la pone en marcha.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
