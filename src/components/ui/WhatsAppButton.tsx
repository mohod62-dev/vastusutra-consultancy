import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '../../config/site'

interface WhatsAppButtonProps {
  serviceName?: string
  label?: string
  customNote?: string
  variant?: 'solid' | 'outline' | 'subtle'
  className?: string
}

export function WhatsAppButton({
  serviceName,
  label = 'Enquire on WhatsApp',
  customNote,
  variant = 'solid',
  className = '',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(serviceName, customNote)

  const styles =
    variant === 'solid'
      ? 'bg-sage text-white hover:bg-sage-dark border border-sage'
      : variant === 'outline'
        ? 'bg-transparent text-sage border border-sage/40 hover:bg-sage hover:text-white'
        : 'bg-ivory-soft text-sage border border-sandstone hover:border-gold'

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm text-sm font-medium transition-colors duration-200 ${styles} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  )
}
