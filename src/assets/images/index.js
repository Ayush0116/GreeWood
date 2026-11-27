// Central image registry for Greenwood Kitchen
// All images are imported here once and exported as a structured registry.
// No external image URLs are used in components or pages.

// Hero
import heroLuxuryKitchen from './hero/hero-modular-kitchen-luxury.webp';
import heroMinimalLiving from './hero/hero-bright-minimal-living.webp';

// Kitchen
import kitchenLShaped from './kitchen/kitchen-l-shaped-white-oak.webp';
import kitchenUShaped from './kitchen/kitchen-u-shaped-modern-neutral.webp';
import kitchenIsland from './kitchen/kitchen-island-pendant-lights.webp';
import kitchenParallel from './kitchen/kitchen-parallel-galley-layout.webp';
import kitchenStraight from './kitchen/kitchen-straight-single-wall.webp';
import kitchenCabinetDetail from './kitchen/kitchen-cabinet-drawer-detail.webp';
import kitchenCountertop from './kitchen/kitchen-countertop-quartz-marble.webp';
import kitchenPantry from './kitchen/kitchen-open-shelving-pantry.webp';

// Wardrobe
import wardrobeBuiltIn from './wardrobe/wardrobe-built-in-bedroom-neutral.webp';
import wardrobeSliding from './wardrobe/wardrobe-sliding-door-minimal.webp';
import wardrobeWalkIn from './wardrobe/wardrobe-walk-in-dressing-room.webp';
import wardrobeHinged from './wardrobe/wardrobe-hinged-shaker-classic.webp';
import wardrobeShelving from './wardrobe/wardrobe-interior-shelving-drawers.webp';
import wardrobeLoft from './wardrobe/wardrobe-loft-storage-fitted.webp';

// Office
import officeExecutive from './office/office-executive-cabin-desk.webp';
import officeWorkstations from './office/office-modular-workstations-team.webp';
import officeMeeting from './office/office-meeting-conference-room.webp';
import officeStorage from './office/office-storage-cabinets-credenza.webp';
import officeReception from './office/office-reception-waiting-lounge.webp';
import officePrivateCabin from './office/office-private-cabin-meeting.webp';

// Projects
import projectKitchenWarmOak from './projects/project-kitchen-warm-oak-island.webp';
import projectKitchenFluted from './projects/project-kitchen-fluted-beige-finish.webp';
import projectWardrobeMatteLinen from './projects/project-wardrobe-matte-linen-finish.webp';
import projectOfficeExecutive from './projects/project-office-executive-suite.webp';
import projectKitchenSage from './projects/project-kitchen-contemporary-sage-tones.webp';
import projectWardrobeSlidingGlass from './projects/project-wardrobe-sliding-glass-tint.webp';
import projectOfficeOpenCollab from './projects/project-office-open-collaboration.webp';
import projectResidentialDining from './projects/project-residential-open-dining-credenza.webp';
import projectKitchenQuartzIsland from './projects/project-kitchen-quartz-island-breakfast.webp';
import projectWardrobeVanity from './projects/project-wardrobe-integrated-vanity.webp';
import projectOfficeBoardroom from './projects/project-office-boardroom-credenza.webp';
import projectResidentialStudy from './projects/project-residential-study-nook-storage.webp';

// Backgrounds
import bgWoodGrain from './backgrounds/bg-warm-wood-grain-subtle.webp';
import bgStoneTravertine from './backgrounds/bg-stone-travertine-texture.webp';
import bgLinenFabric from './backgrounds/bg-linen-fabric-weave.webp';

export const images = {
  hero: {
    luxuryKitchen: heroLuxuryKitchen,
    minimalLiving: heroMinimalLiving
  },
  kitchen: {
    lShaped: kitchenLShaped,
    uShaped: kitchenUShaped,
    island: kitchenIsland,
    parallel: kitchenParallel,
    straight: kitchenStraight,
    cabinetDetail: kitchenCabinetDetail,
    countertop: kitchenCountertop,
    pantry: kitchenPantry
  },
  wardrobe: {
    builtIn: wardrobeBuiltIn,
    sliding: wardrobeSliding,
    walkIn: wardrobeWalkIn,
    hinged: wardrobeHinged,
    shelving: wardrobeShelving,
    loft: wardrobeLoft
  },
  office: {
    executive: officeExecutive,
    workstations: officeWorkstations,
    meeting: officeMeeting,
    storage: officeStorage,
    reception: officeReception,
    privateCabin: officePrivateCabin
  },
  projects: {
    kitchenWarmOak: projectKitchenWarmOak,
    kitchenFluted: projectKitchenFluted,
    wardrobeMatteLinen: projectWardrobeMatteLinen,
    officeExecutive: projectOfficeExecutive,
    kitchenSage: projectKitchenSage,
    wardrobeSlidingGlass: projectWardrobeSlidingGlass,
    officeOpenCollab: projectOfficeOpenCollab,
    residentialDining: projectResidentialDining,
    kitchenQuartzIsland: projectKitchenQuartzIsland,
    wardrobeVanity: projectWardrobeVanity,
    officeBoardroom: projectOfficeBoardroom,
    residentialStudy: projectResidentialStudy
  },
  backgrounds: {
    woodGrain: bgWoodGrain,
    stoneTravertine: bgStoneTravertine,
    linenFabric: bgLinenFabric
  }
};

export default images;
