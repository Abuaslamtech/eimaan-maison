export const WHATSAPP_NUMBER = '2348138933237'
export const WHATSAPP_DISPLAY = '+234 813 893 3237'
export const PHONE_NUMBER = '+2348064474739'
export const PHONE_DISPLAY = '+234 806 447 4739'
export const EMAIL_ADDRESS = 'hello@eimaanmaison.com.ng'

export const MAPS_URL = 'https://maps.google.com/?q=Sabuwar+Kasuwa+Katsina+Nigeria'
export const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Sabuwar+Kasuwa,Katsina,Nigeria&output=embed&z=14'

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/eimaan_maison',
  facebook: 'https://facebook.com/eimaanmaison',
} as const

/**
 * Builds a WhatsApp click-to-chat URL with an optional prefilled message.
 */
export function waLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
