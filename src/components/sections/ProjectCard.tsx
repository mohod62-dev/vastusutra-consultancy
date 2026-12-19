import { MapPin, FileText } from 'lucide-react'
import type { ProjectCaseStudy } from '../../data/projects'

interface ProjectCardProps {
  project: ProjectCaseStudy
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="bg-white border border-sandstone rounded-sm overflow-hidden flex flex-col">
      <div className="relative aspect-[16/10] bg-sandstone-light overflow-hidden">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="px-2.5 py-1 rounded-sm bg-navy text-white text-[11px] font-medium uppercase tracking-wider">
            {project.category}
          </span>
          {project.isDemonstration && (
            <span className="px-2.5 py-1 rounded-sm bg-ivory/95 text-earth border border-gold/50 text-[11px] font-medium">
              Demonstration Layout
            </span>
          )}
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-serif text-2xl font-medium text-charcoal">
          {project.title}
        </h3>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-charcoal-muted">
          <MapPin className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
          <span>{project.locationLabel}</span>
        </p>

        <p className="mt-3 text-sm text-charcoal leading-relaxed">
          <strong className="font-semibold text-navy">Nature of assessment:</strong>{' '}
          {project.assessmentNature}
        </p>

        <div className="mt-4 space-y-3 border-t border-sandstone/70 pt-4 text-sm">
          <div>
            <h4 className="text-xs uppercase tracking-[0.14em] text-earth font-semibold mb-1.5">
              Key Observations
            </h4>
            <ul className="space-y-1 text-charcoal-muted">
              {project.keyObservations.map((obs) => (
                <li key={obs} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" aria-hidden="true" />
                  <span>{obs}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.14em] text-sage font-semibold mb-1.5">
              Recommendations
            </h4>
            <ul className="space-y-1 text-charcoal-muted">
              {project.recommendations.map((rec) => (
                <li key={rec} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sage mt-1.5 shrink-0" aria-hidden="true" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className="mt-2 p-3 rounded-sm bg-ivory-soft border border-sandstone/70 flex items-center gap-2 text-xs text-charcoal-muted">
            <FileText className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
            <span>{project.beforeAfterNote}</span>
          </div>
        </div>
      </div>
    </article>
  )
}
