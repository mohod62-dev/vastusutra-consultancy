import { ArrowRight, Check } from 'lucide-react'
import { PageLayout } from '../components/layout/PageLayout'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { CtaBanner } from '../components/sections/CtaBanner'
import { ONLINE_PROCESS_STEPS, SERVICES } from '../data/services'

export function ServicesPage() {
  return (
    <PageLayout
      title="Services | Residential, Commercial, Industrial & Online Vastu Consultancy"
      description="Explore VastuSutra Consultants services: Residential Vastu, Commercial Vastu, Industrial Vastu, Plot Selection & Evaluation, Online Vastu Consultancy, and Personal Consultation."
      canonicalPath="/services"
    >
      <section className="bg-ivory-soft border-b border-sandstone py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Our Services"
            title="Tailored Vastu Consultancy for Every Stage of a Property"
            subtitle="We provide structured, property-specific evaluations across residential, commercial, industrial, and land parcels—without making exaggerated claims or selling commercial remedies."
          />
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {SERVICES.map((service, index) => {
            const isReversed = index % 2 === 1
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28 bg-white border border-sandstone rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-sandstone-light overflow-hidden ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
                  <span className="text-xs uppercase tracking-[0.18em] text-earth font-semibold">
                    {service.tagline}
                  </span>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base text-charcoal-muted leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-charcoal border-t border-sandstone/70 pt-5">
                    {service.scope.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Button to="/contact" variant="primary">
                      <span>{service.ctaLabel ?? 'Book This Service'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Button>
                    <WhatsAppButton
                      serviceName={service.whatsappServiceName}
                      variant="outline"
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Featured 7-Step Online Vastu Consultation Process */}
      <section className="py-16 sm:py-20 bg-ivory-soft border-t border-sandstone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Online Vastu Consultancy Process"
              title="Seven Structured Steps from Enquiry to Report"
              subtitle="Designed for clients across India and worldwide who want rigorous floor-plan analysis and direct consultation without travel delays."
            />
            <Button to="/contact" variant="gold" className="shrink-0">
              <span>Submit Your Floor Plan</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ONLINE_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 bg-white border border-sandstone rounded-sm flex flex-col"
              >
                <span className="font-serif text-3xl text-gold font-medium">
                  0{item.step}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to Submit Your Floor Plan?"
        description="Upload your architectural drawing (PDF, JPG, or PNG) via our consultation form or start a WhatsApp conversation."
        serviceName="Online Vastu Consultancy"
      />
    </PageLayout>
  )
}
