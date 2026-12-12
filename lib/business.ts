export const BUSINESS_INFO = {
  name: 'Sehgal Tour & Travels',
  hindiName: 'सहगल टूर एंड ट्रैवल्स',
  category: 'Travel Agency',
  address: 'C4C/319, Pocket-14, Janakpuri, New Delhi, Delhi 110058',
  shortAddress: 'Janakpuri, New Delhi 110058',
  phoneDisplay: '+91 98913 72222',
  phoneHref: '+919891372222',
  whatsappNumber: '919891372222',
  googlePlusCode: 'J39R+8Q New Delhi',
  closingTime: '11:00 PM',
  googleReviewsCount: 31,
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=C4C%2F319%2C+Pocket-14%2C+Janakpuri%2C+New+Delhi%2C+Delhi+110058',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=C4C%2F319%2C+Pocket-14%2C+Janakpuri%2C+New+Delhi%2C+Delhi+110058',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=C4C%2F319%2C+Pocket-14%2C+Janakpuri%2C+New+Delhi%2C+Delhi+110058&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    'Hello Sehgal Tour & Travels, I would like to inquire about booking a journey.';
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}
