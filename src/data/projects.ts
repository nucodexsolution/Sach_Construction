export type ProjectCategory =
  | 'Villas & Bungalows'
  | 'Residential'
  | 'Commercial';

export type ProjectStatus = 'Demo Project' | 'Ongoing' | 'Completed';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  status: ProjectStatus;
  isDemo: boolean;
  shortDescription: string;
  overview: string;
  coverImage: string;
  gallery: {
    url: string;
    alt: string;
    caption?: string;
  }[];
  scopeOfWork: string[];
  specifications?: {
    label: string;
    value: string;
  }[];
  completionYear?: string;
}

/**
 * SAMPLE / DEMO PORTFOLIO ENTRIES
 * Replace these entries with actual SACH Construction Mastery project details
 * and photographs when available. Every entry below is clearly marked as a Demo Project.
 */
export const projectsData: ProjectItem[] = [
  {
    id: 'demo-villa-nashik',
    slug: 'sample-modern-villa',
    title: 'Sample Modern Villa',
    category: 'Villas & Bungalows',
    location: 'Nashik (Sample Entry)',
    status: 'Demo Project',
    isDemo: true,
    shortDescription:
      'Sample portfolio entry illustrating a contemporary two-storey villa. Replace with actual project details and photographs.',
    overview:
      'This is a demonstration portfolio entry created to showcase how completed or ongoing villa projects will be presented. Actual project photographs, site location, and construction scope will be updated once supplied.',
    coverImage:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sample Modern Villa exterior view (Demo imagery)',
        caption: 'Sample exterior elevation (Demo)',
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sample Modern Villa living space (Demo imagery)',
        caption: 'Sample interior spatial layout (Demo)',
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sample Modern Villa architectural detail (Demo imagery)',
        caption: 'Sample facade and glazing detail (Demo)',
      },
    ],
    scopeOfWork: [
      'Sample scope: RCC framed structure & masonry',
      'Sample scope: Exterior plastering & weatherproof finish',
      'Sample scope: Flooring, plumbing & electrical civil coordination',
    ],
    specifications: [
      { label: 'Project Type', value: 'Villa & Bungalow (Demo)' },
      { label: 'Location', value: 'Nashik Region' },
      { label: 'Status', value: 'Demo Project' },
    ],
  },
  {
    id: 'demo-residential-building',
    slug: 'sample-residential-building',
    title: 'Sample Residential Building',
    category: 'Residential',
    location: 'Nashik (Sample Entry)',
    status: 'Demo Project',
    isDemo: true,
    shortDescription:
      'Sample portfolio entry for a multi-storey residential building. Replace with actual project details and photographs.',
    overview:
      'This is a demonstration entry representing a multi-storey residential building project. Real project specifications, structural scope, and site photographs can be added directly in the static project data file.',
    coverImage:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sample Residential Building facade (Demo imagery)',
        caption: 'Sample residential elevation (Demo)',
      },
      {
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sample Residential Building courtyard view (Demo imagery)',
        caption: 'Sample exterior view (Demo)',
      },
    ],
    scopeOfWork: [
      'Sample scope: Multi-storey RCC structural execution',
      'Sample scope: Brickwork, plastering & terrace waterproofing',
      'Sample scope: Common area & staircase civil works',
    ],
    specifications: [
      { label: 'Project Type', value: 'Residential Building (Demo)' },
      { label: 'Location', value: 'Nashik Region' },
      { label: 'Status', value: 'Demo Project' },
    ],
  },
  {
    id: 'demo-commercial-building',
    slug: 'sample-commercial-building',
    title: 'Sample Commercial Building',
    category: 'Commercial',
    location: 'Nashik (Sample Entry)',
    status: 'Demo Project',
    isDemo: true,
    shortDescription:
      'Sample portfolio entry for a commercial building and office floors. Replace with actual project details and photographs.',
    overview:
      'This is a demonstration entry for a commercial construction project. It illustrates how commercial buildings and commercial floor projects are structured in the portfolio.',
    coverImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sample Commercial Building exterior (Demo imagery)',
        caption: 'Sample commercial facade (Demo)',
      },
      {
        url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sample Commercial Floor interior (Demo imagery)',
        caption: 'Sample commercial floor plate (Demo)',
      },
    ],
    scopeOfWork: [
      'Sample scope: Commercial RCC structure & slab execution',
      'Sample scope: Ground-level parking & civil infrastructure',
      'Sample scope: Commercial floor preparation & utility shafts',
    ],
    specifications: [
      { label: 'Project Type', value: 'Commercial Building (Demo)' },
      { label: 'Location', value: 'Nashik Region' },
      { label: 'Status', value: 'Demo Project' },
    ],
  },
  {
    id: 'demo-weekend-bungalow-igatpuri',
    slug: 'sample-retreat-bungalow',
    title: 'Sample Retreat Bungalow',
    category: 'Villas & Bungalows',
    location: 'Igatpuri (Sample Entry)',
    status: 'Demo Project',
    isDemo: true,
    shortDescription:
      'Sample portfolio entry for a hillside bungalow project in the Igatpuri region. Replace with actual project details.',
    overview:
      'This is a demonstration entry showcasing how hillside or weekend bungalow projects in Igatpuri and surrounding areas are displayed.',
    coverImage:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        alt: 'Sample Retreat Bungalow exterior (Demo imagery)',
        caption: 'Sample bungalow view (Demo)',
      },
    ],
    scopeOfWork: [
      'Sample scope: Site development & retaining wall civil works',
      'Sample scope: Bungalow RCC structure & weather-resistant finishes',
    ],
    specifications: [
      { label: 'Project Type', value: 'Bungalow (Demo)' },
      { label: 'Location', value: 'Igatpuri Region' },
      { label: 'Status', value: 'Demo Project' },
    ],
  },
];
