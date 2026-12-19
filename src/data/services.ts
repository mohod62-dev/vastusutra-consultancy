export interface ServiceItem {
  id: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  image: string
  imageAlt: string
  scope: string[]
  whatsappServiceName: string
  ctaLabel?: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    title: 'Residential Vastu Consultancy',
    shortTitle: 'Residential Vastu',
    tagline: 'Thoughtful spatial harmony for homes at every stage.',
    description:
      'Comprehensive directional and layout evaluation for new builds and existing residences, tailored to your property’s actual geometry, natural light, and daily living needs.',
    image: '/images/residential-vastu.jpg',
    imageAlt: 'Contemporary Indian residence with natural sandstone, timber louvers, and landscaped courtyard',
    scope: [
      'Independent houses',
      'Apartments and flats',
      'Villas and bungalows',
      'New construction planning',
      'Existing properties',
      'Floor-plan assessment',
      'Room placement and spatial evaluation',
    ],
    whatsappServiceName: 'Residential Vastu Consultancy',
  },
  {
    id: 'commercial',
    title: 'Commercial Vastu Consultancy',
    shortTitle: 'Commercial Vastu',
    tagline: 'Aligned environments for workplaces and customer-facing spaces.',
    description:
      'Structured Vastu evaluation for offices, retail environments, and commercial buildings, respecting operational flow, architectural constraints, and directional balance.',
    image: '/images/commercial-vastu.jpg',
    imageAlt: 'Modern Indian corporate office interior with warm oak, sandstone walls, and natural daylight',
    scope: [
      'Offices',
      'Shops and showrooms',
      'Commercial complexes',
      'Corporate workplaces',
      'Business establishments',
    ],
    whatsappServiceName: 'Commercial Vastu Consultancy',
  },
  {
    id: 'industrial',
    title: 'Industrial Vastu Consultancy',
    shortTitle: 'Industrial Vastu',
    tagline: 'Spatial and directional planning for production and logistics.',
    description:
      'Systematic layout assessment for industrial plots, manufacturing units, and warehouses, considering machinery zoning, raw-material movement, utilities, and site orientation.',
    image: '/images/about-architecture.jpg',
    imageAlt: 'Architectural stone and timber structure illustrating spatial proportion and natural light',
    scope: [
      'Factories',
      'Manufacturing facilities',
      'Industrial plots',
      'Warehouses',
      'Workshops',
      'Production facilities',
    ],
    whatsappServiceName: 'Industrial Vastu Consultancy',
  },
  {
    id: 'plot-selection',
    title: 'Plot Selection & Evaluation',
    shortTitle: 'Plot Selection',
    tagline: 'Informed land assessment before you commit or design.',
    description:
      'Pre-purchase and pre-design evaluation of land parcels, examining directional alignment, geometry, surrounding context, and road relationships.',
    image: '/images/hero-courtyard.jpg',
    imageAlt: 'Open courtyard architecture demonstrating site orientation and natural ventilation',
    scope: [
      'Plot orientation',
      'Shape and dimensions',
      'Surrounding conditions',
      'Road relationships',
      'Suitability assessment',
    ],
    whatsappServiceName: 'Plot Selection & Evaluation',
  },
  {
    id: 'online-vastu',
    title: 'Online Vastu Consultancy',
    shortTitle: 'Online Vastu',
    tagline: 'Remote floor-plan assessment across India and international time zones.',
    description:
      'Our structured seven-stage remote consultation process enables thorough directional analysis and professional reporting without requiring physical travel.',
    image: '/images/floorplan-analysis.jpg',
    imageAlt: 'Architectural floor plan on ivory drafting paper with brass compass dividers and scale ruler',
    scope: [
      'Digital floor-plan review',
      'True-North directional mapping',
      'Video/call consultation & walkthrough',
      'Structured written Vastu report',
      'Available across India & globally',
    ],
    whatsappServiceName: 'Online Vastu Consultancy',
    ctaLabel: 'Submit Your Floor Plan',
  },
  {
    id: 'personal-consultation',
    title: 'Personal Consultation',
    shortTitle: 'Personal Consultation',
    tagline: 'One-on-one advisory for planning, construction, and spatial decisions.',
    description:
      'Focused advisory sessions related to property planning, upcoming construction, renovation layouts, and spatial arrangements—conducted in English or Hindi.',
    image: '/images/about-architecture.jpg',
    imageAlt: 'Quiet sunlit architectural threshold with carved sandstone jaali',
    scope: [
      'Property planning discussions',
      'Pre-construction layout review',
      'Spatial arrangement guidance',
      'English and Hindi sessions',
    ],
    whatsappServiceName: 'Personal Vastu Consultation',
  },
]

export const ONLINE_PROCESS_STEPS = [
  {
    step: 1,
    title: 'Submit an Enquiry',
    description: 'Share your property category, location, and consultation requirements via our form or WhatsApp.',
  },
  {
    step: 2,
    title: 'Share Floor Plan & Property Details',
    description: 'Provide your architectural floor plan (PDF/JPG/PNG) along with directional bearing or Google Maps pin.',
  },
  {
    step: 3,
    title: 'Consultancy Review',
    description: 'Our team reviews the submitted drawings, scale, room functions, and site context for completeness.',
  },
  {
    step: 4,
    title: 'Directional & Spatial Assessment',
    description: 'Detailed Vastu Purusha Mandala overlay and directional zoning analysis is undertaken.',
  },
  {
    step: 5,
    title: 'Consultation & Discussion',
    description: 'A scheduled discussion is arranged in English or Hindi to walk through observations and context.',
  },
  {
    step: 6,
    title: 'Structured Vastu Report',
    description: 'A clear, documented Vastu report with prioritised spatial observations and recommendations is prepared.',
  },
  {
    step: 7,
    title: 'Explanation of Recommendations',
    description: 'Every recommendation is explained practically so you and your architect can implement with clarity.',
  },
]
