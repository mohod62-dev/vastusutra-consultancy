export interface ApproachStage {
  number: string
  title: string
  subtitle: string
  description: string
  vastuFocus: string
  architecturalLens: string
}

export const APPROACH_STAGES: ApproachStage[] = [
  {
    number: '01',
    title: 'Understand',
    subtitle: 'Property Context & Client Requirements',
    description:
      'We begin by collecting complete property information—whether it is a raw plot, an under-construction layout, or an occupied home, office, or factory—and understanding how the space is actually used.',
    vastuFocus: 'Identify intended room functions, occupant/operational needs, and site history.',
    architecturalLens: 'Review structural boundaries, building typology, and practical constraints.',
  },
  {
    number: '02',
    title: 'Orient',
    subtitle: 'Establishing Directional Reference',
    description:
      'Accurate directional alignment is the foundation of any meaningful assessment. We establish True North and map the eight cardinal and ordinal directions relative to the property’s actual geometry.',
    vastuFocus: 'Establish precise directional axes (N, NE, E, SE, S, SW, W, NW) and the central Brahmasthan.',
    architecturalLens: 'Verify site bearings, solar path, prevailing wind direction, and road frontage.',
  },
  {
    number: '03',
    title: 'Analyse',
    subtitle: 'Floor Plan & Spatial Arrangement',
    description:
      'Your floor plan is examined in detail—mapping entrances, circulation, proportions, openings, water and utility zones, and the relationship between adjacent spaces.',
    vastuFocus: 'Overlay the Vastu Purusha Mandala grid onto the scaled floor plan.',
    architecturalLens: 'Assess circulation flow, daylighting, ventilation, and structural feasibility.',
  },
  {
    number: '04',
    title: 'Evaluate',
    subtitle: 'Reviewing Against Vastu Principles',
    description:
      'Each zone and functional area is evaluated using traditional Vastu Shastra principles, distinguishing clearly between core spatial alignments and secondary observations.',
    vastuFocus: 'Evaluate directional suitability of rooms, entrances, utilities, and open areas.',
    architecturalLens: 'Separate traditional Vastu observations from engineering and building-code considerations.',
  },
  {
    number: '05',
    title: 'Recommend',
    subtitle: 'Practical, Prioritised Guidance',
    description:
      'Every property has unique constraints. We prepare realistic, property-specific recommendations—prioritised clearly—without advocating unnecessary demolition or commercial product sales.',
    vastuFocus: 'Provide practical spatial adjustments and usage guidance aligned with Vastu principles.',
    architecturalLens: 'Ensure suggestions respect structural integrity, budget, and modern living functionality.',
  },
  {
    number: '06',
    title: 'Report',
    subtitle: 'Structured Report & Walkthrough',
    description:
      'Findings are compiled into a clear, structured professional report and walked through with you—and, where helpful, your architect or project team—in English or Hindi.',
    vastuFocus: 'Document zone-by-zone observations and prioritised Vastu recommendations.',
    architecturalLens: 'Deliver an actionable reference document suitable for architectural coordination.',
  },
]
