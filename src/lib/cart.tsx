import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { PRODUCTS, type Product } from '../data/products'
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
  isOpen: boolean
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
  isOpen: false,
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
  const hasHydratedRef = useRef(false)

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
      hasHydratedRef.current = true
    }
  }, [])

  useEffect(() => {
    if (!hasHydratedRef.current) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    } catch {
      // Ignore storage write errors
    }
  }, [state.items])

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  const add = useCallback((id: string, qty = 1) => {
    dispatch({ type: 'add', id, qty })
    setIsOpen(true)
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
      const unitPrice = priceToNumber(product.price)
      result.push({
        product,
        qty: item.qty,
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
      isOpen,
      open,
      close,
      add,
      setQty,
      remove,
      clear,
    }),
    [lines, count, subtotal, isOpen, open, close, add, setQty, remove, clear]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
