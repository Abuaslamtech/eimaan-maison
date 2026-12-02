/**
 * Eimaan Maison - Central Product Catalog
 * Single Source of Truth for both the Website UI and the OpenAI/ChatGPT Product Feed.
 *
 * When you add, edit, or remove products here, running `npm run build` or `npm run generate-feed`
 * will automatically update the website UI AND regenerate the ChatGPT Product Feed files
 * (public/products-feed.jsonl, public/products-feed.jsonl.gz, public/products-feed.csv).
 */

export interface Product {
  // --- OpenAI Required Fields ---
  item_id: string                    // Stable unique identifier (e.g. EM-SKIN-001)
  title: string                      // Product name (max 150 chars)
  description: string                // Factual plain text description (max 5000 chars)
  url: string                        // Detail/landing page URL with anchor or query
  brand: string                      // 'Eimaan Maison'
  seller_name: string                // 'Eimaan Maison Enterprises'
  image_url: string                  // Direct absolute image URL (public HTTPS)
  availability: 'in_stock' | 'out_of_stock' | 'pre_order' | 'backorder' | 'unknown'
  price: string                      // Format: "amount CURRENCY", e.g. "12000.00 NGN" or "25.00 USD"
  target_countries: string[]         // ISO 3166-1 alpha-2 codes e.g. ["US"] or ["NG", "US"]
  store_country: string              // Store country code e.g. "US" or "NG"

  // --- OpenAI Optional & Recommended Fields ---
  condition?: 'new' | 'refurbished' | 'used'
  product_category?: string          // Taxonomy path separated by '>'
  is_eligible_search?: boolean       // Defaults to true
  seller_url?: string                // Store homepage URL
  accepts_returns?: boolean          // Return policy boolean
  return_deadline_in_days?: number   // Days window if accepts_returns is true
  return_policy?: string             // Public policy URL

  // --- Website UI Display Fields ---
  category: 'skincare' | 'fragrance' | 'gifting'
  name: string                       // Short name for UI card
  desc?: string                      // Short description for UI card
  tag?: string                       // Tag badge for Skincare cards (e.g. "Deep Moisture")
  type?: string                      // Type badge for Fragrance cards (e.g. "Perfume Oil")
  img: string                        // Relative path for local UI rendering (e.g. "/products/body-butter.jpg")
}

export const STORE_CONFIG = {
  brand: 'Eimaan Maison',
  sellerName: 'Eimaan Maison Enterprises',
  baseUrl: 'https://eimaanmaison.atlabx.com',
  currency: 'NGN',
  storeCountry: 'NG',
  targetCountries: ['NG', 'NE', 'GH'],
  sellerUrl: 'https://eimaanmaison.atlabx.com',
  returnPolicyUrl: 'https://eimaanmaison.atlabx.com/#faq',
  acceptsReturns: false,
}

export const PRODUCTS: Product[] = [
  // ==================== SKINCARE COLLECTION ====================
  {
    item_id: 'EM-SKIN-001',
    name: 'Body Butter',
    title: 'Eimaan Maison Body Butter — Deep Moisture Nourishing Cream',
    category: 'skincare',
    tag: 'Deep Moisture',
    desc: 'Rich body butter that locks in moisture and keeps dry skin soft all day.',
    description: 'Thick, rich and deeply nourishing body butter crafted with natural botanical butters. Leaves skin intensely soft, hydrated, and glowing all day long.',
    img: '/products/body-butter.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/body-butter.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=skincare',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '1800.00 NGN',
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Skin Care > Body Moisturizers',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
  {
    item_id: 'EM-SKIN-002',
    name: 'Exfoliating Shower Gel',
    title: 'Eimaan Maison Exfoliating Shower Gel — 100% Natural Glow Cleanser',
    category: 'skincare',
    tag: '100% Natural',
    desc: 'Gently clears dead skin buildup while cleansing, leaving skin smooth and even.',
    description: 'Cleanses deep, nourishes soft, and enhances a natural radiant glow. Formulated with 100% natural micro-exfoliants for a smooth, bright, even-toned complexion.',
    img: '/products/exfoliating-shower-gel.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/exfoliating-shower-gel.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=skincare',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '2000.00 NGN',
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Skin Care > Body Wash',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
  {
    item_id: 'EM-SKIN-003',
    name: 'Shower Gel',
    title: 'Eimaan Maison Daily Hydrating Shower Gel — Paraben-Free Formula',
    category: 'skincare',
    tag: 'All Skin Types',
    desc: 'Paraben-free daily wash that cleanses without drying or tight skin after showering.',
    description: 'Gentle daily cleanser that hydrates, brightens, and leaves skin refreshed without stripping natural moisture. Paraben-free formula suitable for all skin types.',
    img: '/products/shower-gel.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/shower-gel.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=skincare',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '5000.00 NGN',
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Skin Care > Body Wash',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
  {
    item_id: 'EM-SKIN-004',
    name: 'Skincare Gift Sets',
    title: 'Eimaan Maison Complete Routine Skincare Gift Set',
    category: 'skincare',
    tag: 'Complete Routine',
    desc: 'A paired set with soap, lip gloss, and body cream for daily care or gifting.',
    description: 'Curated luxury skincare set pairing artisanal soap, nourishing lip gloss, and restorative cream. A complete self-care gift or foundational daily skincare routine.',
    img: '/products/skincare-sets.jpeg',
    image_url: 'https://eimaanmaison.atlabx.com/products/skincare-sets.jpeg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=skincare',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '8500.00 NGN',
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Skin Care > Skin Care Sets',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },

  // ==================== FRAGRANCE COLLECTION ====================
  {
    item_id: 'EM-FRAG-001',
    name: 'Code 03',
    title: 'Eimaan Maison Code 03 — Concentrated Amber Perfume Oil',
    category: 'fragrance',
    type: 'Perfume Oil',
    desc: 'Warm amber and spice oil with strong projection for day or evening wear.',
    description: 'A rich amber accord featuring warm spices, resinous notes, and seductive undertones. Highly concentrated, alcohol-free perfume oil with extraordinary longevity.',
    img: '/products/code-03.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/code-03.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=fragrance',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '2000.00 NGN',
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Perfumes & Fragrances',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
  {
    item_id: 'EM-FRAG-002',
    name: 'Floral Luxe',
    title: 'Eimaan Maison Floral Luxe — White Floral & Musk Perfume Oil',
    category: 'fragrance',
    type: 'Perfume Oil',
    desc: 'Clean white florals layered over soft musk for a fresh, light scent.',
    description: 'A luminous bouquet of delicate white florals intertwined with velvety soft musk. An elegant, airy, and effortlessly feminine artisanal perfume oil.',
    img: '/products/floral-luxe.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/floral-luxe.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=fragrance',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '1500.00 NGN',
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Perfumes & Fragrances',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
  {
    item_id: 'EM-FRAG-003',
    name: 'Choco Layali',
    title: 'Eimaan Maison Choco Layali — Gourmand Cocoa & Oriental Perfume Oil',
    category: 'fragrance',
    type: 'Perfume Oil',
    desc: 'Rich cocoa notes blended with a warm oriental base for evening and cool weather.',
    description: 'Velvety dark cocoa notes layered upon a warm, sensual oriental base. An indulgent, intimate, and deeply alluring unisex artisanal perfume oil.',
    img: '/products/choco-layali.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/choco-layali.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=fragrance',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '1500.00 NGN',
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Perfumes & Fragrances',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
  {
    item_id: 'EM-FRAG-004',
    name: 'Musk Royale',
    title: 'Eimaan Maison Musk Royale — Powdery Woody Musk Perfume Oil',
    category: 'fragrance',
    type: 'Perfume Oil',
    desc: 'Powdery white musk with warm woody notes for a clean, unisex everyday scent.',
    description: 'A clean, powdery white musk enriched with warm woody depth. A timeless, unisex signature fragrance that radiates understated luxury and sophistication.',
    img: '/products/musk-royale.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/musk-royale.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=fragrance',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '1500.00 NGN',
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Perfumes & Fragrances',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
]
