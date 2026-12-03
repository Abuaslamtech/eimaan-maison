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

  // --- Website UI & Wholesale Fields ---
  category: 'skincare' | 'fragrance' | 'gifting'
  name: string                       // Short name for UI card
  size?: string                      // Pack size (e.g. "30ml", "500ml", "1L")
  wholesale_price?: string           // Wholesale unit price (e.g. "1800.00 NGN")
  wholesale_min_qty?: number         // Minimum quantity for wholesale pricing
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
    desc: 'Rich, creamy blend of Shea Butter, Mango Butter, Coconut Oil, and Vitamin E for silky-smooth skin.',
    description:
      'Treat your skin to the luxury of deep nourishment. Our Body Butter is a rich, creamy blend formulated with Shea Butter, Mango Butter, Coconut Oil and Vitamin E to help moisturise, soften and nourish the skin. It leaves your skin feeling silky-smooth, supple and beautifully moisturised, making it a perfect addition to your daily body-care routine.',
    img: '/products/body-butter.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/body-butter.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=skincare',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '2000.00 NGN',
    wholesale_price: '1800.00 NGN',
    wholesale_min_qty: 5,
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
    size: '1L',
    title: 'Eimaan Maison Exfoliating Shower Gel (1L) — 100% Natural Glow Cleanser',
    category: 'skincare',
    tag: '1L · Deep Glow',
    desc: 'Gently cleanses and clears dead skin buildup, leaving skin smooth, soft, and refreshed.',
    description:
      'Enjoy a refreshing cleansing experience with our Exfoliating Shower Gel (1L). Formulated to gently cleanse the skin, clear dead skin buildup, wash away impurities and leave your body feeling fresh, soft and beautifully refreshed after every bath. Cleanse. Refresh. Glow.',
    img: '/products/exfoliating-shower-gel.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/exfoliating-shower-gel.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=skincare',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '6500.00 NGN',
    wholesale_price: '5000.00 NGN',
    wholesale_min_qty: 5,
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
    size: '500ml',
    title: 'Eimaan Maison Shower Gel (500ml) — Refreshing Daily Cleanser',
    category: 'skincare',
    tag: '500ml · Daily Care',
    desc: 'Gently cleanses and washes away impurities, leaving your body fresh, soft, and glowing.',
    description:
      'Enjoy a refreshing cleansing experience with our Shower Gel (500ml). Formulated to gently cleanse the skin, wash away impurities and leave your body feeling fresh, soft and beautifully refreshed after every bath. Cleanse. Refresh. Glow.',
    img: '/products/shower-gel.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/shower-gel.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=skincare',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '3500.00 NGN',
    wholesale_price: '2000.00 NGN',
    wholesale_min_qty: 5,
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
    name: 'Mini Self-Care Package',
    title: 'Eimaan Maison Mini Self-Care Package — Curated Skincare Set',
    category: 'skincare',
    tag: 'Gift & Starter Set',
    desc: 'A paired mini set with artisanal soap, lip gloss, and body cream for daily care or gifting.',
    description:
      'Curated mini self-care package pairing artisanal soap, nourishing lip gloss, and restorative body cream. A complete starter routine or thoughtful gift for any occasion.',
    img: '/products/skincare-sets.jpeg',
    image_url: 'https://eimaanmaison.atlabx.com/products/skincare-sets.jpeg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=skincare',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '2500.00 NGN',
    wholesale_price: '2000.00 NGN',
    wholesale_min_qty: 5,
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Skin Care > Skin Care Sets',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
  {
    item_id: 'EM-SKIN-005',
    name: 'Face Revival Cream',
    size: '50g',
    title: 'Eimaan Maison Face Revival Cream (50g) — Nourishing Face Cream',
    category: 'skincare',
    tag: '50g · Face Care',
    desc: 'Nourishing face cream that refreshes dull skin, evens tone, and leaves a radiant glow.',
    description:
      'A nourishing 50g face cream designed to refresh dull-looking skin, improve the appearance of uneven skin tone and leave your complexion feeling soft, smooth and radiant. Healthy-looking skin. Beautifully revived glow.',
    img: '/products/face-revival-cream.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/face-revival-cream.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=skincare',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '3000.00 NGN',
    wholesale_price: '2500.00 NGN',
    wholesale_min_qty: 5,
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Skin Care > Facial Moisturizers',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
  {
    item_id: 'EM-SKIN-006',
    name: 'Glow Elixir',
    size: '100ml',
    title: 'Eimaan Maison Glow Elixir (100ml) — Nourishing Glow Oil',
    category: 'skincare',
    tag: '100ml · Glow Oil',
    desc: 'Luxurious blend of nourishing oils that moisturises, evens skin tone, and boosts natural radiance.',
    description:
      "A luxurious 100ml blend of nourishing oils formulated to moisturise the skin, improve the appearance of uneven skin tone and enhance your skin's natural-looking radiance. Leaves your skin feeling soft, smooth and beautifully glowing. Nourish. Illuminate. Glow.",
    img: '/products/glow-elixir.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/glow-elixir.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=skincare',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '3500.00 NGN',
    wholesale_price: '3000.00 NGN',
    wholesale_min_qty: 5,
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Skin Care > Body Oils',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },

  // ==================== FRAGRANCE COLLECTION ====================
  {
    item_id: 'EM-FRAG-001',
    name: 'Black Khumrah (Code 03)',
    size: '30ml',
    title: 'Eimaan Maison Black Khumrah (Code 03) — 30ml Concentrated Perfume Oil',
    category: 'fragrance',
    type: '30ml · Perfume Oil',
    desc: 'Long-lasting elegance and unforgettable presence with warm amber and spice notes.',
    description:
      'Long-lasting elegance. Unforgettable presence. Our 30ml concentrated, alcohol-free Black Khumrah (Code 03) perfume oil blends warm spices, amber, and resinous undertones for all-day wear.',
    img: '/products/code-03.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/code-03.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=fragrance',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '2500.00 NGN',
    wholesale_price: '2000.00 NGN',
    wholesale_min_qty: 5,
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
    size: '30ml',
    title: 'Eimaan Maison Floral Luxe — 30ml White Floral & Musk Perfume Oil',
    category: 'fragrance',
    type: '30ml · Perfume Oil',
    desc: 'Clean white florals layered over soft musk for a fresh, light scent.',
    description:
      'A luminous 30ml bouquet of delicate white florals intertwined with velvety soft musk. An elegant, airy, and effortlessly feminine artisanal perfume oil.',
    img: '/products/floral-luxe.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/floral-luxe.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=fragrance',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '1500.00 NGN',
    wholesale_price: '1200.00 NGN',
    wholesale_min_qty: 5,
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
    size: '30ml',
    title: 'Eimaan Maison Choco Layali — 30ml Gourmand Cocoa & Oriental Perfume Oil',
    category: 'fragrance',
    type: '30ml · Perfume Oil',
    desc: 'Rich cocoa notes blended with a warm oriental base for evening and cool weather.',
    description:
      'Velvety dark cocoa notes layered upon a warm, sensual oriental base in a 30ml bottle. An indulgent, intimate, and deeply alluring unisex artisanal perfume oil.',
    img: '/products/choco-layali.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/choco-layali.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=fragrance',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '1500.00 NGN',
    wholesale_price: '1200.00 NGN',
    wholesale_min_qty: 5,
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
    size: '30ml',
    title: 'Eimaan Maison Musk Royale — 30ml Powdery Woody Musk Perfume Oil',
    category: 'fragrance',
    type: '30ml · Perfume Oil',
    desc: 'Powdery white musk with warm woody notes for a clean, unisex everyday scent.',
    description:
      'A clean, powdery white musk enriched with warm woody depth in a 30ml bottle. A timeless, unisex signature fragrance that radiates understated luxury and sophistication.',
    img: '/products/musk-royale.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/musk-royale.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=fragrance',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '1500.00 NGN',
    wholesale_price: '1200.00 NGN',
    wholesale_min_qty: 5,
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Perfumes & Fragrances',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
  {
    item_id: 'EM-FRAG-005',
    name: 'Khumrah',
    size: '30ml',
    title: 'Eimaan Maison Khumrah — 30ml Concentrated Perfume Oil',
    category: 'fragrance',
    type: '30ml · Perfume Oil',
    desc: 'Rich, warm, and alluring scent crafted to leave a lasting impression.',
    description:
      'Indulge in the luxury of Eimaan Maison Khumrah, a captivating 30ml fragrance crafted to leave a lasting impression. Its rich, warm and alluring scent adds an irresistible touch of elegance to your presence.',
    img: '/products/khumrah.jpg',
    image_url: 'https://eimaanmaison.atlabx.com/products/khumrah.jpg',
    url: 'https://eimaanmaison.atlabx.com/shop?category=fragrance',
    brand: STORE_CONFIG.brand,
    seller_name: STORE_CONFIG.sellerName,
    seller_url: STORE_CONFIG.sellerUrl,
    availability: 'in_stock',
    price: '2500.00 NGN',
    wholesale_price: '2000.00 NGN',
    wholesale_min_qty: 5,
    condition: 'new',
    product_category: 'Health & Beauty > Personal Care > Cosmetics > Perfumes & Fragrances',
    target_countries: STORE_CONFIG.targetCountries,
    store_country: STORE_CONFIG.storeCountry,
    is_eligible_search: true,
    accepts_returns: false,
    return_policy: STORE_CONFIG.returnPolicyUrl,
  },
]
