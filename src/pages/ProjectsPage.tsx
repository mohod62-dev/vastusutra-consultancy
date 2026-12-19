import { useState } from 'react'
import { Info } from 'lucide-react'
import { PageLayout } from '../components/layout/PageLayout'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ProjectCard } from '../components/sections/ProjectCard'
import { CtaBanner } from '../components/sections/CtaBanner'
import { PROJECTS, PROJECT_CATEGORIES, type ProjectCategory } from '../data/projects'

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All')

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory)

  return (
    <PageLayout
      title="Projects & Case Studies | VastuSutra Consultants"
      description="Demonstration Vastu consultancy case studies across Residential, Commercial, Industrial, Plot Assessment, and Online Consultation."
      canonicalPath="/projects"
    >
      <section className="bg-ivory-soft border-b border-sandstone py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Projects & Case Studies"
            title="Spatial Assessments Across Property Typologies"
            subtitle="Structured illustrations of how VastuSutra Consultants evaluates floor plans, plots, and workplaces."
          />

          <div className="mt-6 p-4 rounded-sm bg-white border border-gold/50 flex items-start gap-3 text-sm text-charcoal-muted max-w-3xl">
            <Info className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-navy font-semibold">Demonstration Content Notice:</strong>{' '}
              The case studies below are clearly labelled demonstration layouts illustrating our
              methodology. Verified client projects and approved before/after floor plans will be
              published here once formally cleared for release.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2.5 mb-10" role="group" aria-label="Filter projects by category">
            {(['All', ...PROJECT_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy text-white border-navy'
                      : 'bg-white text-charcoal border-sandstone hover:border-gold'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Have a Floor Plan You Would Like Evaluated?"
        description="Submit your drawing through our consultation form for a property-specific Vastu assessment."
      />
    </PageLayout>
  )
}
