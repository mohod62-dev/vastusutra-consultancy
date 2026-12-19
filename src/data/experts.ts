export interface ExpertProfile {
  slug: string
  name: string
  initials: string
  designation: string
  positioning: string
  experienceBadge: string
  timings?: string
  summary: string
  highlights: string[]
  responsibilitiesHeading: string
  biography: string[]
  photoUrl?: string
  photoPlaceholderNote: string
}

export const EXPERTS: ExpertProfile[] = [
  {
    slug: 'prof-er-dr-baba-bhende',
    name: 'Prof. Er. Dr. Baba Bhende',
    initials: 'BB',
    designation: 'Senior Vastu Shastra Consultant and Principal Guide',
    positioning:
      'A respected Vastu Shastra consultant and author with more than four decades of experience.',
    experienceBadge: '40+ Years of Consultancy Experience',
    timings: '9:30 AM to 8:00 PM (IST)',
    summary:
      'Principal guide of VastuSutra Consultants, bringing over four decades of dedicated practice across residential, commercial, industrial, and plot evaluations.',
    highlights: [
      '40+ years of Vastu consultancy experience',
      'Residential Vastu',
      'Commercial Vastu',
      'Industrial and business properties',
      'Plot selection and evaluation',
      'Architectural and spatial guidance',
      'Mentorship and guidance to the VastuSutra team',
    ],
    responsibilitiesHeading: 'Areas of Practice & Guidance',
    biography: [
      'Prof. Er. Dr. Baba Bhende serves as the Senior Vastu Shastra Consultant and Principal Guide at VastuSutra Consultants. With more than four decades of hands-on consultancy experience and authorship in the field, his work bridges traditional Indian Vastu Shastra principles with practical architectural and spatial understanding.',
      'Over his career, he has advised on a wide spectrum of properties—from independent residences and apartments to commercial complexes, industrial establishments, and raw land parcels prior to acquisition or design.',
      'At VastuSutra Consultants, Prof. Er. Dr. Baba Bhende provides senior consultation and mentors the consultancy team so that every assessment remains grounded, property-specific, and free from superstition or commercial gimmicks.',
    ],
    photoUrl: '/images/experts/baba-bhende.jpg',
    photoPlaceholderNote: 'Approved professional portrait pending',
  },
  {
    slug: 'gaurav-bhende',
    name: 'Gaurav Bhende',
    initials: 'GB',
    designation: 'Site Visits, Vastu Materials & Books',
    positioning:
      'Coordinating on-site property visits, Vastu-related educational books, and consultancy resources.',
    experienceBadge: 'On-Site Coordination & Publications',
    summary:
      'Leads on-site property visits, Vastu-related materials, books and educational resources, and field coordination supporting consultancy engagements.',
    highlights: [
      'Property site visits',
      'Vastu-related materials',
      'Books and educational resources',
      'On-site coordination',
      'Supporting consultancy activities',
    ],
    responsibilitiesHeading: 'Core Responsibilities',
    biography: [
      'Gaurav Bhende oversees on-site property visits and field coordination for VastuSutra Consultants, ensuring accurate physical observation of site orientation, surroundings, and built conditions.',
      'He manages Vastu-related materials, books, and educational resources, helping clients and readers access structured reference material alongside their consultancy engagements.',
      'Working closely with the senior consultancy team, he coordinates site-level logistics and supports ongoing consultancy activities from initial enquiry through on-site follow-up.',
    ],
    photoUrl: '/images/experts/gaurav-bhende.jpg',
    photoPlaceholderNote: 'Approved professional portrait pending',
  },
  {
    slug: 'satish-mohod',
    name: 'Satish Mohod',
    initials: 'SM',
    designation: 'Vastu Consultancy & Online Advisory',
    positioning:
      'An engineering professional with 38+ years of engineering experience, formerly Deputy Chief Mechanical Engineer with Indian Railways, Government of India.',
    experienceBadge: '38+ Years Engineering Experience',
    summary:
      'Combines over 38 years of engineering discipline—formerly Deputy Chief Mechanical Engineer with Indian Railways, Government of India—with structured online Vastu consultancy and report delivery.',
    highlights: [
      'Engineering and technical experience (38+ years)',
      'Online Vastu consultancy',
      'Digital property assessment',
      'Floor-plan analysis',
      'Client coordination',
      'Preparation and delivery of professional Vastu reports',
      'Integration of engineering-oriented thinking with traditional Vastu principles',
    ],
    responsibilitiesHeading: 'Technical & Advisory Focus',
    biography: [
      'Satish Mohod brings more than 38 years of engineering experience, having served as Deputy Chief Mechanical Engineer with Indian Railways, Government of India. At VastuSutra Consultants, he leads Online Vastu Consultancy and digital property assessment.',
      'His background in structured engineering analysis allows him to examine architectural floor plans, directional bearings, proportions, and spatial layouts with clarity and precision.',
      'He coordinates directly with clients across India and international time zones, preparing and delivering clear, structured Vastu reports that integrate engineering-oriented thinking with traditional Vastu Shastra principles.',
    ],
    photoUrl: '/images/experts/satish-mohod.jpg',
    photoPlaceholderNote: 'Approved professional portrait pending',
  },
]
