import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Clock, User } from 'lucide-react'
import { PageLayout } from '../components/layout/PageLayout'
import { Button } from '../components/ui/Button'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { CtaBanner } from '../components/sections/CtaBanner'
import { EXPERTS } from '../data/experts'

export function ExpertDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const expert = EXPERTS.find((e) => e.slug === slug)

  if (!expert) {
    return (
      <PageLayout
        title="Expert Not Found | VastuSutra Consultants"
        description="The requested team profile could not be found."
      >
        <section className="py-24 max-w-3xl mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl text-charcoal">Profile Not Found</h1>
          <p className="mt-4 text-charcoal-muted">
            The requested team profile does not exist.
          </p>
          <div className="mt-8">
            <Button to="/experts" variant="primary">
              View All Experts
            </Button>
          </div>
        </section>
      </PageLayout>
    )
  }

  return (
    <PageLayout
      title={`${expert.name} | VastuSutra Consultants`}
      description={expert.positioning}
      canonicalPath={`/experts/${expert.slug}`}
    >
      <section className="bg-ivory-soft border-b border-sandstone py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/experts"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-earth hover:text-navy mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Our Experts</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              {expert.photoUrl ? (
                <div className="aspect-square rounded-sm overflow-hidden border border-gold/50 bg-white shadow-xs">
                  <img
                    src={expert.photoUrl}
                    alt={`${expert.name} – ${expert.designation}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="aspect-[4/4] rounded-sm bg-gradient-to-br from-sandstone-light via-ivory to-sandstone border border-gold/50 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-28 h-28 rounded-full border-2 border-gold bg-white flex items-center justify-center shadow-xs">
                    <span className="font-serif text-4xl font-semibold text-navy">
                      {expert.initials}
                    </span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-earth font-medium">
                    <User className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                    {expert.photoPlaceholderNote}
                  </span>
                </div>
              )}
            </div>

            <div className="lg:col-span-8">
              <span className="inline-block px-3 py-1 rounded-sm bg-navy text-white text-xs font-medium tracking-wide mb-3">
                {expert.experienceBadge}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-charcoal leading-tight">
                {expert.name}
              </h1>
              <p className="mt-2 text-sm uppercase tracking-[0.16em] text-earth font-semibold">
                {expert.designation}
              </p>
              <p className="mt-5 text-lg text-charcoal-muted leading-relaxed">
                {expert.positioning}
              </p>

              {expert.timings && (
                <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-white border border-sandstone text-sm text-sage font-medium">
                  <Clock className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>Consultation Timings: {expert.timings}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-4">
                <Button to="/contact" variant="primary">
                  Request Consultation
                </Button>
                <WhatsAppButton
                  serviceName={`Consultation enquiry regarding ${expert.name}`}
                  variant="outline"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5 text-charcoal-muted leading-relaxed">
            <h2 className="font-serif text-3xl font-medium text-charcoal">
              Professional Overview
            </h2>
            {expert.biography.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-sandstone rounded-sm p-6 sm:p-7">
              <h2 className="font-serif text-2xl font-medium text-navy mb-4">
                {expert.responsibilitiesHeading}
              </h2>
              <ul className="space-y-3 text-sm text-charcoal">
                {expert.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need Guidance for Your Property?"
        description="Submit your property details or floor plan online and our team will coordinate the appropriate advisory engagement."
      />
    </PageLayout>
  )
}
