// type decides the colour group. `image` is a pack photo (or a genuine logo file) in /public/images.
export type Brand = { name: string; type: 'cement' | 'steel'; image?: string }
export const brands: Brand[] = [
  { name: 'UltraTech', type: 'cement', image: '/images/p-ultratech.jpg' },
  { name: 'Bharathi', type: 'cement', image: '/images/p-bharathi.jpg' },
  { name: 'Parasakthi', type: 'cement', image: '/images/p-parasakthi.jpg' },
  { name: 'Maha', type: 'cement', image: '/images/p-maha.jpg' },
  { name: 'Sagar', type: 'cement', image: '/images/p-sagar.jpg' },
  { name: 'SAIL TMT', type: 'steel', image: '/images/p-sail.jpg' },
  { name: 'PFI Tirumala', type: 'steel', image: '/images/p-pfi.jpg' },
  { name: 'Noble Bison', type: 'steel', image: '/images/p-noble.jpg' },
  { name: 'Vizag Steel', type: 'steel', image: '/images/p-vizag.jpg' },
]
