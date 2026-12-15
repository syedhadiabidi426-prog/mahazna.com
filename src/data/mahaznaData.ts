export interface NavItem {
  href: string;
  label: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  name: string;
  category: string;
  categoryGroupLabel: string;
  trade: string;
  desc: string;
  img: string;
  inquiryType: string;
  specs: ProductSpec[];
}

export interface TradePillar {
  num: string;
  img: string;
  icon: 'Ship' | 'Factory' | 'Search' | 'FileCheck';
  title: string;
  focusArea: string;
  text: string;
}

export interface CategoryHighlight {
  category: string;
  corridor: string;
  title: string;
  desc: string;
  img: string;
}

export interface ServiceItem {
  icon: 'Globe2' | 'Factory' | 'ClipboardCheck' | 'FileCheck2' | 'PackageCheck';
  tag: string;
  title: string;
  text: string;
  highlights: string[];
  img: string;
}

export interface AdvantageItem {
  icon: 'Network' | 'ClipboardCheck' | 'ShieldCheck' | 'Layers';
  title: string;
  text: string;
}

export interface SupplierRegion {
  badge: string;
  title: string;
  text: string;
  cities: string[];
  points: string[];
  img: string;
}

export interface TeamMember {
  initials: string;
  name: string;
  role: string;
  responsibilities: string;
  department: string;
}

export interface ComplianceItem {
  icon: 'BadgeCheck' | 'FileCheck' | 'Landmark' | 'ClipboardCheck';
  title: string;
  text: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export const COMPANY = {
  name: 'Mahazna International',
  tagline: 'Connecting Pakistan’s Manufacturing to Global Markets & Sourcing Quality from China.',
  footerAbout:
    'Mahazna International is a Karachi-based import, export, and general trading house specializing in textiles, non-woven bags, commodities, and industrial machinery.',
  address: 'R-591, Block-20, F.B. Area, Karachi, Pakistan',
  phone: '+92-322-2548132',
  whatsapp: 'https://wa.me/923222548132',
  email: 'info@mahaznainternational.com',
  web: 'mahazna.com',
  url: 'https://mahazna.com',
  hours: 'Monday – Saturday | 9:00 AM – 6:00 PM (PKT)',
  mapEmbed: 'https://maps.google.com/maps?q=R-591+Block+20+F.B.+Area+Karachi+Pakistan&output=embed',
};

export const WHATSAPP_DEFAULT_URL =
  'https://wa.me/923222548132?text=Hello%20Mahazna%20International%2C%20I%20would%20like%20to%20make%20an%20inquiry';

export const MAIN_NAV: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/products', label: 'Products' },
  { href: '/services', label: 'Our Services' },
  { href: '/suppliers', label: 'Our Suppliers' },
  { href: '/team', label: 'Our Team' },
];

export const FOOTER_LINKS: NavItem[] = [
  { href: '/about', label: 'About Us' },
  { href: '/products', label: 'Products' },
  { href: '/services', label: 'Services' },
  { href: '/suppliers', label: 'Suppliers' },
  { href: '/contact', label: 'Contact Us' },
];

export const SITE_IMAGES = {
  hero: '/src/assets/images/mahazna_luxury_hero_1797315887726.jpg',
  corridor: '/src/assets/images/mahazna_corridor_luxury_1797316666265.jpg',
  about: '/images/textiles-fabrics.jpg',
};

export const PRODUCT_CATEGORIES = [
  'All',
  'Textiles',
  'Non-Woven Bags',
  'Commodities',
  'Machinery',
  'General Trading',
];

export const HOME_CATEGORIES: CategoryHighlight[] = [
  {
    category: 'Textiles',
    corridor: 'Export from Pakistan',
    title: 'Textiles & Apparel',
    desc: 'Greige & dyed fabrics, home textiles, and custom-stitched apparel from certified mills.',
    img: '/images/textiles-fabrics.jpg',
  },
  {
    category: 'Non-Woven Bags',
    corridor: 'Export from Pakistan',
    title: 'Non-Woven Bags & Rolls',
    desc: 'Eco-friendly W-cut, D-cut, box, and loop-handle bags plus raw spunbond fabric rolls.',
    img: '/images/nonwoven-bags.jpg',
  },
  {
    category: 'Commodities',
    corridor: 'Export & Trading',
    title: 'Agro & Raw Commodities',
    desc: 'Basmati & non-Basmati rice, spices, dry food staples, rock salt, and industrial minerals.',
    img: '/images/agro-commodities.jpg',
  },
  {
    category: 'Machinery',
    corridor: 'Import from China',
    title: 'Machinery & Industrial Supply',
    desc: 'Bag-making machines, stitching units, workshop equipment, and custom-sourced hardware.',
    img: '/images/packaging-machinery.jpg',
  },
];

export const INQUIRY_TYPES = [
  'Export from Pakistan',
  'Import from China',
  'General Trading',
  'Supplier Partnership',
];

const BASE_PRODUCTS = [
  {
    name: 'Greige & Dyed Fabrics',
    category: 'Textiles',
    categoryGroupLabel: 'Textiles (Export from Pakistan)',
    trade: 'Export from Pakistan',
    desc: 'Cotton, poly-cotton, twill, canvas, and drill fabrics in custom GSM and widths.',
    img: '/images/textiles-fabrics.jpg',
    inquiryType: 'Export from Pakistan',
  },
  {
    name: 'Home Textiles',
    category: 'Textiles',
    categoryGroupLabel: 'Textiles (Export from Pakistan)',
    trade: 'Export from Pakistan',
    desc: 'Bed sheets, pillowcases, towels, and kitchen linen for hospitality and retail.',
    img: '/images/home-textiles.jpg',
    inquiryType: 'Export from Pakistan',
  },
  {
    name: 'Apparel & Knitwear',
    category: 'Textiles',
    categoryGroupLabel: 'Textiles (Export from Pakistan)',
    trade: 'Export from Pakistan',
    desc: 'Casual wear, workwear, and custom-stitched garments for international brands.',
    img: '/images/apparel-knitwear.jpg',
    inquiryType: 'Export from Pakistan',
  },
  {
    name: 'W-Cut & D-Cut Shopping Bags',
    category: 'Non-Woven Bags',
    categoryGroupLabel: 'Non-Woven Bags (Export from Pakistan)',
    trade: 'Export from Pakistan',
    desc: 'Eco-friendly, reusable spunbond polypropylene bags in custom sizes and colors.',
    img: '/images/nonwoven-bags.jpg',
    inquiryType: 'Export from Pakistan',
  },
  {
    name: 'Box & Loop-Handle Bags',
    category: 'Non-Woven Bags',
    categoryGroupLabel: 'Non-Woven Bags (Export from Pakistan)',
    trade: 'Export from Pakistan',
    desc: 'Heavy-duty promotional and retail tote bags with custom logo printing.',
    img: '/images/loop-bags.jpg',
    inquiryType: 'Export from Pakistan',
  },
  {
    name: 'Industrial & Agricultural Non-Woven Rolls',
    category: 'Non-Woven Bags',
    categoryGroupLabel: 'Non-Woven Bags (Export from Pakistan)',
    trade: 'Export from Pakistan',
    desc: 'Raw non-woven fabric rolls for packaging and protective use.',
    img: '/images/nonwoven-rolls.jpg',
    inquiryType: 'Export from Pakistan',
  },
  {
    name: 'Agro-Commodities',
    category: 'Commodities',
    categoryGroupLabel: 'Commodities (Export & Trading)',
    trade: 'Export & Trading',
    desc: 'Pakistani rice (Basmati & Non-Basmati), spices, and dry food staples.',
    img: '/images/agro-commodities.jpg',
    inquiryType: 'Export from Pakistan',
  },
  {
    name: 'Industrial & Raw Commodities',
    category: 'Commodities',
    categoryGroupLabel: 'Commodities (Export & Trading)',
    trade: 'Export & Trading',
    desc: 'Salt, minerals, and essential bulk trading commodities.',
    img: '/images/salt-minerals.jpg',
    inquiryType: 'Export from Pakistan',
  },
  {
    name: 'Textile & Packaging Machinery',
    category: 'Machinery',
    categoryGroupLabel: 'Machinery (Import from China)',
    trade: 'Import from China',
    desc: 'Bag-making machines, stitching units, and fabric processing equipment.',
    img: '/images/packaging-machinery.jpg',
    inquiryType: 'Import from China',
  },
  {
    name: 'Industrial & Commercial Equipment',
    category: 'Machinery',
    categoryGroupLabel: 'Machinery (Import from China)',
    trade: 'Import from China',
    desc: 'Light manufacturing machinery, spare parts, and workshop tools.',
    img: '/images/industrial-equipment.jpg',
    inquiryType: 'Import from China',
  },
  {
    name: 'Hardware & Industrial Supplies',
    category: 'General Trading',
    categoryGroupLabel: 'Essential Trading Items (Import & General Supply)',
    trade: 'Import & General Supply',
    desc: 'Packaging materials, fasteners, and commercial consumables.',
    img: '/images/hardware-supplies.jpg',
    inquiryType: 'General Trading',
  },
  {
    name: 'Custom Sourced Goods',
    category: 'General Trading',
    categoryGroupLabel: 'Essential Trading Items (Import & General Supply)',
    trade: 'Import & General Supply',
    desc: 'Tailored B2B procurement from China based on client specifications.',
    img: '/images/custom-sourcing.jpg',
    inquiryType: 'General Trading',
  },
];

function buildProductSpecs(item: (typeof BASE_PRODUCTS)[number]): ProductSpec[] {
  switch (item.category) {
    case 'Textiles':
      return [
        { label: 'GSM', value: '120–320 GSM (Custom)' },
        { label: 'Width / Sizing', value: '58"–110" / Buyer Spec' },
        { label: 'MOQ', value: item.name.startsWith('Greige') ? '1,000 Meters' : '500 Sets / Units' },
        { label: 'Incoterms', value: 'FOB Karachi / CIF / CNF' },
      ];
    case 'Non-Woven Bags':
      return [
        { label: 'Material', value: '100% Virgin Spunbond PP' },
        { label: 'GSM', value: '40–120 GSM' },
        { label: 'MOQ', value: item.name.includes('Rolls') ? '500 kg' : '5,000 Bags' },
        { label: 'Incoterms', value: 'FOB Karachi / CNF' },
      ];
    case 'Commodities':
      return [
        { label: 'Grade', value: item.name.includes('Agro') ? '1121 / Super Kernel / Export' : 'Edible & Industrial' },
        { label: 'Packing', value: '25kg / 50kg PP & Jute Bags' },
        { label: 'MOQ', value: '1 x 20ft FCL' },
        { label: 'Incoterms', value: 'FOB Karachi / CIF' },
      ];
    case 'Machinery':
      return [
        { label: 'Sourcing Hubs', value: 'Guangzhou / Ningbo / Shanghai' },
        { label: 'Support', value: 'Factory-Vetted + Spares' },
        { label: 'MOQ', value: '1 Unit / Production Line' },
        { label: 'Incoterms', value: 'EXW / FOB China / CIF Karachi' },
      ];
    default:
      return [
        { label: 'Origin', value: 'Verified China / Local Hubs' },
        { label: 'Customization', value: 'OEM / Client Spec' },
        { label: 'MOQ', value: 'Commercial / Container Load' },
        { label: 'Incoterms', value: 'FOB / CIF / Local Delivery' },
      ];
  }
}

export const PRODUCTS: ProductItem[] = BASE_PRODUCTS.map((item) => ({
  ...item,
  specs: buildProductSpecs(item),
}));

export const TRADE_PILLARS: TradePillar[] = [
  {
    num: '01',
    img: '/images/textiles-fabrics.jpg',
    icon: 'Ship',
    title: 'Exports from Pakistan',
    focusArea: 'Global Supply',
    text: 'Textiles, apparel, non-woven bags, and agricultural/industrial commodities.',
  },
  {
    num: '02',
    img: '/images/packaging-machinery.jpg',
    icon: 'Factory',
    title: 'Imports from China',
    focusArea: 'Local Distribution',
    text: 'Industrial machinery, spare parts, raw materials, and essential trading goods.',
  },
  {
    num: '03',
    img: '/images/custom-sourcing.jpg',
    icon: 'Search',
    title: 'End-to-End Sourcing',
    focusArea: 'Quality & Value',
    text: 'Factory vetting, price negotiation, and sample development.',
  },
  {
    num: '04',
    img: '/images/corridor-trade.jpg',
    icon: 'FileCheck',
    title: 'Seamless Logistics',
    focusArea: 'Operations',
    text: 'PSW-compliant documentation, customs clearance, and worldwide shipping.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    icon: 'Globe2',
    tag: 'Pakistan to World',
    title: 'Global Export Management (Pakistan to World)',
    text: 'Complete export handling including buyer sourcing, pricing (FOB/CIF/CNF), Form-E processing, and container loading.',
    highlights: ['FOB / CIF / CNF Pricing', 'Form-E & Banking Coordination', 'Container Loading Supervision'],
    img: '/images/corridor-trade.jpg',
  },
  {
    icon: 'Factory',
    tag: 'China to Pakistan',
    title: 'China Import & Procurement',
    text: 'Direct factory sourcing in China, price negotiation, supplier verification, and consolidated shipping to Pakistan.',
    highlights: ['Direct Factory Negotiation', 'Supplier Verification', 'Consolidated Freight'],
    img: '/images/packaging-machinery.jpg',
  },
  {
    icon: 'ClipboardCheck',
    tag: 'Pre-Shipment Assurance',
    title: 'Quality Control & Inspection',
    text: 'On-site factory audits, sample approvals, and pre-shipment quality checks before goods leave the port.',
    highlights: ['On-Site Factory Audits', 'Sample Approval Workflow', 'Pre-Shipment Inspection'],
    img: '/images/custom-sourcing.jpg',
  },
  {
    icon: 'FileCheck2',
    tag: 'Regulatory Compliance',
    title: 'Customs & Documentation',
    text: 'Full compliance with Pakistan Single Window (PSW), Chamber of Commerce Certificates of Origin, and international shipping paperwork.',
    highlights: ['Pakistan Single Window (PSW)', 'Certificates of Origin', 'Bill of Lading & GD Filing'],
    img: '/images/hero-port.jpg',
  },
  {
    icon: 'PackageCheck',
    tag: 'B2B Trade Desk',
    title: 'General Order Supply & Trading',
    text: 'Reliable local and international B2B supply of essential commercial and industrial items.',
    highlights: ['Industrial & Commercial Items', 'Mid-Sized & Bulk Orders', 'Spec-Driven Sourcing'],
    img: '/images/hardware-supplies.jpg',
  },
];

export const WHY_CHOOSE_US: AdvantageItem[] = [
  {
    icon: 'Network',
    title: 'Verified Network',
    text: 'Direct partnerships with vetted mills, factories, and suppliers in Pakistan and China.',
  },
  {
    icon: 'ClipboardCheck',
    title: 'Quality Assurance',
    text: 'Strict pre-shipment inspections to ensure every container meets international standards.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Regulatory Compliance',
    text: 'Fully registered with FBR and Pakistan Single Window (PSW) for smooth Form-E and customs processing.',
  },
  {
    icon: 'Layers',
    title: 'Flexible Volume',
    text: 'Capable of handling both mid-sized commercial orders and bulk container shipments.',
  },
];

export const SUPPLIER_NETWORKS: { pakistan: SupplierRegion; china: SupplierRegion } = {
  pakistan: {
    badge: 'Export Manufacturing Corridor',
    title: 'Pakistan Manufacturing Partners',
    text: 'Our domestic supply base spans Pakistan’s core industrial clusters, ensuring consistent quality and export readiness across textiles, packaging, and commodities.',
    cities: ['Karachi', 'Faisalabad', 'Lahore'],
    points: [
      'Certified textile weaving, dyeing, and stitching mills in Karachi, Faisalabad, and Lahore.',
      'Dedicated non-woven bag manufacturing units equipped for high-volume export orders.',
      'Verified agricultural and commodity processors.',
    ],
    img: '/images/textiles-fabrics.jpg',
  },
  china: {
    badge: 'Import Procurement Corridor',
    title: 'China Sourcing Partners',
    text: 'Direct procurement channels across China’s premier manufacturing zones, giving Pakistani buyers transparent factory pricing and verified machinery quality.',
    cities: ['Guangzhou', 'Yiwu', 'Ningbo', 'Shanghai'],
    points: [
      'Direct relationships with machinery manufacturers and industrial equipment suppliers across key Chinese manufacturing hubs (Guangzhou, Yiwu, Ningbo, Shanghai).',
      'Quality-checked raw material and commercial goods factories.',
    ],
    img: '/images/industrial-equipment.jpg',
  },
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    initials: 'SM',
    name: 'Syeda Maha Zehra Jaffery',
    role: 'Proprietor & Founder',
    responsibilities: 'Oversees corporate governance, strategic direction, and international client relations.',
    department: 'Executive Leadership',
  },
  {
    initials: 'SR',
    name: 'Syed Raza Abbas Jaffery',
    role: 'Managing Director & Head of Trade',
    responsibilities:
      'Brings extensive industry experience in textile manufacturing, export costing, and China-Pakistan procurement.',
    department: 'Global Trade & Procurement',
  },
  {
    initials: 'ZZ',
    name: 'Zoha Zehra',
    role: 'Head of Fashion & Product Development',
    responsibilities: 'Manages product curation, textile specifications, and buyer sampling.',
    department: 'Product & Merchandising',
  },
  {
    initials: 'NZ',
    name: 'Neha Zehra',
    role: 'Operations & Documentation Manager',
    responsibilities: 'Handles export/import documentation, PSW compliance, and client coordination.',
    department: 'PSW & Trade Operations',
  },
  {
    initials: 'AM',
    name: 'Ali Mujtaba',
    role: 'Business Development & Logistics Lead',
    responsibilities: 'Drives market expansion, supplier coordination, and freight logistics.',
    department: 'Growth & Freight Logistics',
  },
];

export const COMPLIANCE_ITEMS: ComplianceItem[] = [
  {
    icon: 'BadgeCheck',
    title: 'FBR & NTN Registered Entity',
    text: 'Verified tax and corporate standing in Pakistan.',
  },
  {
    icon: 'FileCheck',
    title: 'PSW & WebOC Authorized',
    text: 'Seamless Form-E and customs GD processing.',
  },
  {
    icon: 'Landmark',
    title: 'Chamber of Commerce Documentation',
    text: 'Verified Certificates of Origin and trade compliance.',
  },
  {
    icon: 'ClipboardCheck',
    title: 'Pre-Shipment Quality Control',
    text: 'Factory audits, GSM checks, and container loading supervision before dispatch.',
  },
];

export const KEY_METRICS: MetricItem[] = [
  { value: 'PK ↔ CN', label: 'Dual Trade Corridor' },
  { value: '100%', label: 'Pre-Shipment Inspection' },
  { value: 'FOB / CIF / CNF', label: 'Global Shipping Terms' },
  { value: 'PSW & FBR', label: 'Compliant Operations' },
];

export const CREDENTIALS_TICKER = [
  'FBR Registered',
  'PSW Registered',
  'Form-E Documentation',
  'Pre-Shipment Inspection',
  'Pakistan ↔ China Corridor',
  'FOB / CIF / CNF',
];

export const PAGE_TITLES: Record<string, string> = {
  '/': 'Mahazna International | Import, Export & General Trading, Karachi',
  '/about': 'About Us | Mahazna International',
  '/products': 'Products | Mahazna International',
  '/services': 'Our Services | Mahazna International',
  '/suppliers': 'Our Suppliers | Mahazna International',
  '/team': 'Our Team | Mahazna International',
  '/contact': 'Contact Us | Mahazna International',
};
