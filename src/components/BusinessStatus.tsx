import { useEffect, useState } from 'react'
import { business } from '../config/business'
type S = 'open' | 'closed' | 'sunday'
function getStatus(): S {
  const parts = new Intl.DateTimeFormat('en-US', { weekday: 'short', hour: 'numeric', hourCycle: 'h23', timeZone: business.hours.timezone }).formatToParts(new Date())
  const day = parts.find(p => p.type === 'weekday')?.value
  const hour = Number(parts.find(p => p.type === 'hour')?.value)
  const { weekday, sunday } = business.hours
  if (day === 'Sun') {
    if (sunday.open === null || sunday.close === null) return 'sunday'
    return hour >= sunday.open && hour < sunday.close ? 'open' : 'closed'
  }
  return hour >= weekday.open && hour < weekday.close ? 'open' : 'closed'
}
const text: Record<S, string> = {
  open: 'OPEN NOW – We are happy to assist you!',
  closed: 'CLOSED – Please contact us during business hours.',
  sunday: 'SUNDAY HALF DAY – Please call to confirm today’s timings.',
}
export default function BusinessStatus({ className = '' }: { className?: string }) {
  const [s, setS] = useState<S>(getStatus())
  useEffect(() => { const t = setInterval(() => setS(getStatus()), 60000); return () => clearInterval(t) }, [])
  const dot = s === 'open' ? 'bg-green-500' : s === 'closed' ? 'bg-red-500' : 'bg-amber-400'
  return (
    <p role="status" className={`inline-flex items-center gap-2 text-sm font-semibold ${className}`}>
      <span className={`h-2.5 w-2.5 rounded-full ${dot}`} aria-hidden />{text[s]}
    </p>
  )
}
