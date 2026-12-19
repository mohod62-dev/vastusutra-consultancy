import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ServiceItem } from '../../data/services'
import { WhatsAppButton } from '../ui/WhatsAppButton'

interface ServiceCardProps {
  service: ServiceItem
  compact?: boolean
}

export function ServiceCard({ service, compact = false }: ServiceCardProps) {
  return (
    <article className="group bg-white border border-sandstone/80 rounded-sm overflow-hidden flex flex-col transition-all duration-300 hover:border-gold/70 hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden bg-sandstone-light">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent" />
      </div>

      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        <h3 className="font-serif text-2xl font-medium text-charcoal group-hover:text-navy transition-colors">
          {service.title}
        </h3>
        <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-earth font-medium">
          {service.tagline}
        </p>
        <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
          {service.description}
        </p>

        {!compact && (
          <ul className="mt-5 space-y-2 border-t border-sandstone/60 pt-4">
            {service.scope.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-charcoal">
                <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
          {service.ctaLabel ? (
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-sage text-white text-xs font-medium hover:bg-sage-dark transition-colors"
            >
              <span>{service.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <Link
              to={`/services#${service.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-earth transition-colors"
            >
              <span>View scope</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
          <WhatsAppButton
            serviceName={service.whatsappServiceName}
            label="WhatsApp"
            variant="subtle"
            className="px-3.5 py-2 text-xs"
          />
        </div>
      </div>
    </article>
  )
}
