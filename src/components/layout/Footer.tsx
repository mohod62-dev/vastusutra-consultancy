import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import { NAV_ITEMS, SITE_CONFIG, buildWhatsAppUrl } from '../../config/site'
import { SERVICES } from '../../data/services'
import { EXPERTS } from '../../data/experts'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-ivory border-t border-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 bg-ivory px-3.5 py-2 rounded-sm">
              <img
                src={SITE_CONFIG.logoPath}
                alt="VastuSutra Consultants Logo"
                className="h-12 w-auto object-contain"
              />
              <div className="leading-tight">
                <span className="font-serif text-lg font-semibold text-navy block">
                  VastuSutra
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-earth font-medium">
                  Consultants
                </span>
              </div>
            </Link>

            <p className="text-sm text-ivory/80 leading-relaxed max-w-sm">
              {SITE_CONFIG.identityLine} Traditional Vastu Shastra wisdom presented through a
              contemporary, architectural, and thoughtful consultancy approach.
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-sandstone font-medium">
              {SITE_CONFIG.primaryAssociation}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-sandstone mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-ivory/75 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/projects"
                  className="text-ivory/75 hover:text-gold transition-colors"
                >
                  Projects &amp; Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Team */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-serif text-lg font-medium text-sandstone mb-4">
                Consultancy Services
              </h3>
              <ul className="space-y-2 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/services#${service.id}`}
                      className="text-ivory/75 hover:text-gold transition-colors"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-medium text-sandstone mb-3">
                Our Experts
              </h3>
              <ul className="space-y-2 text-sm">
                {EXPERTS.map((expert) => (
                  <li key={expert.slug}>
                    <Link
                      to={`/experts/${expert.slug}`}
                      className="text-ivory/75 hover:text-gold transition-colors"
                    >
                      {expert.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-medium text-sandstone mb-4">
              Contact &amp; Enquiries
            </h3>
            <ul className="space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.officeLocation}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="break-all">{SITE_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Prof. Dr. Baba Bhende: {SITE_CONFIG.consultation.babaBhendeTimings}
                </span>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-sage text-white text-xs font-medium hover:bg-sage-dark transition-colors border border-gold/30"
              >
                WhatsApp Consultation Enquiry
              </a>
            </div>

            <div className="pt-2 flex flex-wrap gap-3 text-xs text-ivory/60">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="hover:text-gold transition-colors underline underline-offset-4"
                >
                  {social.label} (Placeholder)
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-8 border-t border-ivory/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/65">
          <p className="text-center sm:text-left font-medium text-sandstone/90">
            {SITE_CONFIG.footerLine}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/privacy-policy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gold transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>&copy; {currentYear} VastuSutra Consultants. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
