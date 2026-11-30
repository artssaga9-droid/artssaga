export type ServiceCategoryId =
  | 'vehicle-stickers'
  | 'shop-branding'
  | 'custom-vinyl'
  | 'banners-labels'
  | 'graphic-design';

export interface ServiceOffering {
  id: ServiceCategoryId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  offeringNote: string;
  specsLabel: string;
  configurableOptions: string[];
  applications: string[];
  featured?: boolean;
}

export type GalleryCategory = 'All Work' | 'Vehicle Stickers' | 'Shop Signage' | 'Custom Stickers & Prints';

export interface GalleryProject {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Work'>;
  clientType: string;
  materialSpec: string;
  finishSpec: string;
  dimensionsNote: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
}

export const BUSINESS_INFO = {
  name: 'Kerson Art',
  tagline: 'Sticker Workshop, Signage & Custom Printing',
  phoneDisplay: '0779706616',
  phoneInternational: '+94779706616',
  whatsappNumber: '94779706616',
  locationShort: 'Pesalai, Mannar District',
  locationFull: 'Pesalai, Mannar District, Northern Province, Sri Lanka',
  serviceArea: 'Serving Pesalai, Talaimannar, Mannar Town & surrounding areas',
  hours: 'Mon – Sat · 8:30 AM – 7:00 PM',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Kerson Art, I would like to request a quote for custom stickers / printing work.';
  const text = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}

export const INITIAL_SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'vehicle-stickers',
    index: '01',
    title: 'Vehicle Stickers & Fleet Graphics',
    subtitle: 'Cars · Vans · Three-Wheelers · Motorcycles',
    description:
      'Weatherproof vinyl striping, number plate accents, windshield banners, and commercial business lettering cut cleanly for Sri Lankan coastal sun and rain.',
    offeringNote: 'Customizable offering · Tailored to vehicle make, dimensions & color scheme',
    specsLabel: 'Available Finishes',
    configurableOptions: ['Gloss Cast Vinyl', 'Matte Black Vinyl', 'Reflective Safety Film'],
    applications: ['Side body stripes', 'Fleet contact lettering', 'Bike & helmet decals'],
    featured: true,
  },
  {
    id: 'shop-branding',
    index: '02',
    title: 'Shop Branding & Business Signage',
    subtitle: 'Storefronts · Acrylic Boards · Glass Windows',
    description:
      'High-visibility shop name boards, directional signs, and crisp storefront glass decals designed to help local shops in Pesalai and Mannar stand out clearly.',
    offeringNote: 'Customizable offering · Sized and mounted to match your storefront frontage',
    specsLabel: 'Signage Formats',
    configurableOptions: ['3D Acrylic Lettering', 'Aluminum Composite Board', 'Frosted & Cut Window Vinyl'],
    applications: ['Main shop fascia boards', 'Opening hours door decals', 'Interior wall branding'],
  },
  {
    id: 'custom-vinyl',
    index: '03',
    title: 'Custom & Die-Cut Vinyl Stickers',
    subtitle: 'Waterproof Decals · Brand Emblems · Small or Bulk Runs',
    description:
      'Precision plotter-cut and printed vinyl stickers in custom contours for local brands, clubs, gadgets, helmets, and personal projects.',
    offeringNote: 'Customizable offering · Adjustable die-cut shape, lamination & order quantity',
    specsLabel: 'Cut & Lamination',
    configurableOptions: ['Matte Laminated', 'UV Gloss Laminated', 'Clear Transparent Vinyl'],
    applications: ['Logo emblem stickers', 'Club & team badges', 'Equipment & bottle decals'],
  },
  {
    id: 'banners-labels',
    index: '04',
    title: 'Banners, Product Labels & Event Prints',
    subtitle: 'Outdoor Flex · Packaging Labels · Occasions',
    description:
      'Sharp large-format outdoor banners with reinforced eyelets, waterproof jar and bottle labels for local producers, and custom event boards.',
    offeringNote: 'Customizable offering · Built to custom banner feet, roll widths & label stock',
    specsLabel: 'Media Options',
    configurableOptions: ['Heavy-Duty Flex Banner', 'Waterproof Label Stock', 'Roll-Up Stand Display'],
    applications: ['Shop promotions & openings', 'Food & spice jar labels', 'Church & community events'],
  },
  {
    id: 'graphic-design',
    index: '05',
    title: 'Graphic Design & Commercial Printing',
    subtitle: 'Logos · Business Cards · Flyers · Print Layout',
    description:
      'Original artwork preparation, logo clean-up, visiting cards, invitation layouts, and print-ready files crafted in-house before a single sheet goes to press.',
    offeringNote: 'Customizable offering · Includes digital WhatsApp proof approval before printing',
    specsLabel: 'Design Deliverables',
    configurableOptions: ['Logo & Brand Kit', 'Business Cards & Flyers', 'Print-Ready Vector Proof'],
    applications: ['New business identity', 'Event invitations & posters', 'Multi-language Tamil / English layouts'],
  },
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'proj-vehicle-pickup',
    title: 'Commercial Pickup & Side Panel Vinyl Graphics',
    category: 'Vehicle Stickers',
    clientType: 'Local Trades & Commercial Fleet',
    materialSpec: 'Outdoor UV-resistant polymer vinyl',
    finishSpec: 'High-contrast orange & white satin cut',
    dimensionsNote: 'Custom fitted to dual-cab side panels & tailgate',
    imageSrc: '/src/assets/images/gallery_vehicle_wrap_1796059486883.jpg',
    imageAlt: 'Dark charcoal pickup truck with custom orange and white geometric vinyl graphics',
    summary:
      'Full side-panel geometric vinyl kit combining precision plotter-cut lettering with durable outdoor-grade striping built for coastal weather.',
  },
  {
    id: 'proj-shop-fascia',
    title: 'Storefront Fascia Board & Window Decal System',
    category: 'Shop Signage',
    clientType: 'Retail Shopfront & Beverage Store',
    materialSpec: 'Matte composite backing & raised acrylic letters',
    finishSpec: 'Matte black fascia · Vibrant orange emblem · White window vinyl',
    dimensionsNote: 'Custom measured storefront span & glass door lettering',
    imageSrc: '/src/assets/images/gallery_shop_signage_1796059487977.jpg',
    imageAlt: 'Modern retail storefront featuring black and orange 3D signage and white vinyl window graphics',
    summary:
      'Complete exterior identity pairing a bold raised shopfront sign board with crisp opening-hours and logo decals on clear storefront glass.',
  },
  {
    id: 'proj-diecut-stickers',
    title: 'Die-Cut Waterproof Emblem & Moto Sticker Sheets',
    category: 'Custom Stickers & Prints',
    clientType: 'Local Brands, Riders & Merchandise',
    materialSpec: 'Heavy-gauge waterproof adhesive vinyl',
    finishSpec: 'Protective matte lamination · Contour die-cut',
    dimensionsNote: '50mm to 120mm custom badge formats',
    imageSrc: '/src/assets/images/gallery_custom_stickers_1796059487790.jpg',
    imageAlt: 'Precision die-cut orange, black, and white vinyl stickers arranged on a workshop cutting mat',
    summary:
      'Cleanly weeded and contour-cut emblem decals engineered to resist peeling, moisture, and sun fade on helmets, vehicles, and packaging.',
  },
  {
    id: 'proj-banners-labels',
    title: 'Product Packaging Labels, Flyers & Outdoor Banner',
    category: 'Custom Stickers & Prints',
    clientType: 'Small Producers, Shops & Event Organizers',
    materialSpec: 'Waterproof label film, 350gsm card & outdoor flex',
    finishSpec: 'Matte laminated cards · Eyeleted heavy-duty banner',
    dimensionsNote: 'Custom label sizes · Standard & wide-format banners',
    imageSrc: '/src/assets/images/gallery_banners_prints_1796059488454.jpg',
    imageAlt: 'Printed business cards, jar and bottle product labels, event flyers, and rolled outdoor banner',
    summary:
      'Coordinated print suite uniting product bottle labels, thick business cards, promotional flyers, and a rolled outdoor opening banner.',
  },
  {
    id: 'proj-plotter-production',
    title: 'Precision Plotter Vinyl Cutting & Decal Runs',
    category: 'Vehicle Stickers',
    clientType: 'Custom Decals & Fleet Lettering',
    materialSpec: 'Calendered & cast adhesive vinyl rolls',
    finishSpec: 'Vibrant gloss orange & deep matte black',
    dimensionsNote: 'Up to 1200mm continuous roll width',
    imageSrc: '/src/assets/images/hero_sticker_workshop_1796059486804.jpg',
    imageAlt: 'Wide-format vinyl cutter plotter slicing vibrant orange and black graphics in the Kerson Art workshop',
    summary:
      'In-house wide-format vinyl cutting delivers razor-sharp edges for vehicle lettering, custom bike decals, and large storefront graphics.',
  },
  {
    id: 'proj-hand-weeded-proof',
    title: 'Color Proofing & Hand-Weeded Brand Lettering',
    category: 'Shop Signage',
    clientType: 'Custom Branding & Local Businesses',
    materialSpec: 'Color-matched Pantone proof & sign-grade vinyl',
    finishSpec: 'Hand-weeded transfer tape ready for clean installation',
    dimensionsNote: 'Scaled to exact sign board or glass panel',
    imageSrc: '/src/assets/images/about_workshop_craft_1796059489195.jpg',
    imageAlt: 'Craftsman weeding orange adhesive vinyl lettering beside printed branding proofs and color swatches',
    summary:
      'Every signage and decal order goes through color-swatch verification and careful hand-weeding so fine typography transfers cleanly.',
  },
];
