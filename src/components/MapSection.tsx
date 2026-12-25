import Img from './Img'
import { Navigation, MapPin } from 'lucide-react'
import { business, mapsEmbed, mapsDirections, mapsOpen } from '../config/business'
export default function MapSection() {
  return (
    <section id="visit" className="section">
      <div className="wrap grid gap-8 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="text-4xl text-navy md:text-5xl">Visit Our Store</h2>
          <address className="mt-5 not-italic">
            <strong className="text-lg">{business.name.toUpperCase()}</strong>
            {business.addressLines.map(l => <div key={l}>{l}</div>)}
          </address>
          <Img src="/images/shop.jpg" alt="Balaji Steels & Cements shop front on Mini Bypass Road, Nellore" className="mt-6 h-44 w-full rounded-2xl" />
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><Navigation size={18} />GET DIRECTIONS</a>
            <a href={mapsOpen} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><MapPin size={18} />View on Google Maps</a>
          </div>
        </div>
        <iframe title="Map showing Balaji Steels & Cements, Nellore" src={mapsEmbed} loading="lazy"
          className="h-80 w-full rounded-2xl border border-[#E2E8F0] shadow-sm md:col-span-3 md:h-[28rem]" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  )
}
