import { PageLayout } from '../components/layout/PageLayout'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SITE_CONFIG } from '../config/site'

export function TermsPage() {
  return (
    <PageLayout
      title="Terms & Conditions | VastuSutra Consultants"
      description="Terms and Conditions governing Vastu Shastra advisory services provided by VastuSutra Consultants."
      canonicalPath="/terms"
    >
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-charcoal-muted leading-relaxed">
          <SectionHeading
            as="h1"
            eyebrow="Legal"
            title="Terms & Conditions"
            subtitle="Draft terms template — review and finalise with official business details prior to launch."
          />

          <h2 className="font-serif text-2xl font-medium text-charcoal pt-2">
            1. Nature of Consultancy
          </h2>
          <p>
            {SITE_CONFIG.brandName} provides traditional Vastu Shastra spatial guidance and
            property-specific advisory. Vastu recommendations do not replace licensed structural
            engineering, architectural sign-off, municipal building-code compliance, legal, or
            medical advice.
          </p>

          <h2 className="font-serif text-2xl font-medium text-charcoal pt-2">
            2. Accuracy of Submitted Drawings
          </h2>
          <p>
            Online Vastu assessments rely on the accuracy of floor plans, dimensions, and True
            North orientation supplied by the client. Clients are responsible for verifying any
            proposed modifications with a qualified architect or structural engineer prior to
            construction.
          </p>

          <h2 className="font-serif text-2xl font-medium text-charcoal pt-2">
            3. Consultation Fees &amp; Scheduling
          </h2>
          <p>
            Consultation fees are communicated upon enquiry ({SITE_CONFIG.consultation.fees}).
            Consultations are offered in {SITE_CONFIG.consultation.languages.join(' and ')}.
          </p>
        </div>
      </section>
    </PageLayout>
  )
}
