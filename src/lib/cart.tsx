import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react'
import { PRODUCTS, type Product } from '../data/products'
import { trackEvent } from './analytics'
import { priceToNumber } from './format'

const STORAGE_KEY = 'em-cart-v1'

const PRODUCT_MAP = new Map<string, Product>(PRODUCTS.map(p => [p.item_id, p]))

export interface CartItem {
  id: string
  qty: number
}

export interface CartLine {
  product: Product
  qty: number
  retailPrice: number
  wholesalePrice: number | null
  wholesaleMinQty: number | null
  isWholesale: boolean
  unitPrice: number
  lineTotal: number
}

interface CartState {
  items: CartItem[]
}

type CartAction =
  | { type: 'add'; id: string; qty: number }
  | { type: 'setQty'; id: string; qty: number }
  | { type: 'remove'; id: string }
  | { type: 'clear' }
  | { type: 'hydrate'; items: CartItem[] }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'hydrate':
      return { items: action.items }
    case 'add': {
      if (action.qty <= 0 || !PRODUCT_MAP.has(action.id)) return state
      const existing = state.items.find(item => item.id === action.id)
      if (existing) {
        return {
          items: state.items.map(item =>
            item.id === action.id ? { ...item, qty: item.qty + action.qty } : item
          ),
        }
      }
      return { items: [...state.items, { id: action.id, qty: action.qty }] }
    }
    case 'setQty': {
      if (action.qty <= 0) {
        return { items: state.items.filter(item => item.id !== action.id) }
      }
      return {
        items: state.items.map(item =>
          item.id === action.id ? { ...item, qty: action.qty } : item
        ),
      }
    }
    case 'remove':
      return { items: state.items.filter(item => item.id !== action.id) }
    case 'clear':
      return { items: [] }
  }
}

interface CartContextValue {
  lines: CartLine[]
  count: number
  subtotal: number
  hydrated: boolean
  isOpen: boolean
  activeProduct: Product | null
  openProduct: (product: Product) => void
  closeProduct: () => void
  open: () => void
  close: () => void
  add: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue>({
  lines: [],
  count: 0,
  subtotal: 0,
  hydrated: false,
  isOpen: false,
  activeProduct: null,
  openProduct: () => {},
  closeProduct: () => {},
  open: () => {},
  close: () => {},
  add: () => {},
  setQty: () => {},
  remove: () => {},
  clear: () => {},
})

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })
  const [isOpen, setIsOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          const validItems = parsed.filter(
            (item): item is CartItem =>
              typeof item === 'object' &&
              item !== null &&
              typeof (item as CartItem).id === 'string' &&
              typeof (item as CartItem).qty === 'number' &&
              Number.isInteger((item as CartItem).qty) &&
              (item as CartItem).qty > 0 &&
              PRODUCT_MAP.has((item as CartItem).id)
          )
          if (validItems.length > 0) {
            dispatch({ type: 'hydrate', items: validItems })
          }
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    } catch {
      // Ignore storage write errors
    }
  }, [state.items, hydrated])

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const openProduct = useCallback((product: Product) => setActiveProduct(product), [])
  const closeProduct = useCallback(() => setActiveProduct(null), [])

  const add = useCallback((id: string, qty = 1) => {
    dispatch({ type: 'add', id, qty })
    const product = PRODUCT_MAP.get(id)
    if (product) {
      trackEvent('add_to_cart', {
        currency: 'NGN',
        value: priceToNumber(product.price) * qty,
        items: [{ item_id: product.item_id, item_name: product.name, quantity: qty }],
      })
    }
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    dispatch({ type: 'setQty', id, qty })
  }, [])

  const remove = useCallback((id: string) => {
    dispatch({ type: 'remove', id })
  }, [])

  const clear = useCallback(() => {
    dispatch({ type: 'clear' })
  }, [])

  const lines = useMemo<CartLine[]>(() => {
    const result: CartLine[] = []
    for (const item of state.items) {
      const product = PRODUCT_MAP.get(item.id)
      if (!product) continue
      const retailPrice = priceToNumber(product.price)
      const wsPrice = product.wholesale_price ? priceToNumber(product.wholesale_price) : 0
      const wsMin = product.wholesale_min_qty ?? 0
      const isWholesale = wsPrice > 0 && wsMin > 0 && item.qty >= wsMin
      const unitPrice = isWholesale ? wsPrice : retailPrice
      result.push({
        product,
        qty: item.qty,
        retailPrice,
        wholesalePrice: wsPrice > 0 ? wsPrice : null,
        wholesaleMinQty: wsMin > 0 ? wsMin : null,
        isWholesale,
        unitPrice,
        lineTotal: unitPrice * item.qty,
      })
    }
    return result
  }, [state.items])

  const count = useMemo(() => lines.reduce((sum, line) => sum + line.qty, 0), [lines])
  const subtotal = useMemo(() => lines.reduce((sum, line) => sum + line.lineTotal, 0), [lines])

  const value = useMemo(
    () => ({
      lines,
      count,
      subtotal,
      hydrated,
      isOpen,
      activeProduct,
      openProduct,
      closeProduct,
      open,
      close,
      add,
      setQty,
      remove,
      clear,
    }),
    [
      lines,
      count,
      subtotal,
      hydrated,
      isOpen,
      activeProduct,
      openProduct,
      closeProduct,
      open,
      close,
      add,
      setQty,
      remove,
      clear,
    ]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
