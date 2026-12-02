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
  katsina: { label: 'Katsina State', fee: 1500 },
  northWest: { label: 'North-West Nigeria', fee: 3500 },
  restOfNigeria: { label: 'Rest of Nigeria', fee: 5000 },
} as const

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
