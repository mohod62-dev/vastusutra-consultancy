import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/Button'
import { WhatsAppButton } from '../ui/WhatsAppButton'

interface CtaBannerProps {
  eyebrow?: string
  title: string
  description: string
  serviceName?: string
}

export function CtaBanner({
  eyebrow = 'Begin Your Consultation',
  title,
  description,
  serviceName,
}: CtaBannerProps) {
  return (
    <section className="bg-sage text-ivory py-16 sm:py-20 border-y border-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sandstone mb-3">
              <span className="h-px w-5 bg-gold inline-block" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ivory leading-tight">
              {title}
            </h2>
            <p className="mt-3 text-base text-ivory/80 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Button to="/contact" variant="gold">
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <WhatsAppButton
              serviceName={serviceName}
              label="WhatsApp Enquiry"
              variant="subtle"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
