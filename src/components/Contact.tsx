import { useState, FormEvent } from 'react'
import { Phone, MessageCircle, Navigation, Clock } from 'lucide-react'
import { business, waLink, mapsDirections } from '../config/business'
import BusinessStatus from './BusinessStatus'
const cats = ['Cement', 'Steel / TMT Bars', 'Other Construction Materials']
export default function Contact() {
  const [err, setErr] = useState<Record<string, string>>({})
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') || '').trim(), mobile = String(f.get('mobile') || '').replace(/\s|-/g, '')
    const category = String(f.get('category') || ''), message = String(f.get('message') || '').trim()
    const errors: Record<string, string> = {}
    if (name.length < 2) errors.name = 'Enter your name.'
    if (!/^(\+91)?[6-9]\d{9}$/.test(mobile)) errors.mobile = 'Enter a valid 10-digit mobile number.'
    if (!category) errors.category = 'Choose a product category.'
    setErr(errors)
    if (Object.keys(errors).length) return
    // No backend: the enquiry opens in WhatsApp for the customer to send.
    const text = `Hello Balaji Steels & Cements,\n\nName: ${name}\nMobile: ${mobile}\nCategory: ${category}\nMessage: ${message || '-'}\n\nPlease contact me with price and availability.`
    window.open(waLink(text), '_blank', 'noopener')
  }
  const field = 'mt-1 w-full rounded border border-[#E2E8F0] bg-white px-3 py-2.5'
  const E = ({ k }: { k: string }) => err[k] ? <p className="mt-1 text-sm text-red-700" role="alert">{err[k]}</p> : null
  return (
    <section id="contact" className="section bg-mist">
      <div className="wrap grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-4xl text-navy md:text-5xl">Get in touch with us</h2>
          <dl className="mt-6 space-y-3">
            <div><dt className="font-bold">Business</dt><dd>{business.name}</dd></div>
            <div><dt className="font-bold">Phone</dt><dd><a href={`tel:${business.phoneTel}`} className="hover:text-cta">{business.phoneDisplay}</a> · <a href={`tel:${business.phone2Tel}`} className="hover:text-cta">{business.phone2Display}</a></dd></div>
            <div><dt className="font-bold">Email</dt><dd><a href={`mailto:${business.email}`} className="break-all hover:text-cta">{business.email}</a></dd></div>
            <div><dt className="font-bold">WhatsApp</dt><dd>{business.whatsappDisplay}</dd></div>
            <div><dt className="font-bold">Address</dt><dd>{business.addressLines.join(', ')}</dd></div>
            <div><dt className="flex items-center gap-1 font-bold"><Clock size={16} aria-hidden />Opening hours</dt><dd>{business.hours.label}<br />{business.hours.sundayLabel}</dd></div>
          </dl>
          <BusinessStatus className="mt-4" />
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${business.phoneTel}`} className="btn btn-dark"><Phone size={18} />Call Now</a>
            <a href={waLink('Hello Balaji Steels & Cements, I have an enquiry.')} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><MessageCircle size={18} className="text-[#25D366]" />WhatsApp Us</a>
            <a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><Navigation size={18} />Get Directions</a>
          </div>
        </div>
        <form onSubmit={submit} noValidate className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
          <label className="block">Customer Name<input name="name" autoComplete="name" className={field} /></label><E k="name" />
          <label className="mt-4 block">Mobile Number<input name="mobile" type="tel" inputMode="tel" autoComplete="tel" className={field} /></label><E k="mobile" />
          <label className="mt-4 block">Product Category
            <select name="category" defaultValue="" className={field}><option value="" disabled>Select a category</option>{cats.map(c => <option key={c}>{c}</option>)}</select></label><E k="category" />
          <label className="mt-4 block">Message<textarea name="message" rows={4} className={field} /></label>
          <button className="btn btn-primary mt-5 w-full" type="submit">SEND ENQUIRY</button>
          <p className="mt-3 text-sm text-slate-600">This opens WhatsApp with your enquiry filled in. Nothing is stored on this website.</p>
        </form>
      </div>
    </section>
  )
}
