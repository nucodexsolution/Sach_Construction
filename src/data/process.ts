export interface ProcessStep {
  number: string;
  title: string;
  shortDescription: string;
  details: string;
}

export const homeProcessSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Initial Consultation',
    shortDescription:
      'Understand your vision, project requirements, and expectations.',
    details:
      'We begin with a clear conversation about what you plan to build, your functional needs, and your timeline expectations.',
  },
  {
    number: '02',
    title: 'Site Discussion',
    shortDescription:
      'Understand the location, land conditions, and construction requirements.',
    details:
      'We review the site in Nashik or nearby areas to understand access, plot dimensions, and practical site conditions.',
  },
  {
    number: '03',
    title: 'Planning & Estimation',
    shortDescription:
      'Discuss scope, proposed execution, and cost estimates, subject to actual project requirements.',
    details:
      'Based on your drawings and requirements, we outline the construction scope, execution approach, and transparent estimates.',
  },
  {
    number: '04',
    title: 'Construction Execution',
    shortDescription:
      'Proceed with the agreed construction scope and project coordination.',
    details:
      'Our team executes the civil and structural work with regular site supervision, material checks, and progress updates.',
  },
  {
    number: '05',
    title: 'Project Completion',
    shortDescription:
      'Complete the agreed scope and coordinate project handover.',
    details:
      'We conduct final checks against the agreed scope and coordinate a smooth handover of your completed structure.',
  },
];

export const detailedProcessSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Understanding Customer Requirements',
    shortDescription: 'Aligning on your vision, purpose, and priorities.',
    details:
      'Every project starts by listening. Whether you are building a family bungalow, a residential building, or a commercial space, we discuss your goals, space needs, and budget expectations.',
  },
  {
    number: '02',
    title: 'Site Visit and Discussion',
    shortDescription: 'Evaluating ground realities and site conditions.',
    details:
      'We visit the plot in Nashik, Igatpuri, Dindori, or nearby areas to assess access, topography, surrounding structures, and practical site logistics.',
  },
  {
    number: '03',
    title: 'Scope and Estimation',
    shortDescription: 'Defining clear deliverables and cost expectations.',
    details:
      'We review available drawings or project briefs to define the exact civil and construction scope, along with a realistic, transparent estimate.',
  },
  {
    number: '04',
    title: 'Construction Planning',
    shortDescription: 'Organizing resources, timelines, and milestones.',
    details:
      'Before work begins on site, we plan material procurement, labor deployment, and stage-wise milestones so execution stays organized.',
  },
  {
    number: '05',
    title: 'Execution and Coordination',
    shortDescription: 'Disciplined on-site construction and supervision.',
    details:
      'From excavation and RCC framing to masonry, plastering, and finishing works, we coordinate daily site activities with attention to structural accuracy.',
  },
  {
    number: '06',
    title: 'Quality Checks',
    shortDescription: 'Verifying workmanship at every stage.',
    details:
      'We monitor concrete curing, alignment, waterproofing, and finishing quality throughout the build rather than only at the end.',
  },
  {
    number: '07',
    title: 'Completion and Handover',
    shortDescription: 'Final walkthrough and project delivery.',
    details:
      'Upon completing the agreed scope, we review the site with you, address any final touch-ups, and hand over the structure.',
  },
];
