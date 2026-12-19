import { useState } from 'react'
import { Compass, Layers, ArrowRight } from 'lucide-react'
import { PageLayout } from '../components/layout/PageLayout'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { CtaBanner } from '../components/sections/CtaBanner'
import { APPROACH_STAGES } from '../data/approach'

const COMPASS_ZONES = [
  { code: 'N', label: 'North (Uttara)', note: 'Water & openness; daylight without harsh glare.' },
  { code: 'NE', label: 'North-East (Ishanya)', note: 'Morning light, calmness, and unobstructed clarity.' },
  { code: 'E', label: 'East (Purva)', note: 'Early sun, vitality, and welcoming frontage.' },
  { code: 'SE', label: 'South-East (Agneya)', note: 'Fire element; kitchens and electrical utilities.' },
  { code: 'S', label: 'South (Dakshina)', note: 'Measured openings and thermal grounding.' },
  { code: 'SW', label: 'South-West (Nairutya)', note: 'Stability, structural weight, and grounded rest.' },
  { code: 'W', label: 'West (Paschima)', note: 'Afternoon sun moderation and balanced massing.' },
  { code: 'NW', label: 'North-West (Vayavya)', note: 'Air movement, circulation, and guest/dispatch zones.' },
]

export function ApproachPage() {
  const [activeStageIdx, setActiveStageIdx] = useState(0)
  const [activeZone, setActiveZone] = useState(COMPASS_ZONES[1])
  const currentStage = APPROACH_STAGES[activeStageIdx]

  return (
    <PageLayout
      title="Our Approach | VastuSutra Consultants Methodology"
      description="Discover VastuSutra's six-stage methodology—Understand, Orient, Analyse, Evaluate, Recommend, Report—combining traditional Vastu guidance with architectural and engineering clarity."
      canonicalPath="/approach"
    >
      <section className="bg-ivory-soft border-b border-sandstone py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Our Consultancy Approach"
            title="Understanding Spaces. Evaluating Directions. Providing Thoughtful Guidance."
            subtitle="Every property is evaluated systematically. We distinguish traditional Vastu Shastra principles from engineering and architectural observations, avoiding exaggerated claims while delivering practical clarity."
          />
        </div>
      </section>

      {/* Interactive 6-Stage Process Diagram */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-medium text-charcoal">
              Interactive Six-Stage Process
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              Select any stage below to inspect how we examine both Vastu principles and architectural context.
            </p>
          </div>

          {/* Stage Selector Pills */}
          <div
            role="tablist"
            aria-label="Consultancy Methodology Stages"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8"
          >
            {APPROACH_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStageIdx
              return (
                <button
                  key={stage.number}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`p-4 rounded-sm border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-sage text-white border-sage shadow-sm'
                      : 'bg-white text-charcoal border-sandstone hover:border-gold'
                  }`}
                >
                  <span
                    className={`block font-serif text-2xl font-medium ${
                      isSelected ? 'text-sandstone' : 'text-gold'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <span className="mt-1 block text-sm font-semibold">
                    {stage.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active Stage Detail Panel */}
          <div
            role="tabpanel"
            className="bg-white border border-sandstone rounded-sm p-7 sm:p-10 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sandstone/70 pb-5">
              <div>
                <span className="text-xs uppercase tracking-[0.18em] text-earth font-semibold">
                  Stage {currentStage.number} &bull; {currentStage.subtitle}
                </span>
                <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-medium text-navy">
                  {currentStage.title}
                </h3>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStageIdx((prev) => (prev > 0 ? prev - 1 : APPROACH_STAGES.length - 1))
                  }
                  className="px-3.5 py-2 rounded-sm border border-sandstone text-xs font-medium text-charcoal hover:border-gold cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStageIdx((prev) => (prev + 1) % APPROACH_STAGES.length)
                  }
                  className="px-3.5 py-2 rounded-sm bg-charcoal text-ivory text-xs font-medium hover:bg-navy cursor-pointer"
                >
                  Next Stage
                </button>
              </div>
            </div>

            <p className="mt-6 text-base text-charcoal-muted leading-relaxed max-w-3xl">
              {currentStage.description}
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-sm bg-ivory-soft border border-sandstone">
                <h4 className="text-xs uppercase tracking-[0.16em] text-earth font-semibold flex items-center gap-2">
                  <Compass className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>Traditional Vastu Perspective</span>
                </h4>
                <p className="mt-2 text-sm text-charcoal leading-relaxed">
                  {currentStage.vastuFocus}
                </p>
              </div>

              <div className="p-5 rounded-sm bg-ivory-soft border border-sandstone">
                <h4 className="text-xs uppercase tracking-[0.16em] text-sage font-semibold flex items-center gap-2">
                  <Layers className="w-4 h-4 text-sage" aria-hidden="true" />
                  <span>Architectural &amp; Engineering Lens</span>
                </h4>
                <p className="mt-2 text-sm text-charcoal leading-relaxed">
                  {currentStage.architecturalLens}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Directional Compass Reference */}
      <section className="py-16 sm:py-20 bg-ivory-soft border-t border-sandstone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Directional Reference"
              title="Eight Cardinal & Ordinal Zones"
              subtitle="Select a direction to view its general spatial context in Vastu planning. Note that every actual property is evaluated holistically rather than by isolated corners."
            />

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {COMPASS_ZONES.map((zone) => {
                const selected = zone.code === activeZone.code
                return (
                  <button
                    key={zone.code}
                    type="button"
                    onClick={() => setActiveZone(zone)}
                    className={`px-3 py-2.5 rounded-sm border text-sm font-medium transition-colors cursor-pointer ${
                      selected
                        ? 'bg-navy text-white border-navy'
                        : 'bg-white text-charcoal border-sandstone hover:border-gold'
                    }`}
                  >
                    {zone.code}
                  </button>
                )
              })}
            </div>

            <div className="mt-6 p-6 rounded-sm bg-white border border-gold/50">
              <span className="text-xs uppercase tracking-[0.16em] text-earth font-semibold">
                Selected Zone
              </span>
              <h3 className="mt-1 font-serif text-2xl font-medium text-navy">
                {activeZone.label}
              </h3>
              <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
                {activeZone.note}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="p-8 rounded-sm bg-white border border-sandstone w-full max-w-md text-center">
              <img
                src="/images/floorplan-analysis.jpg"
                alt="Architectural floor plan with brass dividers and compass geometry"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover rounded-xs mb-5"
              />
              <p className="text-xs text-charcoal-muted leading-relaxed">
                We distinguish traditional Vastu Shastra principles from structural engineering
                and building-science observations, presenting clear, honest recommendations without
                claiming scientific proof for traditional doctrines.
              </p>
              <div className="mt-5">
                <Button to="/contact" variant="primary">
                  <span>Request a Property Evaluation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Experience a Structured, Transparent Vastu Review"
        description="Submit your floor plan or property details to begin Stage 01 of our consultancy process."
      />
    </PageLayout>
  )
}
