import { PageLayout } from '../components/layout/PageLayout'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SITE_CONFIG } from '../config/site'

export function PrivacyPolicyPage() {
  return (
    <PageLayout
      title="Privacy Policy | VastuSutra Consultants"
      description="Privacy Policy for VastuSutra Consultants regarding consultation enquiries, floor-plan submissions, and client confidentiality."
      canonicalPath="/privacy-policy"
    >
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-charcoal-muted leading-relaxed">
          <SectionHeading
            as="h1"
            eyebrow="Legal"
            title="Privacy Policy"
            subtitle="Draft policy template — update with verified legal contact details prior to public launch."
          />

          <p>
            {SITE_CONFIG.brandName} respects your privacy and handles all personal details and
            architectural floor plans shared during consultation enquiries with strict
            confidentiality.
          </p>

          <h2 className="font-serif text-2xl font-medium text-charcoal pt-2">
            1. Information We Collect
          </h2>
          <p>
            When you submit an enquiry, we collect your name, contact number, email address,
            property location, property category, and any floor-plan files (PDF, JPG, PNG) you
            voluntarily provide for Vastu assessment.
          </p>

          <h2 className="font-serif text-2xl font-medium text-charcoal pt-2">
            2. How Information Is Used
          </h2>
          <p>
            Submitted drawings and contact details are used solely to review your property,
            coordinate your consultation, and prepare your Vastu report. Floor plans are never
            published or shared externally without explicit client permission.
          </p>

          <h2 className="font-serif text-2xl font-medium text-charcoal pt-2">
            3. Contact for Privacy Requests
          </h2>
          <p>
            For questions or deletion requests, please contact us at{' '}
            <span className="text-navy font-medium">{SITE_CONFIG.contact.email}</span>.
          </p>
        </div>
      </section>
    </PageLayout>
  )
}
