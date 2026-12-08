export interface ServiceLocation {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  residentialAvailability: string;
  commercialAvailability: string;
  highlights: string[];
}

export const locationsData: ServiceLocation[] = [
  {
    id: 'nashik',
    name: 'Nashik',
    subtitle: 'Primary Service Area',
    description:
      'We undertake residential, villa, bungalow, and commercial construction projects across Nashik city and its expanding residential and commercial corridors.',
    residentialAvailability:
      'Independent houses, custom villas, bungalows, and multi-storey residential buildings.',
    commercialAvailability:
      'Commercial buildings, office floors, retail spaces, and civil construction works.',
    highlights: [
      'Urban & developing residential zones',
      'Commercial main-road & mixed-use plots',
      'Direct site visits and local coordination',
    ],
  },
  {
    id: 'igatpuri',
    name: 'Igatpuri',
    subtitle: 'Villas, Bungalows & Civil Works',
    description:
      'Serving Igatpuri and surrounding areas for residential bungalows, weekend villas, and civil construction projects, subject to site feasibility and project scope.',
    residentialAvailability:
      'Custom villas, weekend bungalows, and independent residential homes.',
    commercialAvailability:
      'Hospitality-oriented civil structures and commercial building works based on project requirements.',
    highlights: [
      'Hillside & monsoon-conscious construction practices',
      'Site development & retaining wall civil works',
      'Waterproofing & weather-resistant exterior execution',
    ],
  },
  {
    id: 'dindori',
    name: 'Dindori',
    subtitle: 'Residential & Commercial Construction',
    description:
      'Providing construction services in Dindori for landowners, families, and business owners planning residential or commercial structures.',
    residentialAvailability:
      'Independent houses, bungalows, and residential building projects.',
    commercialAvailability:
      'Commercial buildings, utility structures, and civil works.',
    highlights: [
      'Practical construction planning for local plots',
      'Compound walls, foundations, and structural execution',
      'Clear communication from site visit to handover',
    ],
  },
  {
    id: 'nearby-nashik',
    name: 'Nearby Nashik Locations (Approx. 30 km Radius)',
    subtitle: 'Extended Service Coverage',
    description:
      'We also consider residential and commercial construction projects in towns and locations within approximately 30 km of Nashik, depending on project scope and feasibility.',
    residentialAvailability:
      'Villas, bungalows, and independent residential construction.',
    commercialAvailability:
      'Commercial buildings, floors, and standalone civil works.',
    highlights: [
      'Feasibility assessment during initial site discussion',
      'Material & site coordination tailored to location',
      'Consistent quality standards across all sites',
    ],
  },
];
