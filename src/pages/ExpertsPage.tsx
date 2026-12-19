import { PageLayout } from '../components/layout/PageLayout'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ExpertCard } from '../components/sections/ExpertCard'
import { CtaBanner } from '../components/sections/CtaBanner'
import { EXPERTS } from '../data/experts'
import { SITE_CONFIG } from '../config/site'

export function ExpertsPage() {
  return (
    <PageLayout
      title="Our Experts | VastuSutra Consultants"
      description="Meet the VastuSutra Consultants team: Prof. Er. Dr. Baba Bhende, Gaurav Bhende, and Satish Mohod—combining decades of Vastu practice, site coordination, and engineering discipline."
      canonicalPath="/experts"
    >
      <section className="bg-ivory-soft border-b border-sandstone py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Our Experts"
            title="Leadership, Field Coordination & Technical Advisory"
            subtitle="Each member of VastuSutra Consultants holds a distinct responsibility—ensuring senior traditional guidance, thorough on-site coordination, and engineering-oriented online assessment."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {EXPERTS.map((expert) => (
              <ExpertCard key={expert.slug} expert={expert} />
            ))}
          </div>

          <div className="mt-12 p-6 rounded-sm bg-white border border-sandstone text-sm text-charcoal-muted">
            <strong className="text-navy font-semibold">Consultation Timings &amp; Languages:</strong>{' '}
            {SITE_CONFIG.consultation.timingsNote} Consultations are conducted in{' '}
            {SITE_CONFIG.consultation.languages.join(' and ')}.
          </div>
        </div>
      </section>

      <CtaBanner
        title="Schedule a Consultation with Our Team"
        description="Reach out via our enquiry form or WhatsApp to coordinate an online floor-plan review or property consultation."
      />
    </PageLayout>
  )
}
