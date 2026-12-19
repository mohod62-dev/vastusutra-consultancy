import { Clock, Globe2, Mail, MapPin, Phone, MessageSquare } from 'lucide-react'
import { PageLayout } from '../components/layout/PageLayout'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ConsultationForm } from '../components/sections/ConsultationForm'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { SITE_CONFIG } from '../config/site'

export function ContactPage() {
  return (
    <PageLayout
      title="Contact & Book a Consultation | VastuSutra Consultants"
      description="Book a Residential, Commercial, Industrial, or Online Vastu Consultation with VastuSutra Consultants. Submit your floor plan or enquire via WhatsApp."
      canonicalPath="/contact"
    >
      <section className="bg-ivory-soft border-b border-sandstone py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Contact & Consultation"
            title="Book a Vastu Consultation"
            subtitle="Submit your property details and floor plan below, or connect directly via WhatsApp. We advise clients in Nagpur, across India, and internationally."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Consultation Info & Quick WhatsApp */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-sandstone rounded-sm p-6 sm:p-7 space-y-5">
              <h2 className="font-serif text-2xl font-medium text-navy">
                Direct Contact Details
              </h2>

              <ul className="space-y-4 text-sm text-charcoal-muted">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <strong className="block text-charcoal font-semibold">Location</strong>
                    <span>{SITE_CONFIG.contact.officeLocation}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <strong className="block text-charcoal font-semibold">Phone / WhatsApp</strong>
                    <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <strong className="block text-charcoal font-semibold">Email</strong>
                    <span className="break-all">{SITE_CONFIG.contact.email}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <strong className="block text-charcoal font-semibold">
                      Prof. Er. Dr. Baba Bhende’s Consultation Timings
                    </strong>
                    <span>{SITE_CONFIG.consultation.babaBhendeTimings}</span>
                    <p className="mt-1 text-xs text-charcoal-muted">
                      {SITE_CONFIG.consultation.timingsNote}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <strong className="block text-charcoal font-semibold">
                      Consultation Languages
                    </strong>
                    <span>{SITE_CONFIG.consultation.languages.join(' & ')}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Globe2 className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <strong className="block text-charcoal font-semibold">
                      Consultation Fees
                    </strong>
                    <span>{SITE_CONFIG.consultation.fees}</span>
                  </div>
                </li>
              </ul>

              <div className="pt-4 border-t border-sandstone/70 space-y-3">
                <p className="text-xs uppercase tracking-[0.16em] text-earth font-semibold">
                  Quick WhatsApp Enquiries
                </p>
                <div className="flex flex-col gap-2.5">
                  <WhatsAppButton
                    serviceName="Residential Vastu Consultancy"
                    label="Enquire: Residential Vastu"
                    variant="solid"
                    className="justify-start"
                  />
                  <WhatsAppButton
                    serviceName="Online Vastu Consultancy"
                    label="Enquire: Online Floor-Plan Review"
                    variant="outline"
                    className="justify-start"
                  />
                  <WhatsAppButton
                    serviceName="Commercial or Industrial Vastu Consultancy"
                    label="Enquire: Commercial / Industrial"
                    variant="subtle"
                    className="justify-start"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Right: Full Enquiry Form */}
          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
