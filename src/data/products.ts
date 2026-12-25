export type Product = {
  id: string; name: string; category: 'cement' | 'steel'; description: string
  image?: string      // photo in /public/images
  available: boolean  // owner: set false to hide a product from the catalogue
}
// Availability is NOT claimed on the site. The shop confirms stock and price on enquiry.
export const products: Product[] = [
  { id: 'ultratech', name: 'UltraTech Cement', category: 'cement', description: 'Portland Pozzolana Cement (fly ash based) in 50 kg bags.', image: '/images/p-ultratech.jpg', available: true },
  { id: 'bharathi', name: 'Bharathi Cement', category: 'cement', description: 'Portland Pozzolana Cement (fly ash based) in 50 kg bags.', image: '/images/p-bharathi.jpg', available: true },
  { id: 'parasakthi', name: 'Parasakthi Cement', category: 'cement', description: 'Portland Pozzolana Cement (fly ash based) in 50 kg bags.', image: '/images/p-parasakthi.jpg', available: true },
  { id: 'maha', name: 'Maha Cement', category: 'cement', description: 'Portland Pozzolana Cement (fly ash based) in 50 kg bags.', image: '/images/p-maha.jpg', available: true },
  { id: 'sagar', name: 'Sagar Cement', category: 'cement', description: 'Sagar Insta Power Portland Pozzolana Cement (PPC) in 50 kg bags.', image: '/images/p-sagar.jpg', available: true },
  { id: 'sail-tmt', name: 'SAIL TMT Steel', category: 'steel', description: 'TMT reinforcement bars. Ask us for available sizes.', image: '/images/p-sail.jpg', available: true },
  { id: 'pfi-tirumala', name: 'PFI Tirumala TMT Steel', category: 'steel', description: 'TMT reinforcement bars. Ask us for available sizes.', image: '/images/p-pfi.jpg', available: true },
  { id: 'noble-bison', name: 'Noble Bison TMT Bars', category: 'steel', description: 'TMT reinforcement bars. Ask us for available sizes.', image: '/images/p-noble.jpg', available: true },
  { id: 'vizag', name: 'Vizag Steel', category: 'steel', description: 'Steel reinforcement bars. Ask us for available sizes.', image: '/images/p-vizag.jpg', available: true },
]
