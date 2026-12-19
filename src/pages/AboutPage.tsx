import { CheckCircle2, Compass, ShieldCheck } from 'lucide-react'
import { PageLayout } from '../components/layout/PageLayout'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { CtaBanner } from '../components/sections/CtaBanner'
import { SITE_CONFIG } from '../config/site'

export function AboutPage() {
  return (
    <PageLayout
      title="About Us | VastuSutra Consultants"
      description="Learn about VastuSutra Consultants, guided by Prof. Er. Dr. Baba Bhende. Traditional Vastu Shastra wisdom presented through a contemporary, architectural approach."
      canonicalPath="/about"
    >
      {/* Page Hero */}
      <section className="bg-ivory-soft border-b border-sandstone py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="About VastuSutra Consultants"
            title="Bringing Harmony to the Spaces We Create and Inhabit."
            subtitle={SITE_CONFIG.positioning}
          />
        </div>
      </section>

      {/* Editorial Narrative */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6 text-charcoal-muted leading-relaxed text-base">
            <h2 className="font-serif text-3xl font-medium text-charcoal">
              A Consultancy Grounded in Spatial Understanding—Not Superstition
            </h2>
            <p>
              VastuSutra Consultants was established to present traditional Indian Vastu Shastra
              through a clear, architectural, and professional lens. Guided by{' '}
              <strong className="text-navy font-semibold">Prof. Er. Dr. Baba Bhende</strong>, our
              practice serves homeowners, architects, businesses, and industrial leaders in India
              and across international time zones.
            </p>
            <p>
              We operate strictly as an advisory consultancy—not as a product-selling organisation
              and not through fear-based prescriptions. Every property has its own geometry,
              directional bearing, surrounding context, and functional purpose. Accordingly, our
              recommendations are always property-specific, practical, and clearly reasoned.
            </p>

            <div className="p-6 rounded-sm bg-white border border-sandstone space-y-3">
              <h3 className="font-serif text-xl font-medium text-navy flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-gold" aria-hidden="true" />
                <span>Our Core Principles</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-charcoal">
                {[
                  'Understanding spatial orientation and True North alignment',
                  'Applying traditional Vastu Shastra principles thoughtfully',
                  'Considering architectural layouts and building functionality',
                  'Evaluating directional relationships across rooms and zones',
                  'Integrating natural elements—light, air, and openness',
                  'Offering practical, property-specific recommendations without unnecessary demolition',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Button to="/experts" variant="primary">
                Meet Our Experts
              </Button>
              <Button to="/approach" variant="outline">
                Explore Our Methodology
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-sandstone shadow-sm">
              <img
                src="/images/hero-courtyard.jpg"
                alt="Contemporary Indian courtyard residence illustrating natural light and spatial proportion"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-sm bg-white border border-sandstone">
                <Compass className="w-5 h-5 text-gold mb-2" aria-hidden="true" />
                <h3 className="font-serif text-xl font-medium text-charcoal">
                  Architectural Dialogue
                </h3>
                <p className="mt-1.5 text-sm text-charcoal-muted leading-relaxed">
                  We work alongside your floor plans and architects so spatial guidance integrates
                  cleanly with structural and aesthetic goals.
                </p>
              </div>
              <div className="p-5 rounded-sm bg-white border border-sandstone">
                <Compass className="w-5 h-5 text-sage mb-2" aria-hidden="true" />
                <h3 className="font-serif text-xl font-medium text-charcoal">
                  Online &amp; On-Site Reach
                </h3>
                <p className="mt-1.5 text-sm text-charcoal-muted leading-relaxed">
                  Based in Nagpur, India, with structured online floor-plan consultancy serving
                  clients across India and globally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Discuss Your Property with VastuSutra Consultants"
        description="Whether you are selecting a plot, reviewing a new architectural drawing, or evaluating an existing space, we offer clear, structured guidance."
      />
    </PageLayout>
  )
}
