import Img from './Img'
export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="text-4xl text-navy md:text-5xl">About Balaji Steels &amp; Cements</h2>
          <p className="mt-5 text-lg text-slate-600">Balaji Steels &amp; Cements is a construction materials supplier located on Mini Bypass Road, Nellore, Andhra Pradesh.</p>
          <p className="mt-4 text-slate-600">We provide a range of cement and steel products from leading brands to support residential, commercial, and infrastructure construction requirements.</p>
          <p className="mt-4 text-slate-600">Our goal is to help customers find suitable construction materials with convenient service and reliable product options.</p>
          <a href="#contact" className="btn btn-primary mt-7">Contact us</a>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Img src="/images/shop.jpg" alt="Balaji Steels & Cements shop front on Mini Bypass Road, Nellore" className="col-span-2 h-64 rounded-2xl shadow-md md:h-72" />
          <Img src="/images/warehouse.jpg" alt="TMT steel bars stored in our steel store" className="h-36 rounded-2xl md:h-40" />
          <Img src="/images/office.jpg" alt="Customer service office inside the shop" className="h-36 rounded-2xl md:h-40" />
        </div>
      </div>
    </section>
  )
}
