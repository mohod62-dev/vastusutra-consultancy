export type ArticleCategory =
  | 'Fundamentals of Vastu Shastra'
  | 'Vastu Purusha Mandala'
  | 'Directions and their significance'
  | 'Residential Vastu'
  | 'Commercial Vastu'
  | 'Industrial Vastu'
  | 'Vastu and architecture'
  | 'Books and publications'

export interface ArticleSection {
  id: string
  heading: string
  paragraphs: string[]
}

export interface KnowledgeArticle {
  slug: string
  title: string
  category: ArticleCategory
  author: string
  readingTime: string
  publishedLabel: string
  featuredImage: string
  featuredImageAlt: string
  excerpt: string
  sections: ArticleSection[]
}

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Fundamentals of Vastu Shastra',
  'Vastu Purusha Mandala',
  'Directions and their significance',
  'Residential Vastu',
  'Commercial Vastu',
  'Industrial Vastu',
  'Vastu and architecture',
  'Books and publications',
]

export const ARTICLES: KnowledgeArticle[] = [
  {
    slug: 'understanding-vastu-shastra-in-contemporary-architecture',
    title: 'Understanding Vastu Shastra in Contemporary Architecture',
    category: 'Vastu and architecture',
    author: 'VastuSutra Editorial Team',
    readingTime: '5 min read',
    publishedLabel: 'Editorial Guide',
    featuredImage: '/images/hero-courtyard.jpg',
    featuredImageAlt: 'Contemporary Indian courtyard residence bathed in morning light',
    excerpt:
      'How traditional Indian spatial wisdom and modern architectural design complement one another when approached with clarity rather than superstition.',
    sections: [
      {
        id: 'beyond-myths',
        heading: 'Moving Beyond Superstition and Fear',
        paragraphs: [
          'Traditional Vastu Shastra evolved as a comprehensive architectural and environmental framework for siting, orienting, and proportioning built spaces. Over time, however, commercialised interpretations have often reduced it to rigid rules or fear-based prescriptions.',
          'At VastuSutra Consultants, we approach Vastu as a thoughtful consultancy discipline. Rather than treating every building with a one-size-fits-all checklist, we examine how a specific structure relates to its directional axes, natural light, ventilation, and human activity.',
        ],
      },
      {
        id: 'dialogue-with-architecture',
        heading: 'A Constructive Dialogue with Architects',
        paragraphs: [
          'Good Vastu guidance never works against sound structural engineering or climatic design. In fact, many traditional principles—such as welcoming morning Eastern sunlight, moderating harsh Western afternoon heat, and keeping a calm central core—align naturally with passive architectural sensibilities.',
          'When consulted early at the schematic stage, Vastu and architectural planning reinforce each other seamlessly. For existing properties, practical spatial adjustments can often be explored without unnecessary structural demolition.',
        ],
      },
    ],
  },
  {
    slug: 'vastu-purusha-mandala-spatial-grid',
    title: 'The Vastu Purusha Mandala: Geometry, Proportion & Spatial Order',
    category: 'Vastu Purusha Mandala',
    author: 'VastuSutra Editorial Team',
    readingTime: '6 min read',
    publishedLabel: 'Foundational Concept',
    featuredImage: '/images/floorplan-analysis.jpg',
    featuredImageAlt: 'Architectural floor plan with geometric compass lines and brass dividers',
    excerpt:
      'An introduction to the classical geometric grid used in Vastu Shastra to map directions, zones, and the central Brahmasthan of a property.',
    sections: [
      {
        id: 'what-is-mandala',
        heading: 'What Is the Vastu Purusha Mandala?',
        paragraphs: [
          'The Vastu Purusha Mandala is a traditional geometric diagram—commonly organised as an 8×8 (64-pad) or 9×9 (81-pad) square grid—oriented to the cardinal and ordinal directions. It serves as a conceptual map for understanding how different zones of a site or building relate to one another.',
          'At the centre of the grid lies the Brahmasthan, traditionally kept open, uncluttered, and breathable—much like the open-to-sky courtyard in classical Indian residential architecture.',
        ],
      },
      {
        id: 'applying-to-modern-plans',
        heading: 'Applying the Grid to Modern Floor Plans',
        paragraphs: [
          'Contemporary apartments, villas, and commercial offices rarely sit on perfect squares aligned cleanly to True North. Accurate assessment therefore requires establishing the true directional bearing of the building first, before overlaying the proportional grid onto the scaled floor plan.',
          'This disciplined mapping prevents misreading a diagonal or rotated apartment plan and ensures that recommendations reflect the property’s actual orientation.',
        ],
      },
    ],
  },
  {
    slug: 'eight-directions-and-five-elements',
    title: 'The Eight Directions and Five Elements in Spatial Planning',
    category: 'Directions and their significance',
    author: 'VastuSutra Editorial Team',
    readingTime: '5 min read',
    publishedLabel: 'Spatial Principles',
    featuredImage: '/images/about-architecture.jpg',
    featuredImageAlt: 'Carved sandstone jaali screen filtering warm morning sunlight',
    excerpt:
      'Understanding how North, North-East, East, South-East, South, South-West, West, and North-West relate to natural elements and room functions.',
    sections: [
      {
        id: 'cardinal-and-ordinal',
        heading: 'Cardinal and Ordinal Zones',
        paragraphs: [
          'Vastu Shastra considers four cardinal directions (North, East, South, West) and four ordinal corners (North-East, South-East, South-West, North-West), along with the central zone. Each zone is traditionally associated with distinct qualities of light, thermal load, and elemental balance.',
          'For example, the North-East is traditionally valued for openness and gentle morning light, while the South-East is associated with fire and kitchen or electrical functions, and the South-West with stability and groundedness.',
        ],
      },
      {
        id: 'context-matters',
        heading: 'Why Local Context Always Matters',
        paragraphs: [
          'While directional principles offer a structured starting point, every property must be evaluated in its real-world context—including plot shape, road access, neighbouring structures, and climate.',
        ],
      },
    ],
  },
  {
    slug: 'preparing-for-an-online-vastu-consultation',
    title: 'How to Prepare Your Floor Plan for an Online Vastu Consultation',
    category: 'Residential Vastu',
    author: 'Satish Mohod',
    readingTime: '4 min read',
    publishedLabel: 'Client Guide',
    featuredImage: '/images/residential-vastu.jpg',
    featuredImageAlt: 'Contemporary Indian villa exterior at golden hour',
    excerpt:
      'A practical checklist of drawings, directional bearings, and property details that enable accurate remote Vastu assessment anywhere in the world.',
    sections: [
      {
        id: 'accurate-floor-plan',
        heading: '1. Provide a Clear, Scaled Floor Plan',
        paragraphs: [
          'A legible architectural CAD drawing, PDF, or clear high-resolution image of your floor plan is the primary requirement. Ensure room labels, doors, windows, kitchen stove/sink locations, and toilets are clearly marked.',
        ],
      },
      {
        id: 'directional-reference',
        heading: '2. Confirm True North Orientation',
        paragraphs: [
          'Developer brochures sometimes place a generic North arrow upward on the page rather than reflecting the true compass bearing. Sharing a Google Maps location pin or exact compass reading helps us establish True North accurately.',
        ],
      },
    ],
  },
  {
    slug: 'commercial-and-industrial-vastu-considerations',
    title: 'Key Spatial Considerations in Commercial & Industrial Vastu',
    category: 'Commercial Vastu',
    author: 'VastuSutra Editorial Team',
    readingTime: '5 min read',
    publishedLabel: 'Commercial & Industrial',
    featuredImage: '/images/commercial-vastu.jpg',
    featuredImageAlt: 'Modern corporate workspace with warm timber and natural daylight',
    excerpt:
      'How directional zoning, circulation, utilities, and leadership areas are evaluated in offices, retail spaces, and manufacturing facilities.',
    sections: [
      {
        id: 'operational-flow',
        heading: 'Balancing Operational Flow with Directional Zoning',
        paragraphs: [
          'Commercial and industrial properties have very different functional demands compared to residences. Material movement, loading bays, electrical transformers, server rooms, client reception, and administrative cabins must all work together efficiently.',
          'Our assessments combine traditional Vastu zoning with practical engineering observation so recommendations support clarity of operations without disrupting safety or workflow.',
        ],
      },
    ],
  },
  {
    slug: 'books-and-educational-resources-vastusutra',
    title: 'Books & Educational Resources by VastuSutra',
    category: 'Books and publications',
    author: 'Gaurav Bhende',
    readingTime: '3 min read',
    publishedLabel: 'Publications',
    featuredImage: '/images/about-architecture.jpg',
    featuredImageAlt: 'Architectural stone and wood detail representing timeless study',
    excerpt:
      'Information regarding educational Vastu Shastra books and reference materials coordinated through VastuSutra Consultants.',
    sections: [
      {
        id: 'educational-approach',
        heading: 'Structured Learning Without Sensationalism',
        paragraphs: [
          'Prof. Er. Dr. Baba Bhende is an author and senior Vastu Shastra consultant with over four decades of experience. Educational resources and Vastu-related materials at VastuSutra are coordinated by Gaurav Bhende.',
          'To enquire about available books or educational materials, please reach out via our Contact page or WhatsApp.',
        ],
      },
    ],
  },
]
