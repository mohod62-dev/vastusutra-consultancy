import { Link } from 'react-router-dom'
import { ArrowRight, Clock, User } from 'lucide-react'
import type { ExpertProfile } from '../../data/experts'

interface ExpertCardProps {
  expert: ExpertProfile
}

export function ExpertCard({ expert }: ExpertCardProps) {
  return (
    <article className="group bg-white border border-sandstone rounded-sm overflow-hidden flex flex-col transition-all duration-300 hover:border-gold hover:shadow-md">
      {/* Portrait Frame */}
      {expert.photoUrl ? (
        <div className="relative aspect-[4/3] bg-ivory-soft overflow-hidden border-b border-sandstone/70">
          <img
            src={expert.photoUrl}
            alt={`${expert.name} – ${expert.designation}`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-sm bg-charcoal/85 text-ivory text-[11px] font-medium tracking-wide">
            {expert.experienceBadge}
          </div>
        </div>
      ) : (
        <div className="relative aspect-[4/3] bg-gradient-to-br from-sandstone-light via-ivory to-sandstone/70 flex flex-col items-center justify-center p-6 border-b border-sandstone/70">
          <div className="w-24 h-24 rounded-full border-2 border-gold/60 bg-ivory-soft flex items-center justify-center shadow-xs">
            <span className="font-serif text-3xl font-semibold text-navy tracking-wider">
              {expert.initials}
            </span>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ivory/90 border border-sandstone text-[11px] font-medium text-earth">
            <User className="w-3 h-3 text-gold" aria-hidden="true" />
            <span>{expert.photoPlaceholderNote}</span>
          </div>
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-sm bg-charcoal/85 text-ivory text-[11px] font-medium tracking-wide">
            {expert.experienceBadge}
          </div>
        </div>
      )}

      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        <h3 className="font-serif text-2xl font-semibold text-navy">
          {expert.name}
        </h3>
        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-earth font-semibold">
          {expert.designation}
        </p>

        <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
          {expert.summary}
        </p>

        {expert.timings && (
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-sage bg-sage/8 px-3 py-1.5 rounded-sm w-fit">
            <Clock className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
            <span>Timings: {expert.timings}</span>
          </div>
        )}

        <ul className="mt-5 space-y-1.5 border-t border-sandstone/60 pt-4 text-xs sm:text-sm text-charcoal">
          {expert.highlights.slice(0, 4).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <Link
            to={`/experts/${expert.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-earth transition-colors"
          >
            <span>View Full Profile</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
