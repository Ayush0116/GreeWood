import images from '../assets/images';

export const services = [
  {
    id: 'modular-kitchen',
    slug: '/services/modular-kitchen',
    title: 'Modular Kitchen',
    shortDescription: 'Thoughtfully planned culinary spaces balancing ergonomics, generous storage, and timeless architectural finishes.',
    heroImage: images.kitchen.lShaped,
    heroAlt: 'Bright modern modular kitchen with natural oak accents and clean lines',
    highlights: [
      'Ergonomic workflow planning (prep, cooking, cleaning zones)',
      'Custom cabinetry, soft-close hardware, and bespoke pull-outs',
      'Durable heat & moisture-resistant countertop surfaces',
      'Integrated appliance housing and tailored accent lighting'
    ],
    layouts: [
      {
        name: 'L-Shaped Kitchen',
        image: images.kitchen.lShaped,
        alt: 'L-shaped modular kitchen with natural oak and light cabinetry',
        description: 'Ideal for corner spaces and open plans, maximising worktop space while preserving open circulation.'
      },
      {
        name: 'U-Shaped Kitchen',
        image: images.kitchen.uShaped,
        alt: 'U-shaped modular kitchen with expansive continuous countertops',
        description: 'Provides maximum continuous workspace and expansive perimeter storage for dedicated culinary enthusiasts.'
      },
      {
        name: 'Island Kitchen',
        image: images.kitchen.island,
        alt: 'Modular island kitchen with breakfast bar and feature pendant lighting',
        description: 'A social centrepiece combining prep zones, concealed storage, and casual dining for contemporary homes.'
      },
      {
        name: 'Parallel / Galley Kitchen',
        image: images.kitchen.parallel,
        alt: 'Parallel galley modular kitchen with efficient opposing countertops',
        description: 'Highly efficient dual-counter configuration offering optimal workflow zoning in compact or rectangular footprints.'
      },
      {
        name: 'Straight Single-Wall Kitchen',
        image: images.kitchen.straight,
        alt: 'Straight single-wall modular kitchen with integrated tall pantry units',
        description: 'Streamlined and space-conscious, consolidating cooking, prep, and tall storage along a single architectural elevation.'
      }
    ],
    designConsiderations: [
      {
        title: 'Storage & Drawer Planning',
        description: 'Strategic allocation of deep utensil drawers, corner carousel units, pantry pull-outs, and dedicated spice organisers.'
      },
      {
        title: 'Countertops & Surfaces',
        description: 'Selection of quartz, granite, or solid surface materials engineered for daily heat, stain, and scratch resistance.'
      },
      {
        title: 'Finishes & Colour Schemes',
        description: 'Harmonious palettes blending matte laminates, fluted textures, acrylic panels, and natural warm woodgrains.'
      },
      {
        title: 'Ergonomics & Lighting',
        description: 'Counter heights tailored to natural posture, paired with warm under-cabinet task lighting and gentle ambient glow.'
      }
    ],
    gallery: [
      { image: images.kitchen.cabinetDetail, title: 'Precision Joinery & Hardware', alt: 'Precision soft-close drawer and cabinet details' },
      { image: images.kitchen.countertop, title: 'Seamless Countertop Transitions', alt: 'Quartz countertop with integrated undermount sink' },
      { image: images.kitchen.pantry, title: 'Organised Tall Unit Storage', alt: 'Modular kitchen open shelving and pantry organization' },
      { image: images.kitchen.island, title: 'Central Island Workstation', alt: 'Island kitchen prep area with pendant fixtures' }
    ]
  },
  {
    id: 'wardrobes',
    slug: '/services/wardrobes',
    title: 'Wardrobes',
    shortDescription: 'Bespoke bedroom wardrobes and dressing systems tailored to individual storage habits, room dimensions, and interior decor.',
    heroImage: images.wardrobe.builtIn,
    heroAlt: 'Floor-to-ceiling built-in wardrobe in a warm neutral bedroom suite',
    highlights: [
      'Tailored internal compartments: double hanging, trouser racks & jewellery trays',
      'Floor-to-ceiling built-in designs that eliminate dust pockets',
      'Smooth sliding, soft-close hinged, and walk-in dressing layouts',
      'Integrated sensor LED illumination and premium mirror accents'
    ],
    layouts: [
      {
        name: 'Sliding Wardrobes',
        image: images.wardrobe.sliding,
        alt: 'Minimalist sliding door wardrobe with warm neutral panels',
        description: 'Space-saving glide doors ideal for bedrooms where floor clearance is at a premium.'
      },
      {
        name: 'Hinged Wardrobes',
        image: images.wardrobe.hinged,
        alt: 'Classic hinged door wardrobe with clean panel detailing',
        description: 'Timeless full-access opening doors allowing complete panoramic visibility of wardrobe contents.'
      },
      {
        name: 'Walk-In Dressing Suites',
        image: images.wardrobe.walkIn,
        alt: 'Spacious walk-in wardrobe dressing suite with open display shelving',
        description: 'Dedicated dressing sanctuaries featuring open display shelving, central island drawers, and full-length mirrors.'
      },
      {
        name: 'Built-In Floor-to-Ceiling',
        image: images.wardrobe.loft,
        alt: 'Fitted floor-to-ceiling wardrobe with integrated top loft storage',
        description: 'Seamless wall-to-wall installations with top lofts for seasonal bedding and travel luggage.'
      }
    ],
    designConsiderations: [
      {
        title: 'Internal Organisation Zones',
        description: 'Custom configurations for formal wear hanging, folded casuals, watch cases, and pull-out shoe racks.'
      },
      {
        title: 'Door Finishes & Glass Accents',
        description: 'Frosted glass, fluted panels, warm veneer, lacquer finishes, and tinted aluminium frames.'
      },
      {
        title: 'Architectural Hardware',
        description: 'Subtle edge-pull profiles, sleek full-length bar handles, and magnetic push-to-open mechanisms.'
      },
      {
        title: 'Intelligent Wardrobe Lighting',
        description: 'Concealed motion-activated LED strips that illuminate internal shelves and hanging rails automatically.'
      }
    ],
    gallery: [
      { image: images.wardrobe.builtIn, title: 'Floor-to-Ceiling Bedroom Integration', alt: 'Built-in wardrobe flush with bedroom wall' },
      { image: images.wardrobe.shelving, title: 'Bespoke Interior Shelving & Drawers', alt: 'Internal wardrobe layout with custom drawer dividers' },
      { image: images.wardrobe.sliding, title: 'Contemporary Sliding Profile', alt: 'Sliding wardrobe door detail with clean edge track' },
      { image: images.wardrobe.loft, title: 'Upper Loft Storage Planning', alt: 'Upper loft cabinetry seamlessly integrated above wardrobe' }
    ]
  },
  {
    id: 'office-furniture',
    slug: '/services/office-furniture',
    title: 'Office Furniture',
    shortDescription: 'Productive and refined corporate workspaces, executive suites, conference facilities, and modular workstation systems.',
    heroImage: images.office.executive,
    heroAlt: 'Executive office cabin desk with premium wooden credenza and natural daylight',
    highlights: [
      'Modular workstation clusters configured for collaborative or focused work',
      'Executive cabins crafted with distinguished conference and credenza units',
      'Discrete integrated wire management and cable raceway channels',
      'Robust filing credenzas, acoustic panel screens, and storage towers'
    ],
    layouts: [
      {
        name: 'Modular Workstations',
        image: images.office.workstations,
        alt: 'Open-plan team modular workstation clusters with privacy screens',
        description: 'Scalable desk pods designed for team collaboration, personal focus, and tidy power cable management.'
      },
      {
        name: 'Executive Cabins',
        image: images.office.executive,
        alt: 'Distinguished executive director cabin desk with executive seating',
        description: 'Prestige desking solutions paired with return tables, private discussion zones, and discreet credenzas.'
      },
      {
        name: 'Conference & Meeting Rooms',
        image: images.office.meeting,
        alt: 'Modern conference boardroom table with integrated data ports',
        description: 'Refined boardroom tables engineered with integrated presentation tech access and acoustic comfort.'
      },
      {
        name: 'Office Storage & Credenzas',
        image: images.office.storage,
        alt: 'Office file storage cabinets and modular shelving units',
        description: 'Lockable filing cabinets, tall storage archives, and architectural display cases for clutter-free offices.'
      },
      {
        name: 'Reception & Welcome Lounges',
        image: images.office.reception,
        alt: 'Corporate reception desk with clean architectural backdrop',
        description: 'Memorable first impressions featuring bespoke reception counters and comfortable waiting lounge joinery.'
      }
    ],
    designConsiderations: [
      {
        title: 'Space Efficiency & Circulation',
        description: 'Floor layouts optimised for natural daylight, effortless thoroughfare, and team communication.'
      },
      {
        title: 'Ergonomic Workplace Standards',
        description: 'Correct desk heights, rounded edging, and compatible monitor/task chair positioning.'
      },
      {
        title: 'Cable & Device Integration',
        description: 'Concealed channels, brush grommets, and pop-up power boxes keeping work surfaces clean.'
      },
      {
        title: 'Corporate Brand Aesthetics',
        description: 'Furniture finishes and tones curated to reflect company identity and professional ethos.'
      }
    ],
    gallery: [
      { image: images.office.workstations, title: 'Collaborative Open Clusters', alt: 'Team desk pods with subtle divider screens' },
      { image: images.office.meeting, title: 'Boardroom Furniture Systems', alt: 'Executive conference room with daylight' },
      { image: images.office.storage, title: 'Architectural Storage Enclosures', alt: 'Office credenzas and modular cabinetry' },
      { image: images.office.privateCabin, title: 'Focused Consultation Suite', alt: 'Private office discussion room with desk' }
    ]
  }
];

export default services;
