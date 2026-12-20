// Server entry used only at build time by scripts/prerender.js.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export function render() {
  return {
    html: renderToString(
      <StrictMode>
        <App />
      </StrictMode>,
    ),
  }
}
