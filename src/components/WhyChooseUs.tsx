import { BadgeCheck, Layers, Hammer, Users, MapPin, Headset } from 'lucide-react'
const items = [
  [BadgeCheck, 'Quality Materials', 'Cement and steel from recognised brands.'],
  [Layers, 'Multiple Leading Brands', 'Choose from several cement and TMT brands.'],
  [Hammer, 'Construction Material Solutions', 'Materials for homes, buildings and sites.'],
  [Users, 'Retail & Wholesale Enquiries', 'Enquire for single homes or larger projects.'],
  [MapPin, 'Convenient Shop Location', 'Easy to reach on Mini Bypass Road, Nellore.'],
  [Headset, 'Customer Support', 'Call or WhatsApp us during shop hours.'],
] as const
export default function WhyChooseUs() {
  return (
    <section id="why" className="section bg-navy text-white">
      <div className="wrap">
        <h2 className="text-4xl md:text-5xl">Why Choose Us</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([Icon, t, d]) => (
            <li key={t} className="rounded-[14px] border border-[rgba(56,189,248,0.2)] bg-card p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand/10"><Icon className="text-brand" size={28} aria-hidden /></span>
              <h3 className="mt-4 text-2xl font-bold">{t}</h3>
              <p className="mt-2 text-white/75">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
