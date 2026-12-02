import { PICKUP_ADDRESS, type DeliveryMethod } from '../data/delivery'
import { formatNaira } from './format'

export interface OrderLine {
  item_id: string
  name: string
  qty: number
  unitPrice: number
  lineTotal: number
}

export interface OrderCustomer {
  name: string
  phone: string
  email?: string
}

export interface OrderDelivery {
  method: DeliveryMethod
  state?: string
  city?: string
  address?: string
  landmark?: string
  note?: string
}

export interface Order {
  ref: string
  createdAt: string
  lines: OrderLine[]
  subtotal: number
  fee: number
  total: number
  customer: OrderCustomer
  delivery: OrderDelivery
}

const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

/**
 * Generates an order reference like "EM-24A7K".
 */
export function generateOrderRef(): string {
  const bytes = new Uint8Array(5)
  crypto.getRandomValues(bytes)
  let code = ''
  for (let i = 0; i < bytes.length; i++) {
    code += REF_ALPHABET[bytes[i] % REF_ALPHABET.length]
  }
  return `EM-${code}`
}

/**
 * Builds a prefilled WhatsApp message for an order and bank-transfer receipt.
 */
export function buildOrderMessage(order: Order): string {
  const itemLines = order.lines.map(
    line => `${line.qty} × ${line.name} — ${formatNaira(line.lineTotal)}`
  )

  const feeText = order.delivery.method === 'pickup' ? 'Free (Pickup)' : formatNaira(order.fee)
  const totalsLine = `Subtotal: ${formatNaira(order.subtotal)} | Delivery: ${feeText} | Total: ${formatNaira(order.total)}`

  const customerParts = [`Name: ${order.customer.name}`, `Phone: ${order.customer.phone}`]
  if (order.customer.email) {
    customerParts.push(`Email: ${order.customer.email}`)
  }

  let deliveryLine = `Pickup: Katsina store (${PICKUP_ADDRESS})`
  if (order.delivery.method === 'delivery') {
    const locationParts = [order.delivery.state, order.delivery.city, order.delivery.address].filter(Boolean)
    const landmark = order.delivery.landmark ? ` (near ${order.delivery.landmark})` : ''
    deliveryLine = `Delivery: ${locationParts.join(', ')}${landmark}`
  }

  const lines = [
    `New order ${order.ref}`,
    ...itemLines,
    totalsLine,
    customerParts.join(' | '),
    deliveryLine,
  ]

  if (order.delivery.note) {
    lines.push(`Note: ${order.delivery.note}`)
  }

  lines.push("I've made the transfer — receipt attached.")

  return lines.join('\n')
}
