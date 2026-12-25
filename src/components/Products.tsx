import { MessageCircle } from 'lucide-react'
import { products, Product } from '../data/products'
import { waLink } from '../config/business'
import Img from './Img'
const enquiry = (n: string) => waLink(`Hello Balaji Steels & Cements,\n\nI am interested in purchasing ${n}.\n\nPlease share the current price and availability.\n\nThank you.`)
function Card({ p }: { p: Product }) {
  return (
    <li className="group flex flex-col overflow-hidden rounded-[14px] border border-[#E2E8F0] bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(2,132,199,0.16)]">
      <div className="bg-[#F8FAFC]"><Img src={p.image} alt={`${p.name} pack`} className="h-52 w-full" contain /></div>
      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-2xl font-bold uppercase tracking-tight text-navy">{p.name}</h4>
        <p className="mt-1 flex-1 text-sm text-slate-600">{p.description}</p>
        <a href={enquiry(p.name)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4 py-2.5 text-sm"><MessageCircle size={16} />Enquire Now</a>
      </div>
    </li>
  )
}
export default function Products() {
  const groups = [['cement', 'Cement Products'], ['steel', 'Steel Products']] as const
  return (
    <section id="products" className="section bg-mist">
      <div className="wrap">
        <h2 className="text-4xl font-bold uppercase text-navy md:text-5xl">Our Products</h2>
        <p className="mt-3 max-w-2xl text-slate-600">Tap Enquire Now to message us on WhatsApp. We will confirm current price and availability.</p>
        {groups.map(([c, title]) => (
          <div key={c} className="mt-12">
            <h3 className="mb-5 border-l-4 border-brand pl-3 text-3xl text-navy">{title}</h3>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.filter(p => p.category === c && p.available).map(p => <Card key={p.id} p={p} />)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
