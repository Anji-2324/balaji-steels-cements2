import { Instagram, Facebook, MessageCircle } from 'lucide-react'
import { business, waLink } from '../config/business'
export default function Footer() {
  const { instagram, facebook } = business.social
  const soc = 'rounded-full bg-white/10 p-2 hover:bg-brand hover:text-navy'
  return (
    <footer className="bg-navy px-5 pb-24 pt-14 text-white/80">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-extrabold text-white">BALAJI <span className="text-brand">STEELS &amp; CEMENTS</span></p>
          <p className="mt-2">{business.tagline}</p>
        </div>
        <nav aria-label="Footer"><h2 className="font-display text-xl font-bold text-white">Quick Links</h2>
          <ul className="mt-2 space-y-1">{[['Home', '#home'], ['About Us', '#about'], ['Products', '#products'], ['Contact Us', '#contact']].map(([l, h]) => <li key={h}><a href={h} className="hover:text-brand">{l}</a></li>)}</ul></nav>
        <div><h2 className="font-display text-xl font-bold text-white">Contact</h2>
          <ul className="mt-2 space-y-1"><li>{business.phoneDisplay} · {business.phone2Display}</li><li><a href={`mailto:${business.email}`} className="break-all hover:text-brand">{business.email}</a></li><li>{business.addressShort}</li><li>{business.hours.shortLabel}</li></ul>
          <div className="mt-4 flex gap-3">
            <a className={soc} href={waLink('Hello Balaji Steels & Cements')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={18} className="text-[#25D366]" /></a>
            {instagram && <a className={soc} href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a>}
            {facebook && <a className={soc} href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={18} /></a>}
          </div>
        </div>
      </div>
      <p className="wrap mt-10 border-t border-white/10 pt-6 text-sm">© 2026 Balaji Steels &amp; Cements. All Rights Reserved.</p>
    </footer>
  )
}
