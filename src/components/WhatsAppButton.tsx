import { MessageCircle } from 'lucide-react'
import { waLink } from '../config/business'
export default function WhatsAppButton() {
  return (
    <a href={waLink('Hello Balaji Steels & Cements, I would like to know more about your cement and steel products.')}
      target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform">
      <MessageCircle size={28} />
    </a>
  )
}
