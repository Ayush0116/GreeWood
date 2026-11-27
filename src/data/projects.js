import images from '../assets/images';

/**
 * PORTFOLIO DATA
 * Rule: All sourced stock images must have isCompanyProject: false.
 * The UI must NEVER label an item with isCompanyProject: false as a completed Greenwood Kitchen project.
 *
 * NOTE FOR CLIENT / DEVELOPER:
 * To add real completed Greenwood Kitchen project photos later:
 * 1. Add the verified project photo into `src/assets/images/projects/`
 * 2. Register it in `src/assets/images/index.js`
 * 3. Add an entry below with `isCompanyProject: true` and verified project details.
 */

export const projects = [
  {
    id: 'proj-1',
    title: 'Warm Oak Island & Handleless Cabinetry',
    category: 'Modular Kitchens',
    categorySlug: 'kitchen',
    image: images.projects.kitchenWarmOak,
    alt: 'Warm oak island kitchen with white handleless upper cabinetry and pendant lights',
    description: 'An open-concept kitchen balancing warm wood textures with clean white minimalist cabinetry.',
    isCompanyProject: false
  },
  {
    id: 'proj-2',
    title: 'Fluted Panel Texture & Neutral Palette',
    category: 'Modular Kitchens',
    categorySlug: 'kitchen',
    image: images.projects.kitchenFluted,
    alt: 'Contemporary kitchen with fluted beige cabinet surfaces and warm ambient glow',
    description: 'Subtle vertical grooves and integrated profile lighting create depth and warmth.',
    isCompanyProject: false
  },
  {
    id: 'proj-3',
    title: 'Floor-to-Ceiling Wardrobe in Matte Linen',
    category: 'Wardrobes',
    categorySlug: 'wardrobe',
    image: images.projects.wardrobeMatteLinen,
    alt: 'Built-in floor to ceiling wardrobe with soft matte neutral finish and brass accent handles',
    description: 'Full-height architectural storage maximizing vertical space without visual bulk.',
    isCompanyProject: false
  },
  {
    id: 'proj-4',
    title: 'Executive Cabin Suite with Wooden Credenza',
    category: 'Office',
    categorySlug: 'office',
    image: images.projects.officeExecutive,
    alt: 'Executive desk with dark wood credenza and large windows bringing natural daylight',
    description: 'A stately executive environment combining warm timber grain and functional storage.',
    isCompanyProject: false
  },
  {
    id: 'proj-5',
    title: 'Contemporary Sage Tones & Brass Details',
    category: 'Modular Kitchens',
    categorySlug: 'kitchen',
    image: images.projects.kitchenSage,
    alt: 'Subtle sage green modular kitchen cabinets with warm under-cabinet lighting',
    description: 'Muted botanical tones paired with warm brass fixtures for a calming culinary setting.',
    isCompanyProject: false
  },
  {
    id: 'proj-6',
    title: 'Minimalist Sliding Wardrobe with Bronze Tint',
    category: 'Wardrobes',
    categorySlug: 'wardrobe',
    image: images.projects.wardrobeSlidingGlass,
    alt: 'Sliding wardrobe doors with clean track profile in a light airy bedroom suite',
    description: 'Smooth sliding mechanics paired with minimalist door panels for contemporary bedrooms.',
    isCompanyProject: false
  },
  {
    id: 'proj-7',
    title: 'Modular Team Pods with Cable Management',
    category: 'Office',
    categorySlug: 'office',
    image: images.projects.officeOpenCollab,
    alt: 'Open plan office workstations with neat wire raceways and acoustic divider screens',
    description: 'Scalable team workstations engineered for high productivity and tidy wiring.',
    isCompanyProject: false
  },
  {
    id: 'proj-8',
    title: 'Built-In Dining Credenza & Wall Panelling',
    category: 'Residential Interiors',
    categorySlug: 'residential',
    image: images.projects.residentialDining,
    alt: 'Custom built-in dining room storage credenza matching wall panelling',
    description: 'Seamless integration between dining furniture and interior architectural woodwork.',
    isCompanyProject: false
  },
  {
    id: 'proj-9',
    title: 'Quartz Waterfall Island with Breakfast Bar',
    category: 'Modular Kitchens',
    categorySlug: 'kitchen',
    image: images.projects.kitchenQuartzIsland,
    alt: 'Modular kitchen island with waterfall countertop edge and barstool seating',
    description: 'Durable engineered stone island offering informal dining and generous prep space.',
    isCompanyProject: false
  },
  {
    id: 'proj-10',
    title: 'Integrated Vanity & Dressing Wardrobe Unit',
    category: 'Wardrobes',
    categorySlug: 'wardrobe',
    image: images.projects.wardrobeVanity,
    alt: 'Wardrobe system with built-in dressing vanity table and illuminated mirror',
    description: 'Combines full-length wardrobe hanging space with an intimate personal dressing console.',
    isCompanyProject: false
  },
  {
    id: 'proj-11',
    title: 'Conference Boardroom Table & Media Wall',
    category: 'Office',
    categorySlug: 'office',
    image: images.projects.officeBoardroom,
    alt: 'Spacious meeting room table with wire hatches and matching wall storage unit',
    description: 'Prestige conference table equipped with integrated connectivity and wall credenza.',
    isCompanyProject: false
  },
  {
    id: 'proj-12',
    title: 'Dedicated Study Nook with Overhead Bookshelves',
    category: 'Residential Interiors',
    categorySlug: 'residential',
    image: images.projects.residentialStudy,
    alt: 'Custom home study desk with fitted overhead shelving and integrated storage drawers',
    description: 'Compact home workspace unit tailored to specific alcove dimensions.',
    isCompanyProject: false
  }
];

export const projectCategories = [
  'All',
  'Modular Kitchens',
  'Wardrobes',
  'Office',
  'Residential Interiors'
];

export default projects;
