import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { business } from '../config/business'
const links = [['Home', '#home'], ['About Us', '#about'], ['Products', '#products'], ['Brands', '#brands'], ['Why Choose Us', '#why'], ['Contact Us', '#contact']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 text-white" style={{ background: 'rgba(11,25,44,0.92)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}>
      <nav className="wrap flex h-[72px] items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="font-display text-xl font-extrabold leading-none tracking-wide md:text-2xl">
          BALAJI <span className="text-brand">STEELS &amp; CEMENTS</span>
        </a>
        <ul className="hidden items-center gap-6 lg:flex">
          {links.map(([l, h]) => <li key={h}><a href={h} className="text-sm font-semibold text-white/85 hover:text-brand">{l}</a></li>)}
          <li><a href="#contact" className="btn btn-primary py-2 text-sm">GET A QUOTE</a></li>
        </ul>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-5 lg:hidden">
            {links.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block border-t border-white/10 py-3 font-semibold">{l}</a></li>)}
            <li className="py-4"><a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary w-full">GET A QUOTE</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
      <span className="sr-only">{business.name}</span>
    </header>
  )
}
