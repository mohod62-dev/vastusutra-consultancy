import { Globe2, Clock, Compass, CheckCircle2, ArrowRight } from 'lucide-react'
import { PageLayout } from '../components/layout/PageLayout'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { CtaBanner } from '../components/sections/CtaBanner'

export function GlobalVastuPage() {
  return (
    <PageLayout
      title="Global Vastu | International Vastu Consultation Online"
      description="Vastu principles for spaces across the world. Online Vastu consultations for international residences, apartments, villas, and offices across time zones."
      canonicalPath="/global-vastu"
    >
      <section className="bg-ivory-soft border-b border-sandstone py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Global Vastu"
            title="Vastu Principles for Spaces Across the World."
            subtitle="Exploring Vastu Shastra across diverse geographies, contemporary architectural typologies, and international time zones—through structured online floor-plan consultancy."
          />
        </div>
      </section>

      {/* Stylized World Map Graphic with India Highlighted */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 bg-white border border-sandstone rounded-sm p-6 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-[0.18em] text-earth font-semibold">
                Advisory Origin &amp; Global Online Reach
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-navy">
                <span className="w-2.5 h-2.5 rounded-full bg-gold inline-block" />
                Nagpur, India (Consultancy Base)
              </span>
            </div>

            {/* Minimalist Architectural World Map SVG with India Highlighted */}
            <svg
              viewBox="0 0 800 400"
              className="w-full h-auto"
              role="img"
              aria-label="World map highlighting India as VastuSutra Consultants base with global online consultation reach"
            >
              <rect width="800" height="400" rx="4" fill="#FAF7F0" />
              {/* Latitude/Longitude Architectural Grid */}
              {[80, 160, 240, 320].map((y) => (
                <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#D9C6A5" strokeWidth="0.6" strokeDasharray="3 3" />
              ))}
              {[160, 320, 480, 640].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="400" stroke="#D9C6A5" strokeWidth="0.6" strokeDasharray="3 3" />
              ))}

              {/* Simplified Continental Silhouettes */}
              {/* North America */}
              <path
                d="M90,90 L215,75 L250,125 L210,175 L175,180 L145,215 L110,165 Z"
                fill="#EAE0CC"
                stroke="#D9C6A5"
                strokeWidth="1.2"
              />
              {/* South America */}
              <path
                d="M210,225 L265,245 L285,305 L245,365 L215,345 L200,275 Z"
                fill="#EAE0CC"
                stroke="#D9C6A5"
                strokeWidth="1.2"
              />
              {/* Europe */}
              <path
                d="M365,85 L455,75 L465,130 L405,145 L365,130 Z"
                fill="#EAE0CC"
                stroke="#D9C6A5"
                strokeWidth="1.2"
              />
              {/* Africa */}
              <path
                d="M365,165 L455,160 L495,220 L465,315 L415,325 L385,250 L355,210 Z"
                fill="#EAE0CC"
                stroke="#D9C6A5"
                strokeWidth="1.2"
              />
              {/* Asia */}
              <path
                d="M465,75 L665,85 L705,145 L645,205 L565,205 L505,175 L465,135 Z"
                fill="#EAE0CC"
                stroke="#D9C6A5"
                strokeWidth="1.2"
              />
              {/* Australia */}
              <path
                d="M615,265 L695,260 L710,320 L650,335 L610,305 Z"
                fill="#EAE0CC"
                stroke="#D9C6A5"
                strokeWidth="1.2"
              />

              {/* India Highlighted */}
              <path
                d="M528,165 L562,165 L572,195 L546,238 L525,200 Z"
                fill="#34483B"
                stroke="#B58B45"
                strokeWidth="2"
              />

              {/* Subtle Global Online Arcs from India */}
              <path d="M546,188 Q450,120 410,115" fill="none" stroke="#B58B45" strokeWidth="1.2" strokeDasharray="4 4" />
              <path d="M546,188 Q360,85 185,135" fill="none" stroke="#B58B45" strokeWidth="1.2" strokeDasharray="4 4" />
              <path d="M546,188 Q620,210 660,290" fill="none" stroke="#B58B45" strokeWidth="1.2" strokeDasharray="4 4" />
              <path d="M546,188 Q500,175 490,172" fill="none" stroke="#B58B45" strokeWidth="1.2" strokeDasharray="4 4" />

              {/* Pin on Nagpur, India */}
              <circle cx="546" cy="188" r="5" fill="#B58B45" />
              <circle cx="546" cy="188" r="10" fill="none" stroke="#B58B45" strokeWidth="1.2" opacity="0.6" />
              <text x="546" y="256" textAnchor="middle" fontSize="11" fontWeight="600" fill="#17264C">
                INDIA
              </text>
            </svg>
            <p className="mt-4 text-xs text-charcoal-muted">
              Note: VastuSutra Consultants operates from Nagpur, India and delivers international
              advisory through online floor-plan consultations across time zones.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl font-medium text-charcoal">
              Context-First Guidance Beyond Borders
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Properties outside India differ significantly in architectural conventions, building
              materials, urban density, climate, and solar angles. We never assume that an apartment
              in London, a condominium in Singapore, or a villa in North America follows Indian
              construction norms.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Instead, every international property is evaluated on its actual True North bearing,
              local site conditions, and functional floor plan.
            </p>

            <ul className="space-y-2.5 text-sm text-charcoal pt-2">
              {[
                'Residential properties outside India',
                'Apartments and condominiums',
                'Modern villas and suburban homes',
                'Commercial properties and retail units',
                'Corporate office environments',
                'International floor-plan assessments',
                'Online consultation scheduled across time zones',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap gap-4">
              <Button to="/contact" variant="primary">
                <span>Submit International Floor Plan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <WhatsAppButton
                serviceName="International / Global Vastu Consultation"
                variant="outline"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Pillars */}
      <section className="py-16 bg-ivory-soft border-t border-sandstone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-7">
          <div className="p-6 bg-white border border-sandstone rounded-sm">
            <Compass className="w-6 h-6 text-gold mb-3" aria-hidden="true" />
            <h3 className="font-serif text-2xl font-medium text-navy">True-North Mapping</h3>
            <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
              Using your architectural drawing and satellite location pin, we establish exact
              directional axes regardless of street grid orientation.
            </p>
          </div>
          <div className="p-6 bg-white border border-sandstone rounded-sm">
            <Globe2 className="w-6 h-6 text-gold mb-3" aria-hidden="true" />
            <h3 className="font-serif text-2xl font-medium text-navy">Non-Invasive Solutions</h3>
            <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
              For leased apartments or completed homes abroad, recommendations focus on practical
              spatial usage and layout adjustments without structural alterations.
            </p>
          </div>
          <div className="p-6 bg-white border border-sandstone rounded-sm">
            <Clock className="w-6 h-6 text-gold mb-3" aria-hidden="true" />
            <h3 className="font-serif text-2xl font-medium text-navy">Time-Zone Coordination</h3>
            <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
              Written structured reports and online walkthroughs are coordinated in English or Hindi
              at mutually convenient international hours.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Planning or Living in a Property Outside India?"
        description="Share your floor plan and location details for a structured Global Vastu assessment."
        serviceName="Global Vastu Online Consultation"
      />
    </PageLayout>
  )
}
