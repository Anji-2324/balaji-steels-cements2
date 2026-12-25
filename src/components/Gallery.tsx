import Img from './Img'
// Owner: set `src` to real photos, e.g. '/images/shop.jpg'.
const shots: { alt: string; src?: string; span?: string }[] = [
  { alt: 'Steel warehouse with TMT bars', src: '/images/warehouse.jpg', span: 'sm:col-span-2 sm:row-span-2' },
  { alt: 'Shop exterior on Mini Bypass Road', src: '/images/shop.jpg', span: 'sm:col-span-2 sm:row-span-2' },
  { alt: 'Dealer signboard at Balaji Steels & Cements', src: '/images/sign.jpg' },
  { alt: 'Inside our office', src: '/images/office.jpg' },
  { alt: 'Steel bars being loaded at the shop', src: '/images/loading.jpg', span: 'sm:col-span-2' },
]
export default function Gallery() {
  return (
    <section id="gallery" className="section bg-mist">
      <div className="wrap">
        <h2 className="text-4xl font-bold uppercase text-navy md:text-5xl">Gallery</h2>
        <div className="mt-8 grid auto-rows-[10rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shots.map(s => (
            <div key={s.alt} className={`group overflow-hidden rounded-2xl ${s.span ?? ''}`}>
              <Img src={s.src} alt={s.alt} className="h-full w-full transition-transform duration-300 group-hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
