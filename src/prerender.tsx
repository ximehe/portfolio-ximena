import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

/** La página ya escrita en HTML, para que se vea y la lean los buscadores antes de que cargue el código. */
export const html = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
