import { renderToString } from 'react-dom/server'
import App from './App'
import { normalizePath } from './lib/router'

export function render(url = '/') {
  return renderToString(<App path={normalizePath(url)} />)
}
