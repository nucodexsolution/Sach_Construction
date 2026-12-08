export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  overview: string;
  image: string;
  imageAlt: string;
  includes: string[];
  typicalRequirements: string[];
  considerations: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: 'villa-bungalow',
    slug: 'villa-bungalow-construction',
    title: 'Villa & Bungalow Construction',
    shortTitle: 'Villa & Bungalow',
    shortDescription:
      'Thoughtfully executed residential construction for clients looking to create comfortable, functional and beautifully built homes.',
    overview:
      'We undertake custom villa and bungalow construction across Nashik, Igatpuri, Dindori, and nearby areas. Every home is built with attention to structural soundness, practical space utilization, and clean finishing.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Modern luxury villa exterior with clean architectural lines',
    includes: [
      'Site preparation, excavation, and foundation works',
      'RCC framed structure and masonry execution',
      'Plastering, waterproofing, and exterior facade finishes',
      'Flooring, plumbing, and electrical coordination as per scope',
    ],
    typicalRequirements: [
      'Individual homeowners planning a custom bungalow on a private plot',
      'Families building weekend or retreat villas in Igatpuri or Nashik outskirts',
      'Landowners seeking a reliable contractor for end-to-end civil execution',
    ],
    considerations: [
      'Soil and site topography assessment prior to foundation work',
      'Weather-appropriate waterproofing and exterior material selection',
      'Clear milestone-based execution aligned with agreed drawings',
    ],
  },
  {
    id: 'residential-building',
    slug: 'residential-building-construction',
    title: 'Residential Building Construction',
    shortTitle: 'Residential Buildings',
    shortDescription:
      'Construction solutions for independent houses and residential buildings, with a focus on structural quality and practical execution.',
    overview:
      'From independent multi-storey houses to apartment-style residential buildings, we deliver structured civil construction that prioritizes durability, safety, and timely coordination.',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Contemporary multi-storey residential building facade',
    includes: [
      'Multi-storey RCC structural framing and slab execution',
      'Brickwork, blockwork, and internal/external plastering',
      'Staircase, terrace waterproofing, and common area civil works',
      'Coordination with site engineers and client-appointed consultants',
    ],
    typicalRequirements: [
      'Families constructing multi-generational independent residences',
      'Landowners developing residential apartment or tenement plots',
      'Clients requiring disciplined structural and masonry execution',
    ],
    considerations: [
      'Adherence to structural drawings and reinforcement specifications',
      'Proper curing cycles and material quality checks on site',
      'Efficient site logistics for urban and semi-urban Nashik plots',
    ],
  },
  {
    id: 'commercial-building',
    slug: 'commercial-building-construction',
    title: 'Commercial Building Construction',
    shortTitle: 'Commercial Buildings',
    shortDescription:
      'Construction of commercial spaces and buildings designed to meet functional, structural and business requirements.',
    overview:
      'We execute commercial building projects for business owners and investors in Nashik and surrounding areas, focusing on structural load requirements, practical layouts, and durable finishes.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Modern commercial building exterior with glass and concrete structure',
    includes: [
      'Commercial-grade RCC structure and column-free span execution',
      'Parking, ramp, and ground-level civil infrastructure',
      'Exterior elevation, glazing preparation, and utility shafts',
      'Structured site coordination to support business timelines',
    ],
    typicalRequirements: [
      'Business owners building dedicated office or retail premises',
      'Investors developing commercial complexes on main road plots',
      'Clients needing reliable civil execution for mixed-use buildings',
    ],
    considerations: [
      'Higher live-load structural requirements and utility planning',
      'Access, parking, and circulation space execution',
      'Durable, low-maintenance exterior and common-area finishes',
    ],
  },
  {
    id: 'commercial-floors',
    slug: 'commercial-floors-spaces',
    title: 'Commercial Floors & Spaces',
    shortTitle: 'Commercial Floors',
    shortDescription:
      'Construction work for commercial floors and spaces, with attention to layout, functionality and construction quality.',
    overview:
      'Whether adding a commercial floor to an existing structure or executing civil works for showrooms and office floors, we ensure clean execution and practical space readiness.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Spacious modern commercial office floor interior',
    includes: [
      'Floor-level masonry, partitions, and structural alterations as per design',
      'Leveling, screeding, and commercial flooring preparation',
      'Washroom, pantry, and utility civil works',
      'Coordination with MEP and interior teams',
    ],
    typicalRequirements: [
      'Showroom, clinic, or office owners preparing commercial floor plates',
      'Property owners expanding usable commercial floor area',
      'Businesses needing clean civil readiness before interior fit-outs',
    ],
    considerations: [
      'Minimal disruption when working within occupied or adjacent spaces',
      'Accurate floor levels and utility routing for commercial equipment',
      'Clear scope definition between civil works and interior fit-outs',
    ],
  },
  {
    id: 'civil-works',
    slug: 'civil-construction-works',
    title: 'Civil Construction Works',
    shortTitle: 'Civil Works',
    shortDescription:
      'Civil construction and related building works, executed with attention to site requirements and project specifications.',
    overview:
      'We handle a wide range of civil construction works—from compound walls and site development to structural extensions and foundation works—tailored to site conditions in Nashik.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Civil construction site with concrete and structural framework',
    includes: [
      'Compound walls, retaining walls, and boundary development',
      'Foundation, plinth, and structural concrete works',
      'Drainage, paving, and external site civil works',
      'Structural extensions and targeted civil repairs',
    ],
    typicalRequirements: [
      'Plot owners securing and developing land before main construction',
      'Residential or commercial properties needing boundary or retaining walls',
      'Clients requiring standalone civil engineering execution',
    ],
    considerations: [
      'Site drainage, slope stability, and local soil conditions',
      'Material quality and proper concrete curing practices',
      'Clear scope and measurement-based transparency',
    ],
  },
];
