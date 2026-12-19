export interface NavItem {
  label: string
  path: string
}

export const SITE_CONFIG = {
  brandName: 'VastuSutra Consultants',
  shortName: 'VastuSutra',
  identityLine: 'Harmony Between Space, Nature & Life.',
  positioning: 'Ancient Vastu Wisdom. Contemporary Understanding. Global Perspectives.',
  primaryAssociation: 'Guided by Prof. Er. Dr. Baba Bhende',
  coverageLine: 'Nagpur, India | Online Consultations | Global Reach',
  footerLine: 'VastuSutra Consultants – Thoughtful Guidance for Harmonious Spaces.',
  logoPath: '/assets/vastusutra-logo.jpg',
  domain: 'https://vastusutraconsultants.com', // PLACEHOLDER: Update with production domain

  contact: {
    // PLACEHOLDER VALUES: Replace with verified official details before launch
    whatsappNumber: '910000000000', // Digits only with country code for wa.me links
    whatsappDisplay: '+91 00000 00000 (Placeholder)',
    phoneDisplay: '+91 00000 00000 (Placeholder)',
    phoneHref: 'tel:+910000000000',
    email: 'consult@vastusutraconsultants.example', // PLACEHOLDER
    officeLocation: 'Nagpur, Maharashtra, India (Full street address pending)',
    isPlaceholder: true,
  },

  consultation: {
    fees: 'Contact for Fees',
    languages: ['English', 'Hindi'],
    babaBhendeTimings: '9:30 AM to 8:00 PM (IST)',
    timingsNote:
      'Consultation timings of 9:30 AM to 8:00 PM apply specifically to Prof. Er. Dr. Baba Bhende. Other team members schedule by prior appointment.',
  },

  formIntegration: {
    // Set to a real endpoint (e.g., Formspree, Resend proxy, or custom API) when backend credentials are provided
    endpointUrl: '',
    isConfigured: false,
  },

  socialLinks: [
    { label: 'LinkedIn', href: '#social-linkedin-placeholder', placeholder: true },
    { label: 'Instagram', href: '#social-instagram-placeholder', placeholder: true },
    { label: 'YouTube', href: '#social-youtube-placeholder', placeholder: true },
  ],
} as const

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Our Experts', path: '/experts' },
  { label: 'Services', path: '/services' },
  { label: 'Our Approach', path: '/approach' },
  { label: 'Global Vastu', path: '/global-vastu' },
  { label: 'Knowledge Centre', path: '/knowledge-centre' },
  { label: 'Contact', path: '/contact' },
]

export function buildWhatsAppUrl(serviceName?: string, customNote?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`
  const defaultMsg = serviceName
    ? `Hello VastuSutra Consultants, I would like to enquire about ${serviceName}. Please guide me regarding the consultation process.`
    : 'Hello VastuSutra Consultants, I would like to enquire about a Vastu consultation. Please guide me regarding the process.'
  const text = customNote ? `${defaultMsg} ${customNote}` : defaultMsg
  return `${base}?text=${encodeURIComponent(text)}`
}
