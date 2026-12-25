import { ImageIcon } from 'lucide-react'
// Shows a real photo when `src` is set; otherwise a labelled placeholder the owner can replace.
export default function Img({ src, alt, className = '', contain = false }: { src?: string; alt: string; className?: string; contain?: boolean }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`w-full ${contain ? 'object-contain p-3' : 'object-cover'} ${className}`} />
  return (
    <div role="img" aria-label={alt} className={`flex flex-col items-center justify-center gap-2 bg-navy/90 text-white/60 ${className}`}
      style={{ backgroundImage: 'repeating-linear-gradient(45deg,rgba(255,255,255,.04) 0 12px,transparent 12px 24px)' }}>
      <ImageIcon size={28} aria-hidden /><span className="px-3 text-center text-xs">Photo placeholder</span>
    </div>
  )
}
