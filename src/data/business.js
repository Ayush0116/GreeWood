/**
 * VERIFIED BUSINESS INFORMATION (EXACT — DO NOT ALTER)
 * Greenwood Kitchen — Master Business Registry
 */

export const businessInfo = {
  brand: 'GREENWOOD KITCHEN',
  tagline: 'Crafting Spaces. Creating Homes.',
  
  // Exact address string as supplied
  address: 'M. A. Marketing, Shambhavi, Near ST. Xaviers, School, Vyapar Vihar, Bilaspur, C.G.',
  
  // URL-encoded Google Maps search link (opens in new tab)
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('M. A. Marketing, Shambhavi, Near ST. Xaviers, School, Vyapar Vihar, Bilaspur, C.G.')}`,

  // Contacts
  mainContacts: [
    { display: '+91 93017 45557', href: 'tel:+919301745557' },
    { display: '+91 93001 19089', href: 'tel:+919300119089' }
  ],
  serviceCall: {
    display: '+91 83193 32022',
    href: 'tel:+918319332022'
  },
  email: {
    display: 'support@greenwoodkitchen.in',
    href: 'mailto:support@greenwoodkitchen.in'
  },

  // Business Hours
  // NOTE FOR CLIENT: Confirm Sunday opening time (10:00 AM – 2:00 PM).
  businessHours: [
    { days: 'Monday – Saturday', hours: '9:00 AM – 8:00 PM' },
    { days: 'Sunday', hours: '10:00 AM – 2:00 PM', note: 'Verify opening time with client' }
  ],

  copyright: 'Copyright © 2026 Greenwood Kitchen',

  // Social channels (commented empty config until verified URLs are provided)
  socialLinks: [],

  // Client-provided figures (Require confirmation before publication)
  // An animated count-up is allowed ONLY when confirmed: true.
  stats: [
    {
      id: 'experience',
      value: 25,
      suffix: '+',
      label: 'Years of Experience',
      confirmed: false // Client-provided figures. Confirm with Greenwood Kitchen before publication.
    },
    {
      id: 'projects',
      value: 512,
      suffix: '+',
      label: 'Successful Projects',
      confirmed: false // Client-provided figures. Confirm with Greenwood Kitchen before publication.
    }
  ],

  // Brand description
  description: {
    original: "Build With Greenwood Kitchen\nWe are India's leading premium brand and manufacturer of Modular Furniture. We are a one stop solution for home and office needs. We are committed to continuously evolve by setting trends and landmarks in designs through our innovations.",
    polished: "Build with Greenwood Kitchen\nWe are India's leading premium brand and manufacturer of modular furniture — a one-stop solution for your home and office needs. We are committed to evolving continuously, setting trends and new landmarks in design through innovation."
  }
};

export default businessInfo;
