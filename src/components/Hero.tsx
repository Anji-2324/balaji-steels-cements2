import { ShieldCheck, Layers, Store, MapPin, MessageCircle } from 'lucide-react'
import { waLink } from '../config/business'
import BusinessStatus from './BusinessStatus'
const trust = [[ShieldCheck, 'Quality Construction Materials'], [Layers, 'Multiple Leading Brands'], [Store, 'Retail & Wholesale Enquiries'], [MapPin, 'Convenient Location in Nellore']] as const
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-white"
style={{ backgroundImage: "radial-gradient(circle at 85% 15%, rgba(56,189,248,.22), transparent 45%), linear-gradient(90deg, #0B192C 40%, rgba(11,25,44,.8)), url('/images/warehouse.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="wrap px-5 pb-12 pt-20 md:pt-28">
        <BusinessStatus className="mb-6 rounded bg-white/10 px-3 py-1.5" />
        <h1 className="max-w-3xl text-5xl font-extrabold leading-[0.95] md:text-7xl">
          <span className="block">Building strong foundations.</span><span className="block text-brand">Building better futures.</span>
        </h1>
        <p className="mt-6 text-xl font-semibold md:text-2xl">Your Trusted Partner for Quality Cement &amp; Steel in Nellore.</p>
        <p className="mt-3 max-w-2xl text-white/80">From strong foundations to lasting structures, Balaji Steels &amp; Cements provides quality construction materials from leading brands for your residential and commercial construction needs.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#products" className="btn btn-primary">EXPLORE PRODUCTS</a>
          <a href={waLink('Hello Balaji Steels & Cements, I would like to enquire about construction materials.')} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><MessageCircle size={18} className="text-[#25D366]" />CONTACT ON WHATSAPP</a>
        </div>
        <ul className="mt-14 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(([Icon, t]) => <li key={t} className="flex items-center gap-3 text-sm font-semibold"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10"><Icon className="text-brand" size={22} aria-hidden /></span>{t}</li>)}
        </ul>
      </div>
    </section>
  )
}
