import images from '../assets/images';

/**
 * PROCESS STAGES
 * Note: These are suggested, editable stages representing a typical project overview,
 * not a rigid contractual guarantee. Exact steps are confirmed during consultation.
 */

export const processStages = [
  {
    step: '01',
    title: 'Initial Consultation',
    eyebrow: 'Exploration & Dialogue',
    description: 'We begin with an in-depth conversation about your space, daily routine, lifestyle preferences, and design inspirations. We discuss budget boundaries and aesthetic expectations openly.',
    image: images.hero.luxuryKitchen,
    alt: 'Initial consultation and spatial planning discussion',
    highlights: ['Spatial assessment', 'Lifestyle & usage review', 'Design preference discovery']
  },
  {
    step: '02',
    title: 'Understanding Requirements',
    eyebrow: 'Precision & Measurements',
    description: 'Our team records precise on-site measurements and documents structural elements, electrical points, plumbing paths, and ventilation constraints to ensure exact modular fitment.',
    image: images.kitchen.lShaped,
    alt: 'Detailed site measurements and requirements gathering',
    highlights: ['On-site dimension recording', 'Service point mapping (plumbing/electrical)', 'Storage capacity audit']
  },
  {
    step: '03',
    title: 'Design Planning',
    eyebrow: 'Concept & Ergonomics',
    description: 'We formulate detailed 2D layouts and comprehensive 3D design proposals tailored around your requirements, optimising ergonomic clearance, workflow triangles, and visual harmony.',
    image: images.kitchen.uShaped,
    alt: 'Modular furniture design layouts and ergonomic proposals',
    highlights: ['Ergonomic workflow planning', 'Custom layout configuration', 'Design revisions & sign-off']
  },
  {
    step: '04',
    title: 'Material & Finish Selection',
    eyebrow: 'Textures & Craftsmanship',
    description: 'Explore and choose from an extensive range of premium surface materials, warm veneers, matte laminates, durable countertops, and architectural hardware fittings.',
    image: images.backgrounds.woodGrain,
    alt: 'Selection of warm veneers, laminates, and surface textures',
    highlights: ['Surface texture & colour curation', 'Hardware & handle tactile selection', 'Lighting and glass profile choices']
  },
  {
    step: '05',
    title: 'Manufacturing & Execution',
    eyebrow: 'Precision Engineering',
    description: 'Your modular components are manufactured with high-precision machinery adhering to strict dimensional tolerances, followed by careful packing and coordinated on-site installation by skilled technicians.',
    image: images.kitchen.cabinetDetail,
    alt: 'Precision modular cabinetry manufacturing and edge detailing',
    highlights: ['Factory-engineered modular joinery', 'Protective packaging & safe transit', 'Clean, calibrated on-site assembly']
  },
  {
    step: '06',
    title: 'Final Delivery & Handover',
    eyebrow: 'Careful Completion',
    description: 'A comprehensive joint walkthrough verifies that every hinge, drawer slide, and panel operates seamlessly. We hand over your completed space ready to live, work, and thrive in.',
    image: images.hero.minimalLiving,
    alt: 'Completed, pristine interior handover and inspection',
    highlights: ['Comprehensive functional quality audit', 'Operational walkthrough and care tips', 'Formal space handover']
  }
];

export default processStages;
