import { brands } from '../data/brands'
// Cement and steel get different tag colours. Swap in logos later via `image` in data/brands.ts.
const chip = { cement: 'bg-emerald-100 text-emerald-800', steel: 'bg-indigo-100 text-indigo-800' } as const
export default function Brands() {
  return (
    <section id="brands" className="section">
      <div className="wrap">
        <h2 className="text-4xl text-navy md:text-5xl">Brands We Deal In</h2>
        <p className="mt-3 max-w-2xl text-slate-600">Ask us which brands are currently available.</p>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {brands.map(b => (
            <li key={b.name} className="overflow-hidden rounded-[14px] border border-[#E2E8F0] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_12px_28px_rgba(56,189,248,0.2)]">
              <div className="flex h-28 items-center justify-center bg-[#F8FAFC] p-2 md:h-32">
                {b.image && <img src={b.image} alt={`${b.name} pack`} loading="lazy" className="max-h-full object-contain" />}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                <span className="font-display text-xl font-bold uppercase tracking-tight text-navy md:text-2xl">{b.name}</span>
                <span className={`rounded px-2 py-0.5 text-xs font-semibold capitalize ${chip[b.type]}`}>{b.type}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
