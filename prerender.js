import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const toAbsolute = (p) => path.resolve(__dirname, p)

const ROUTES = ['/', '/shop', '/checkout']

const DEFAULT_TITLE =
  '<title>Eimaan Maison | Luxury Skincare, Beauty &amp; Fragrance — Katsina, Nigeria</title>'
const DEFAULT_DESC =
  '<meta name="description" content="Eimaan Maison is a luxury skincare and beauty brand offering thoughtfully formulated skincare, personalized consultations, premium fragrances, and curated luxury essentials in Katsina, Nigeria." />'
const DEFAULT_ROBOTS = '<meta name="robots" content="index, follow" />'

function applyRouteMeta(html, route) {
  if (route === '/shop') {
    return html
      .replace(DEFAULT_TITLE, '<title>Shop All Products | Eimaan Maison</title>')
      .replace(
        DEFAULT_DESC,
        '<meta name="description" content="Browse all Eimaan Maison skincare essentials and concentrated alcohol-free perfume oils. Order online for nationwide delivery across Nigeria or free Katsina pickup." />'
      )
  }

  if (route === '/checkout') {
    return html
      .replace(DEFAULT_TITLE, '<title>Checkout | Eimaan Maison</title>')
      .replace(DEFAULT_ROBOTS, '<meta name="robots" content="noindex, nofollow" />')
  }

  return html
}

async function prerender() {
  const templatePath = toAbsolute('dist/index.html')
  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Run client build first.')
    process.exit(1)
  }

  const template = fs.readFileSync(templatePath, 'utf-8')
  const { render } = await import('./dist-ssr/entry-server.js')

  for (const route of ROUTES) {
    const appHtml = render(route)
    let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    html = applyRouteMeta(html, route)

    const outPath =
      route === '/'
        ? toAbsolute('dist/index.html')
        : toAbsolute(`dist${route}/index.html`)

    fs.mkdirSync(path.dirname(outPath), { recursive: true })
    fs.writeFileSync(outPath, html)
    console.log(`✅ Pre-rendered ${route} -> ${path.relative(__dirname, outPath)}`)
  }

  // Clean up dist-ssr
  if (fs.existsSync(toAbsolute('dist-ssr'))) {
    fs.rmSync(toAbsolute('dist-ssr'), { recursive: true, force: true })
  }
}

prerender()
