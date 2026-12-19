export type ProjectCategory =
  | 'Residential'
  | 'Commercial'
  | 'Industrial'
  | 'Plot Assessment'
  | 'Online Consultation'

export interface ProjectCaseStudy {
  id: string
  title: string
  category: ProjectCategory
  locationLabel: string
  isDemonstration: boolean
  image: string
  imageAlt: string
  assessmentNature: string
  keyObservations: string[]
  recommendations: string[]
  beforeAfterNote: string
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Residential',
  'Commercial',
  'Industrial',
  'Plot Assessment',
  'Online Consultation',
]

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'demo-courtyard-residence',
    title: 'Contemporary Courtyard Residence (Demonstration Layout)',
    category: 'Residential',
    locationLabel: 'Demonstration Case Study – Location Pending Approval',
    isDemonstration: true,
    image: '/images/residential-vastu.jpg',
    imageAlt: 'Demonstration contemporary Indian residence with sandstone and courtyard geometry',
    assessmentNature: 'Pre-construction architectural floor-plan review and directional zoning.',
    keyObservations: [
      'Central courtyard aligns naturally with the Brahmasthan, supporting daylight and cross-ventilation.',
      'Kitchen and primary living zones required clearer directional separation in the initial draft.',
      'North-East verandah openness needed preservation in the landscape plan.',
    ],
    recommendations: [
      'Adjusted kitchen orientation to the South-East zone while maintaining service connectivity.',
      'Kept the central courtyard unobstructed and open-to-sky as a calm spatial anchor.',
      'Aligned main entry threshold with favourable East-North-East frontage.',
    ],
    beforeAfterNote: 'Illustration placeholder: Initial schematic vs. revised Vastu-aligned floor plan.',
  },
  {
    id: 'demo-corporate-studio',
    title: 'Multi-Level Architectural & Corporate Office (Demonstration Layout)',
    category: 'Commercial',
    locationLabel: 'Demonstration Case Study – Location Pending Approval',
    isDemonstration: true,
    image: '/images/commercial-vastu.jpg',
    imageAlt: 'Demonstration modern office interior with oak desks and natural light',
    assessmentNature: 'Existing commercial floor-plan evaluation and workstation zoning.',
    keyObservations: [
      'Reception and visitor waiting area were positioned in a low-light internal corner.',
      'Executive cabins and collaborative studio desks lacked a clear directional hierarchy.',
      'Server and electrical distribution room required safer isolation.',
    ],
    recommendations: [
      'Re-oriented client reception toward the brighter North-East/North frontage.',
      'Allocated South-West zone for senior leadership cabins with calm acoustic separation.',
      'Positioned electrical and mechanical utilities in the South-East utility bay.',
    ],
    beforeAfterNote: 'Illustration placeholder: Workstation and cabin re-zoning diagram.',
  },
  {
    id: 'demo-industrial-unit',
    title: 'Light Manufacturing & Warehouse Facility (Demonstration Layout)',
    category: 'Industrial',
    locationLabel: 'Demonstration Case Study – Location Pending Approval',
    isDemonstration: true,
    image: '/images/about-architecture.jpg',
    imageAlt: 'Demonstration industrial and architectural spatial geometry',
    assessmentNature: 'Industrial plot layout, production flow, and utility placement review.',
    keyObservations: [
      'Heavy machinery bay and raw-material storage overlapped with primary dispatch circulation.',
      'Transformer and backup power enclosure needed clear South-East siting.',
      'Administrative block required separation from high-noise production zones.',
    ],
    recommendations: [
      'Organised heavy equipment along the South and West structural bays.',
      'Designated North-West bay for finished-goods staging and outward dispatch.',
      'Placed administrative offices in the North/East sector with dedicated entry access.',
    ],
    beforeAfterNote: 'Illustration placeholder: Site-level production and dispatch zoning plan.',
  },
  {
    id: 'demo-corner-plot',
    title: 'Suburban Corner Plot Suitability Review (Demonstration Layout)',
    category: 'Plot Assessment',
    locationLabel: 'Demonstration Case Study – Location Pending Approval',
    isDemonstration: true,
    image: '/images/hero-courtyard.jpg',
    imageAlt: 'Demonstration plot orientation and courtyard massing study',
    assessmentNature: 'Pre-acquisition evaluation of plot geometry, road junctions, and solar orientation.',
    keyObservations: [
      'Plot exhibited a slight angular skew relative to True North requiring accurate compass mapping.',
      'Adjacent road levels and drainage slope were evaluated alongside boundary setbacks.',
      'Neighbouring building heights affected morning sunlight on the East edge.',
    ],
    recommendations: [
      'Mapped True North axis on survey drawing before commencing architectural massing.',
      'Recommended deeper setback along the North-East quadrant to preserve light and openness.',
      'Advised on vehicular entry placement relative to corner road visibility and Vastu zones.',
    ],
    beforeAfterNote: 'Illustration placeholder: True-North overlay on site survey drawing.',
  },
  {
    id: 'demo-online-apartment',
    title: 'Urban Apartment Floor-Plan Assessment (Demonstration Layout)',
    category: 'Online Consultation',
    locationLabel: 'Demonstration Case Study – Remote Assessment',
    isDemonstration: true,
    image: '/images/floorplan-analysis.jpg',
    imageAlt: 'Demonstration online floor-plan analysis with compass dividers',
    assessmentNature: 'Remote digital floor-plan evaluation with structured report and video walkthrough.',
    keyObservations: [
      'Client submitted developer brochure plan with approximate North arrow requiring verification.',
      'Structural walls could not be altered, requiring non-structural spatial and usage adjustments.',
      'Balcony, bedroom, and study functions needed practical prioritisation.',
    ],
    recommendations: [
      'Verified True North using building orientation on satellite mapping.',
      'Provided non-invasive furniture orientation and room-usage recommendations.',
      'Delivered a structured PDF report with zone-by-zone notes and video explanation.',
    ],
    beforeAfterNote: 'Illustration placeholder: Digital Vastu grid overlay on apartment plan.',
  },
]
