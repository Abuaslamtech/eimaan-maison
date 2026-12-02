export const PICKUP_ADDRESS = 'No. 12, Sabuwar Kasuwa, Katsina'

export const NIGERIAN_STATES = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'FCT (Abuja)',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
] as const

export type DeliveryMethod = 'pickup' | 'delivery'

const NORTH_WEST_STATES = new Set([
  'Kano',
  'Kaduna',
  'Jigawa',
  'Zamfara',
  'Sokoto',
  'Kebbi',
])

export const DELIVERY_ZONES = {
  pickup: { label: 'In-store pickup (Katsina)', fee: 0 },
  katsina: { label: 'Katsina State', fee: 1000, eta: 'Same / next day' },
  northWest: { label: 'North-West Nigeria', fee: 2500, eta: '1–3 days' },
  restOfNigeria: { label: 'Rest of Nigeria', fee: 4000, eta: '2–4 days' },
} as const

export const DELIVERY_DISCLAIMER =
  'Delivery fees are estimates and subject to change based on package weight or exact location.'

export const DELIVERY_STATE_GROUPS = [
  {
    label: DELIVERY_ZONES.katsina.label,
    fee: DELIVERY_ZONES.katsina.fee,
    eta: DELIVERY_ZONES.katsina.eta,
    states: ['Katsina'] as const,
  },
  {
    label: DELIVERY_ZONES.northWest.label,
    fee: DELIVERY_ZONES.northWest.fee,
    eta: DELIVERY_ZONES.northWest.eta,
    states: NIGERIAN_STATES.filter(s => NORTH_WEST_STATES.has(s)),
  },
  {
    label: DELIVERY_ZONES.restOfNigeria.label,
    fee: DELIVERY_ZONES.restOfNigeria.fee,
    eta: DELIVERY_ZONES.restOfNigeria.eta,
    states: NIGERIAN_STATES.filter(s => s !== 'Katsina' && !NORTH_WEST_STATES.has(s)),
  },
] as const

/**
 * Returns the delivery fee in NGN for the chosen method and state.
 */
export function deliveryFee(method: DeliveryMethod, state: string): number {
  if (method === 'pickup') return DELIVERY_ZONES.pickup.fee
  if (!state) return 0
  if (state === 'Katsina') return DELIVERY_ZONES.katsina.fee
  if (NORTH_WEST_STATES.has(state)) return DELIVERY_ZONES.northWest.fee
  return DELIVERY_ZONES.restOfNigeria.fee
}
