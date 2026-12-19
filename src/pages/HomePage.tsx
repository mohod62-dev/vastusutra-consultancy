import { ArrowRight, Compass, Globe2, CheckCircle2 } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { PageLayout } from '../components/layout/PageLayout'
import { Button } from '../components/ui/Button'
import { MandalaGraphic } from '../components/ui/MandalaGraphic'
import { SectionHeading } from '../components/ui/SectionHeading'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { Accordion } from '../components/ui/Accordion'
import { ServiceCard } from '../components/sections/ServiceCard'
import { ExpertCard } from '../components/sections/ExpertCard'
import { CtaBanner } from '../components/sections/CtaBanner'
import { SITE_CONFIG } from '../config/site'
import { SERVICES } from '../data/services'
import { EXPERTS } from '../data/experts'
import { APPROACH_STAGES } from '../data/approach'
import { FAQS } from '../data/faqs'

export function HomePage() {
  const prefersReduced = useReducedMotion()

  const fadeUp = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.6, ease: 'easeOut' as const },
      }

  return (
    <PageLayout
      title="VastuSutra Consultants | International Vastu Shastra Consultancy"
      description="Thoughtful Vastu consultancy for residential, commercial and industrial spaces in India and worldwide, integrating traditional principles with architectural understanding."
      canonicalPath="/"
    >
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[84vh] flex items-center overflow-hidden bg-charcoal text-ivory">
        {/* Background Architectural Photo */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-courtyard.jpg"
            alt="Contemporary Indian residence with an open-to-sky central courtyard in warm morning light"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/75 to-charcoal/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/30" />
        </div>

        {/* Subtle Rotating Vastu Purusha Mandala */}
        <div className="absolute -right-24 lg:right-8 top-1/2 -translate-y-1/2 pointer-events-none hidden md:block">
          <MandalaGraphic
            className="w-[460px] h-[460px] lg:w-[560px] lg:h-[560px]"
            opacity={0.18}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm bg-ivory/10 border border-gold/40 backdrop-blur-xs text-xs uppercase tracking-[0.2em] text-sandstone mb-6">
              <Compass className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>{SITE_CONFIG.coverageLine}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-ivory leading-[1.08] tracking-tight">
              Where Ancient Vastu Wisdom Meets Contemporary Living
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-ivory/85 leading-relaxed max-w-2xl">
              Thoughtful Vastu consultancy for residential, commercial and industrial spaces,
              integrating traditional principles with architectural understanding and modern
              requirements.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button to="/contact" variant="gold" className="px-7 py-3.5 text-sm sm:text-base">
                <span>Book a Vastu Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button
                to="/approach"
                variant="outline"
                className="px-7 py-3.5 text-sm sm:text-base border-ivory/40 text-ivory hover:bg-ivory/10 hover:border-gold"
              >
                Explore Our Approach
              </Button>
            </div>

            <div className="mt-10 pt-6 border-t border-ivory/15 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs sm:text-sm text-sandstone/90">
              <span>{SITE_CONFIG.primaryAssociation}</span>
              <span className="hidden sm:inline text-gold">&bull;</span>
              <span>{SITE_CONFIG.positioning}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT VASTUSUTRA (EDITORIAL) */}
      <section className="py-20 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            <div className="lg:col-span-6 relative">
              <div className="aspect-[4/3] rounded-sm overflow-hidden border border-sandstone shadow-sm">
                <img
                  src="/images/about-architecture.jpg"
                  alt="Carved sandstone jaali screen casting warm sunlight patterns across travertine flooring"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 bg-white border border-sandstone p-5 rounded-sm shadow-sm max-w-xs">
                <p className="font-serif text-lg italic text-navy leading-snug">
                  &ldquo;{SITE_CONFIG.identityLine}&rdquo;
                </p>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-earth font-semibold">
                  VastuSutra Philosophy
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="About VastuSutra"
                title="Bringing Harmony to the Spaces We Create and Inhabit."
                subtitle="VastuSutra Consultants is an independent Vastu Shastra consultancy—never a product-selling or superstition-based organisation. Every property is distinct, and guidance must reflect its actual layout, orientation, and purpose."
              />

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-charcoal">
                {[
                  'Understanding spatial orientation',
                  'Applying traditional Vastu principles',
                  'Considering architectural layouts & function',
                  'Understanding directional relationships',
                  'Integrating natural elements',
                  'Practical, property-specific guidance',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/about" variant="secondary">
                  Read Our Philosophy
                </Button>
                <WhatsAppButton label="Speak with Our Team" variant="outline" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="py-20 sm:py-24 bg-ivory-soft border-y border-sandstone/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Consultancy Services"
              title="Comprehensive Vastu Guidance for Every Built Environment"
              subtitle="From pre-purchase plot evaluation to residential, commercial, industrial, and international online floor-plan assessments."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-earth transition-colors shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} compact />
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR EXPERTS */}
      <section className="py-20 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Leadership & Advisory Team"
              title="Experience Rooted in Practice & Engineering Discipline"
              subtitle="Each member of VastuSutra Consultants contributes distinct expertise—from four decades of traditional Vastu consultancy to on-site coordination and technical engineering analysis."
            />
            <Link
              to="/experts"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-earth transition-colors shrink-0"
            >
              <span>Meet All Experts</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {EXPERTS.map((expert) => (
              <ExpertCard key={expert.slug} expert={expert} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIX-STAGE APPROACH PREVIEW */}
      <section className="py-20 sm:py-24 bg-charcoal text-ivory relative overflow-hidden">
        <div className="absolute -left-24 top-1/2 -translate-y-1/2 pointer-events-none opacity-40 hidden lg:block">
          <MandalaGraphic className="w-[420px] h-[420px]" opacity={0.1} animate={false} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Methodology"
            title="Understanding Spaces. Evaluating Directions. Providing Thoughtful Guidance."
            subtitle="A transparent six-stage consultancy process that clearly distinguishes traditional Vastu principles from architectural and engineering observations."
            light
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPROACH_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="p-6 rounded-sm bg-white/5 border border-sandstone/20 hover:border-gold/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-serif text-3xl text-gold font-medium">
                    {stage.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-sandstone/80">
                    Stage {stage.number}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-ivory font-medium">
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs text-sandstone font-medium">
                  {stage.subtitle}
                </p>
                <p className="mt-3 text-sm text-ivory/75 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button to="/approach" variant="gold">
              <span>Explore Interactive Methodology</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button
              to="/global-vastu"
              variant="outline"
              className="border-ivory/35 text-ivory hover:bg-ivory/10"
            >
              <Globe2 className="w-4 h-4" aria-hidden="true" />
              <span>Global Vastu Advisory</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="py-20 sm:py-24 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Clarity on the Consultation Process"
            subtitle="Straightforward answers regarding online consultations, required floor plans, site visits, and international properties."
            align="center"
            className="mb-12"
          />

          <Accordion items={FAQS} />
        </div>
      </section>

      {/* 7. FINAL CTA BANNER */}
      <CtaBanner
        title="Ready to Evaluate Your Space with Clarity?"
        description="Submit your floor plan for an Online Vastu Consultation or connect with our team on WhatsApp to discuss your residential, commercial, or industrial property."
      />
    </PageLayout>
  )
}
