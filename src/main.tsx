import './index.css'
import App from './App'
import { StrictMode } from 'react'
import { hydrateRoot, createRoot } from 'react-dom/client'
import { normalizePath } from './lib/router'

const rootElement = document.getElementById('root')!
const initialPath = normalizePath(window.location.pathname)

if (rootElement.hasChildNodes()) {
  hydrateRoot(
    rootElement,
    <StrictMode>
      <App path={initialPath} />
    </StrictMode>
  )
} else {
  createRoot(rootElement).render(
    <StrictMode>
      <App path={initialPath} />
    </StrictMode>
  )
}
