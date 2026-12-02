const ngnFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
})

/**
 * Parses a catalog price string such as "1800.00 NGN" into a finite number (0 if invalid).
 */
export function priceToNumber(priceStr: string): number {
  const numeric = Number.parseFloat(priceStr)
  return Number.isFinite(numeric) ? numeric : 0
}

/**
 * Formats a numeric naira amount into "₦1,800".
 */
export function formatNaira(amount: number): string {
  return ngnFormatter.format(amount)
}

/**
 * Formats a catalog price string such as "1800.00 NGN" into "₦1,800".
 */
export function formatPrice(priceStr: string): string {
  const numeric = Number.parseFloat(priceStr)
  if (!Number.isFinite(numeric)) return priceStr
  return formatNaira(numeric)
}
