// Edit business details here. Everything on the site reads from this file.
export const business = {
  name: 'Balaji Steels & Cements',
  tagline: 'Your Trusted Construction Materials Partner in Nellore.',
  phoneDisplay: '096038 89999',
  phoneTel: '+919603889999',
  phone2Display: '95539 20722',
  phone2Tel: '+919553920722',
  email: 'balajisteelsandcements@gmail.com',
  whatsappDisplay: '+91 96038 89999',
  whatsappNumber: '919603889999',
  addressLines: ['Mini Bypass Road', 'Venkatramapuram, Ramamurthy Nagar', 'Nellore, Andhra Pradesh – 524001, India'],
  addressShort: 'Mini Bypass Road, Nellore',
  mapQuery: 'Balaji Steels & Cements, Mini Bypass Road, Venkatramapuram, Ramamurthy Nagar, Nellore, Andhra Pradesh 524001',
  hours: {
    timezone: 'Asia/Kolkata',
    weekday: { open: 9, close: 21 },            // Monday – Saturday (24-hour clock)
    sunday: { open: null as number | null, close: null as number | null }, // Sunday is a half day. Set e.g. { open: 9, close: 14 } when known.
    label: 'Monday – Saturday: 9:00 AM – 9:00 PM',
    sundayLabel: 'Sunday: Half day (please call to confirm timings)',
    shortLabel: 'Mon – Sat: 9 AM – 9 PM · Sunday: half day',
  },
  // Add real links when the owner has them. Empty = icon is hidden.
  // Optional: paste the shop's exact Google Maps share link here (Maps > Share > Copy link) for a verified pin.
  mapsPlaceUrl: '',
  social: { instagram: '', facebook: '' },
}
export const waLink = (message: string) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`
export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.mapQuery)}`
export const mapsOpen = business.mapsPlaceUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapQuery)}`
