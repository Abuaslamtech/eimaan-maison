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
const DEFAULT_CANONICAL = '<link rel="canonical" href="https://eimaanmaison.atlabx.com/" />'
const DEFAULT_OG_TITLE =
  '<meta property="og:title" content="Eimaan Maison | Luxury Skincare, Beauty &amp; Fragrance" />'
const DEFAULT_OG_DESC =
  '<meta property="og:description" content="Premium skincare formulated with care, personalized consultations, and curated fragrances. Eimaan Maison — where luxury meets your skin." />'
const DEFAULT_OG_URL = '<meta property="og:url" content="https://eimaanmaison.atlabx.com/" />'

function buildShopJsonLd() {
  const feedPath = toAbsolute('public/products-feed.jsonl')
  if (!fs.existsSync(feedPath)) return ''

  const products = fs
    .readFileSync(feedPath, 'utf-8')
    .split('\n')
    .filter(Boolean)
    .map(line => JSON.parse(line))

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Eimaan Maison Products',
    itemListElement: products.map((p, idx) => {
      const numericPrice = Number.parseFloat(p.price)
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          name: p.title,
          description: p.description,
          image: p.image_url,
          sku: p.item_id,
          brand: { '@type': 'Brand', name: p.brand },
          offers: {
            '@type': 'Offer',
            url: 'https://eimaanmaison.atlabx.com/shop',
            priceCurrency: 'NGN',
            price: Number.isFinite(numericPrice) ? numericPrice : 0,
            availability:
              p.availability === 'in_stock'
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
          },
        },
      }
    }),
  }

  return `<script type="application/ld+json">${JSON.stringify(itemList)}</script>\n  </head>`
}

function applyRouteMeta(html, route) {
  if (route === '/shop') {
    const shopDesc =
      'Browse all Eimaan Maison skincare essentials and concentrated alcohol-free perfume oils. Order online for nationwide delivery across Nigeria or free Katsina pickup.'
    let out = html
      .replace(DEFAULT_TITLE, '<title>Shop All Products | Eimaan Maison</title>')
      .replace(DEFAULT_DESC, `<meta name="description" content="${shopDesc}" />`)
      .replace(DEFAULT_CANONICAL, '<link rel="canonical" href="https://eimaanmaison.atlabx.com/shop" />')
      .replace(DEFAULT_OG_TITLE, '<meta property="og:title" content="Shop All Products | Eimaan Maison" />')
      .replace(DEFAULT_OG_DESC, `<meta property="og:description" content="${shopDesc}" />`)
      .replace(DEFAULT_OG_URL, '<meta property="og:url" content="https://eimaanmaison.atlabx.com/shop" />')
    const jsonLd = buildShopJsonLd()
    if (jsonLd) {
      out = out.replace('</head>', jsonLd)
    }
    return out
  }

  if (route === '/checkout') {
    return html
      .replace(DEFAULT_TITLE, '<title>Checkout | Eimaan Maison</title>')
      .replace(DEFAULT_ROBOTS, '<meta name="robots" content="noindex, nofollow" />')
      .replace(DEFAULT_CANONICAL, '<link rel="canonical" href="https://eimaanmaison.atlabx.com/checkout" />')
      .replace(DEFAULT_OG_URL, '<meta property="og:url" content="https://eimaanmaison.atlabx.com/checkout" />')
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
