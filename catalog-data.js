/* ══════════════════════════════════════════════════════════════════
   catalog-data.js — Curated Product Catalog & Sample Tracking Data
   Clean monochrome architectural SVG artwork + 16 products + 3 orders
   ══════════════════════════════════════════════════════════════════ */

const PRODUCT_ART = {
  headphones: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M40 82V66C40 38.4 62.4 16 90 16C117.6 16 140 38.4 140 66V82"/>
    <path d="M48 68C48 44.8 66.8 26 90 26C113.2 26 132 44.8 132 68" stroke-opacity="0.35"/>
    <rect x="28" y="76" width="22" height="44" rx="10" fill="currentColor" fill-opacity="0.08"/>
    <rect x="130" y="76" width="22" height="44" rx="10" fill="currentColor" fill-opacity="0.08"/>
    <line x1="40" y1="88" x2="40" y2="108" stroke-opacity="0.35"/>
    <line x1="140" y1="88" x2="140" y2="108" stroke-opacity="0.35"/>
  </svg>`,
  earbuds: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="44" y="42" width="92" height="68" rx="22" fill="currentColor" fill-opacity="0.06"/>
    <line x1="44" y1="68" x2="136" y2="68" stroke-opacity="0.4"/>
    <circle cx="72" cy="54" r="10"/>
    <circle cx="108" cy="54" r="10"/>
    <line x1="72" y1="64" x2="72" y2="82" stroke-opacity="0.5"/>
    <line x1="108" y1="64" x2="108" y2="82" stroke-opacity="0.5"/>
    <circle cx="90" cy="86" r="2.2" fill="currentColor"/>
  </svg>`,
  speaker: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="52" y="18" width="76" height="104" rx="8" fill="currentColor" fill-opacity="0.06"/>
    <circle cx="90" cy="46" r="14"/>
    <circle cx="90" cy="46" r="5" fill="currentColor" fill-opacity="0.15"/>
    <circle cx="90" cy="88" r="24"/>
    <circle cx="90" cy="88" r="10" fill="currentColor" fill-opacity="0.12"/>
  </svg>`,
  keyboard: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="16" y="38" width="148" height="64" rx="8" fill="currentColor" fill-opacity="0.06"/>
    <g stroke-opacity="0.55">
      <rect x="26" y="48" width="14" height="10" rx="2"/><rect x="44" y="48" width="14" height="10" rx="2"/>
      <rect x="62" y="48" width="14" height="10" rx="2"/><rect x="80" y="48" width="14" height="10" rx="2"/>
      <rect x="98" y="48" width="14" height="10" rx="2"/><rect x="116" y="48" width="14" height="10" rx="2"/>
      <rect x="134" y="48" width="20" height="10" rx="2"/>
      <rect x="26" y="64" width="20" height="10" rx="2"/><rect x="50" y="64" width="14" height="10" rx="2"/>
      <rect x="68" y="64" width="14" height="10" rx="2"/><rect x="86" y="64" width="14" height="10" rx="2"/>
      <rect x="104" y="64" width="14" height="10" rx="2"/><rect x="122" y="64" width="32" height="10" rx="2"/>
      <rect x="26" y="80" width="24" height="10" rx="2"/><rect x="54" y="80" width="62" height="10" rx="2"/>
      <rect x="120" y="80" width="14" height="10" rx="2"/><rect x="138" y="80" width="16" height="10" rx="2"/>
    </g>
  </svg>`,
  lamp: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M52 118H128" stroke-width="2.5"/>
    <rect x="68" y="110" width="44" height="8" rx="3" fill="currentColor" fill-opacity="0.1"/>
    <path d="M90 110L64 62L108 32"/>
    <path d="M98 24L134 46L122 54L92 36Z" fill="currentColor" fill-opacity="0.1"/>
    <line x1="118" y1="54" x2="108" y2="70" stroke-opacity="0.3" stroke-dasharray="3 4"/>
    <line x1="126" y1="50" x2="122" y2="68" stroke-opacity="0.3" stroke-dasharray="3 4"/>
  </svg>`,
  mouse: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="62" y="20" width="56" height="100" rx="28" fill="currentColor" fill-opacity="0.06"/>
    <line x1="90" y1="20" x2="90" y2="62" stroke-opacity="0.4"/>
    <line x1="62" y1="62" x2="118" y2="62" stroke-opacity="0.4"/>
    <rect x="86" y="34" width="8" height="16" rx="4" fill="currentColor" fill-opacity="0.25"/>
  </svg>`,
  deskmat: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="18" y="42" width="144" height="58" rx="6" fill="currentColor" fill-opacity="0.07"/>
    <rect x="26" y="50" width="128" height="42" rx="3" stroke-opacity="0.25" stroke-dasharray="4 4"/>
    <circle cx="132" cy="71" r="10" stroke-opacity="0.5"/>
  </svg>`,
  backpack: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M74 28V20C74 15.6 77.6 12 82 12H98C102.4 12 106 15.6 106 20V28"/>
    <rect x="46" y="28" width="88" height="96" rx="18" fill="currentColor" fill-opacity="0.06"/>
    <line x1="46" y1="62" x2="134" y2="62" stroke-opacity="0.4"/>
    <rect x="64" y="76" width="52" height="32" rx="6" stroke-opacity="0.6"/>
    <line x1="78" y1="88" x2="102" y2="88" stroke-opacity="0.4"/>
  </svg>`,
  wallet: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="34" y="34" width="112" height="74" rx="8" fill="currentColor" fill-opacity="0.07"/>
    <line x1="34" y1="54" x2="146" y2="54" stroke-opacity="0.45"/>
    <line x1="34" y1="72" x2="146" y2="72" stroke-opacity="0.45"/>
    <path d="M46 92H78" stroke-opacity="0.35"/>
    <path d="M78 34V26H130V34" stroke-opacity="0.4"/>
  </svg>`,
  duffel: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="24" y="48" width="132" height="60" rx="22" fill="currentColor" fill-opacity="0.06"/>
    <path d="M62 48V34C62 27.4 67.4 22 74 22H106C112.6 22 118 27.4 118 34V48"/>
    <line x1="24" y1="72" x2="156" y2="72" stroke-opacity="0.35"/>
    <line x1="62" y1="48" x2="62" y2="108" stroke-opacity="0.35"/>
    <line x1="118" y1="48" x2="118" y2="108" stroke-opacity="0.35"/>
  </svg>`,
  kettle: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M58 50H116L122 108H52L58 50Z" fill="currentColor" fill-opacity="0.07"/>
    <path d="M66 50V42H108V50"/>
    <circle cx="87" cy="36" r="4"/>
    <path d="M54 96C34 96 36 58 26 42"/>
    <path d="M118 58H134C142 58 144 66 144 76C144 86 140 94 130 94H120"/>
    <line x1="42" y1="114" x2="132" y2="114" stroke-width="2.5"/>
  </svg>`,
  tumbler: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M62 26H118L110 118H70L62 26Z" fill="currentColor" fill-opacity="0.07"/>
    <rect x="60" y="18" width="60" height="10" rx="3"/>
    <line x1="66" y1="54" x2="114" y2="54" stroke-opacity="0.3"/>
    <line x1="69" y1="90" x2="111" y2="90" stroke-opacity="0.3"/>
  </svg>`,
  grinder: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="58" y="20" width="64" height="24" rx="4" fill="currentColor" fill-opacity="0.08"/>
    <rect x="66" y="44" width="48" height="72" rx="6" fill="currentColor" fill-opacity="0.05"/>
    <line x1="66" y1="84" x2="114" y2="84" stroke-opacity="0.4"/>
    <circle cx="90" cy="64" r="8"/>
    <line x1="52" y1="118" x2="128" y2="118" stroke-width="2.5"/>
  </svg>`,
  watch: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="74" y="12" width="32" height="26" rx="4" stroke-opacity="0.5"/>
    <rect x="74" y="102" width="32" height="26" rx="4" stroke-opacity="0.5"/>
    <circle cx="90" cy="70" r="34" fill="currentColor" fill-opacity="0.06"/>
    <circle cx="90" cy="70" r="28" stroke-opacity="0.35"/>
    <line x1="90" y1="70" x2="90" y2="50"/>
    <line x1="90" y1="70" x2="106" y2="70"/>
    <circle cx="90" cy="70" r="2.5" fill="currentColor"/>
    <rect x="124" y="65" width="5" height="10" rx="1"/>
  </svg>`,
  sunglasses: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="24" y="50" width="56" height="40" rx="14" fill="currentColor" fill-opacity="0.1"/>
    <rect x="100" y="50" width="56" height="40" rx="14" fill="currentColor" fill-opacity="0.1"/>
    <path d="M80 62C84 56 96 56 100 62"/>
    <line x1="16" y1="58" x2="24" y2="58"/>
    <line x1="156" y1="58" x2="164" y2="58"/>
  </svg>`,
  riser: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="22" y="52" width="136" height="14" rx="3" fill="currentColor" fill-opacity="0.09"/>
    <path d="M34 66V102H46V66"/>
    <path d="M134 66V102H146V66"/>
    <rect x="58" y="84" width="64" height="14" rx="2" stroke-opacity="0.4" stroke-dasharray="3 3"/>
  </svg>`,
};

const CATALOG_PRODUCTS = [
  {
    id: 1,
    sku: 'KIN-HP-01',
    name: 'Reference Over-Ear Headphones',
    category: { name: 'Audio', slug: 'audio' },
    brand: { name: 'Kinetik', slug: 'kinetik' },
    price: 349.00,
    rating: 4.9,
    review_count: 148,
    quantity_in_stock: 42,
    is_featured: true,
    art: 'headphones',
    tag: 'Bestseller',
    description: 'Closed-back studio reference headphones milled from anodized aluminum with memory-foam lambskin cushions and 40-hour wireless playback.',
    specs: { Driver: '45mm Neodymium', Battery: '40 Hours', Weight: '286 g', Connectivity: 'Bluetooth 5.3 / USB-C' },
    variants: [
      { id: 101, sku: 'KIN-HP-01-BLK', name: 'Matte Black', price: 349.00, quantity_in_stock: 24 },
      { id: 102, sku: 'KIN-HP-01-SLV', name: 'Brushed Silver', price: 349.00, quantity_in_stock: 18 },
    ],
  },
  {
    id: 2,
    sku: 'KIN-EB-02',
    name: 'Studio Wireless Earbuds',
    category: { name: 'Audio', slug: 'audio' },
    brand: { name: 'Kinetik', slug: 'kinetik' },
    price: 189.00,
    rating: 4.7,
    review_count: 92,
    quantity_in_stock: 65,
    is_featured: true,
    art: 'earbuds',
    tag: 'New',
    description: 'Adaptive active noise cancellation paired with a pocketable matte charging case and dual beamforming microphones for crisp calls.',
    specs: { Driver: '11mm Dynamic', Battery: '8 + 24 Hours', Rating: 'IPX5', Charging: 'USB-C / Qi' },
    variants: [
      { id: 201, sku: 'KIN-EB-02-GRF', name: 'Graphite', price: 189.00, quantity_in_stock: 35 },
      { id: 202, sku: 'KIN-EB-02-STN', name: 'Warm Stone', price: 189.00, quantity_in_stock: 30 },
    ],
  },
  {
    id: 3,
    sku: 'FRM-KB-01',
    name: 'Tactile 75% Mechanical Keyboard',
    category: { name: 'Workspace', slug: 'workspace' },
    brand: { name: 'Formwork', slug: 'formwork' },
    price: 219.00,
    rating: 4.9,
    review_count: 204,
    quantity_in_stock: 31,
    is_featured: true,
    art: 'keyboard',
    tag: 'Bestseller',
    description: 'Gasket-mounted CNC aluminum chassis with hot-swappable switches, PBT double-shot keycaps, and tri-mode wireless connectivity.',
    specs: { Layout: '75% (82 Keys)', Case: 'CNC Aluminum', Battery: '4,000 mAh', Compatibility: 'macOS / Windows' },
    variants: [
      { id: 301, sku: 'FRM-KB-01-TAC', name: 'Charcoal / Tactile', price: 219.00, quantity_in_stock: 16 },
      { id: 302, sku: 'FRM-KB-01-LIN', name: 'Alabaster / Linear', price: 219.00, quantity_in_stock: 15 },
    ],
  },
  {
    id: 4,
    sku: 'HC-BP-01',
    name: 'Everyday Transit Backpack 22L',
    category: { name: 'Carry', slug: 'carry' },
    brand: { name: 'Harbor & Co', slug: 'harbor-co' },
    price: 225.00,
    rating: 4.8,
    review_count: 117,
    quantity_in_stock: 37,
    is_featured: true,
    art: 'backpack',
    tag: 'Featured',
    description: 'Weather-resistant ballistic nylon pack with a suspended 16-inch laptop sleeve, magnetic sternum strap, and quick-access top pocket.',
    specs: { Capacity: '22 Liters', Laptop: 'Up to 16"', Fabric: '840D Ballistic', Weight: '1.15 kg' },
    variants: [
      { id: 401, sku: 'HC-BP-01-BLK', name: 'Ballistic Black', price: 225.00, quantity_in_stock: 22 },
      { id: 402, sku: 'HC-BP-01-OLV', name: 'Field Olive', price: 225.00, quantity_in_stock: 15 },
    ],
  },
  {
    id: 5,
    sku: 'VES-KT-01',
    name: 'Gooseneck Pour-Over Kettle',
    category: { name: 'Home', slug: 'home' },
    brand: { name: 'Vespera', slug: 'vespera' },
    price: 148.00,
    rating: 4.8,
    review_count: 86,
    quantity_in_stock: 33,
    is_featured: true,
    art: 'kettle',
    tag: 'Featured',
    description: 'Variable-temperature electric kettle with a counterbalanced handle and precision spout designed for steady, controlled extraction.',
    specs: { Capacity: '0.9 Liters', TempRange: '40–100°C', Power: '1200W', Body: '304 Stainless' },
    variants: [
      { id: 501, sku: 'VES-KT-01-BLK', name: 'Matte Black', price: 148.00, quantity_in_stock: 20 },
      { id: 502, sku: 'VES-KT-01-WHT', name: 'Warm White', price: 148.00, quantity_in_stock: 13 },
    ],
  },
  {
    id: 6,
    sku: 'AN-WT-01',
    name: 'Minimal Field Watch 40mm',
    category: { name: 'Wearables', slug: 'wearables' },
    brand: { name: 'Atelier North', slug: 'atelier-north' },
    price: 295.00,
    rating: 4.9,
    review_count: 63,
    quantity_in_stock: 26,
    is_featured: true,
    art: 'watch',
    tag: 'Limited',
    description: 'Sapphire crystal field watch powered by a Swiss automatic movement inside a 316L brushed stainless case with 100m water resistance.',
    specs: { Case: '40mm 316L Steel', Crystal: 'Sapphire AR', Movement: 'Automatic', WaterResist: '10 ATM' },
    variants: [
      { id: 601, sku: 'AN-WT-01-BLK', name: 'Black Dial / Leather', price: 295.00, quantity_in_stock: 14 },
      { id: 602, sku: 'AN-WT-01-SLV', name: 'Silver Dial / Mesh', price: 315.00, quantity_in_stock: 12 },
    ],
  },
  {
    id: 7,
    sku: 'FRM-LM-02',
    name: 'Architectural Task Lamp',
    category: { name: 'Workspace', slug: 'workspace' },
    brand: { name: 'Formwork', slug: 'formwork' },
    price: 165.00,
    rating: 4.7,
    review_count: 54,
    quantity_in_stock: 28,
    is_featured: true,
    art: 'lamp',
    description: 'Articulated aluminum desk lamp with stepless dimming, adjustable color temperature (2700K–5000K), and weighted steel base.',
    specs: { CRI: '97+', Output: '850 Lumens', Range: '2700K–5000K', Finish: 'Anodized' },
    variants: [
      { id: 701, sku: 'FRM-LM-02-BLK', name: 'Anodized Black', price: 165.00, quantity_in_stock: 18 },
      { id: 702, sku: 'FRM-LM-02-BRZ', name: 'Dark Bronze', price: 175.00, quantity_in_stock: 10 },
    ],
  },
  {
    id: 8,
    sku: 'MON-SP-01',
    name: 'Acoustic Bookshelf Speaker',
    category: { name: 'Audio', slug: 'audio' },
    brand: { name: 'Monolith', slug: 'monolith' },
    price: 279.00,
    rating: 4.8,
    review_count: 41,
    quantity_in_stock: 19,
    is_featured: true,
    art: 'speaker',
    description: 'Compact powered monitor crafted in real wood veneer with optical, RCA, and lossless wireless inputs for living rooms and desks.',
    specs: { Power: '60W Class-D', Tweeter: '1" Silk Dome', Woofer: '4" Kevlar', Inputs: 'Optical / RCA / BT' },
    variants: [
      { id: 801, sku: 'MON-SP-01-WAL', name: 'Walnut / Charcoal', price: 279.00, quantity_in_stock: 11 },
      { id: 802, sku: 'MON-SP-01-OAK', name: 'Natural Oak', price: 279.00, quantity_in_stock: 8 },
    ],
  },
  {
    id: 9,
    sku: 'MON-MS-03',
    name: 'Precision Wireless Mouse',
    category: { name: 'Workspace', slug: 'workspace' },
    brand: { name: 'Monolith', slug: 'monolith' },
    price: 109.00,
    rating: 4.6,
    review_count: 79,
    quantity_in_stock: 54,
    is_featured: false,
    art: 'mouse',
    description: 'Sculpted ergonomic wireless mouse featuring a machined aluminum scroll wheel, 26K optical sensor, and 70-day battery life.',
    specs: { Sensor: '26,000 DPI', Battery: '70 Days', Weight: '92 g', Devices: 'Up to 3 Paired' },
    variants: [
      { id: 901, sku: 'MON-MS-03-OBS', name: 'Obsidian', price: 109.00, quantity_in_stock: 34 },
      { id: 902, sku: 'MON-MS-03-SLT', name: 'Cool Slate', price: 109.00, quantity_in_stock: 20 },
    ],
  },
  {
    id: 10,
    sku: 'AN-DK-04',
    name: 'Wool Felt Desk Mat',
    category: { name: 'Workspace', slug: 'workspace' },
    brand: { name: 'Atelier North', slug: 'atelier-north' },
    price: 68.00,
    rating: 4.8,
    review_count: 132,
    quantity_in_stock: 80,
    is_featured: false,
    art: 'deskmat',
    description: 'Merino wool felt desk pad backed with natural anti-slip cork to dampen keystroke acoustics and frame your workspace.',
    specs: { Material: '100% Merino Wool', Backing: 'Natural Cork', Thickness: '3 mm', Origin: 'Germany' },
    variants: [
      { id: 1001, sku: 'AN-DK-04-MED', name: 'Medium (70×30 cm)', price: 68.00, quantity_in_stock: 45 },
      { id: 1002, sku: 'AN-DK-04-LRG', name: 'Large (90×40 cm)', price: 84.00, quantity_in_stock: 35 },
    ],
  },
  {
    id: 11,
    sku: 'HC-WL-02',
    name: 'Full-Grain Leather Cardholder',
    category: { name: 'Carry', slug: 'carry' },
    brand: { name: 'Harbor & Co', slug: 'harbor-co' },
    price: 79.00,
    rating: 4.7,
    review_count: 164,
    quantity_in_stock: 92,
    is_featured: false,
    art: 'wallet',
    description: 'Vegetable-tanned Italian leather slim wallet holding up to 8 cards and folded bills, finished with burnished edges.',
    specs: { Capacity: '6–8 Cards', Leather: 'Full-Grain Veg-Tan', Profile: '7 mm Slim', Lining: 'RFID Shielded' },
    variants: [
      { id: 1101, sku: 'HC-WL-02-CGN', name: 'Cognac', price: 79.00, quantity_in_stock: 46 },
      { id: 1102, sku: 'HC-WL-02-ESP', name: 'Espresso', price: 79.00, quantity_in_stock: 46 },
    ],
  },
  {
    id: 12,
    sku: 'HC-WF-03',
    name: 'Weekender Duffel 40L',
    category: { name: 'Carry', slug: 'carry' },
    brand: { name: 'Harbor & Co', slug: 'harbor-co' },
    price: 265.00,
    rating: 4.9,
    review_count: 48,
    quantity_in_stock: 21,
    is_featured: false,
    art: 'duffel',
    tag: 'New',
    description: 'Carry-on compliant travel duffel built from waxed cotton canvas with full-grain leather handles and a luggage pass-through sleeve.',
    specs: { Capacity: '40 Liters', CarryOn: 'Yes (Domestic/Intl)', Fabric: '18oz Waxed Canvas', Hardware: 'Matte Brass' },
    variants: [
      { id: 1201, sku: 'HC-WF-03-CHR', name: 'Charcoal Canvas', price: 265.00, quantity_in_stock: 13 },
      { id: 1202, sku: 'HC-WF-03-SND', name: 'Sand Canvas', price: 265.00, quantity_in_stock: 8 },
    ],
  },
  {
    id: 13,
    sku: 'VES-MG-02',
    name: 'Double-Wall Ceramic Tumbler',
    category: { name: 'Home', slug: 'home' },
    brand: { name: 'Vespera', slug: 'vespera' },
    price: 42.00,
    rating: 4.7,
    review_count: 211,
    quantity_in_stock: 110,
    is_featured: false,
    art: 'tumbler',
    description: 'Insulated ceramic-coated tumbler with a leak-proof twist lid that preserves true coffee aromatics without metallic aftertaste.',
    specs: { Volume: '355 ml (12 oz)', HeatHold: '12 Hours', Lining: 'True-Taste Ceramic', Care: 'Hand Wash' },
    variants: [
      { id: 1301, sku: 'VES-MG-02-ASH', name: 'Ash Grey', price: 42.00, quantity_in_stock: 60 },
      { id: 1302, sku: 'VES-MG-02-CLY', name: 'Terracotta Clay', price: 42.00, quantity_in_stock: 50 },
    ],
  },
  {
    id: 14,
    sku: 'VES-GR-03',
    name: 'Precision Burr Coffee Grinder',
    category: { name: 'Home', slug: 'home' },
    brand: { name: 'Vespera', slug: 'vespera' },
    price: 235.00,
    rating: 4.8,
    review_count: 67,
    quantity_in_stock: 18,
    is_featured: false,
    art: 'grinder',
    description: 'Quiet 64mm flat-burr electric grinder featuring 41 stepped settings, anti-static ionizer, and magnetic grounds catch cup.',
    specs: { Burrs: '64mm Flat Steel', Settings: '41 Steps', Hopper: '100 g', Noise: '62 dB' },
    variants: [
      { id: 1401, sku: 'VES-GR-03-BLK', name: 'Matte Black', price: 235.00, quantity_in_stock: 12 },
      { id: 1402, sku: 'VES-GR-03-STN', name: 'Stone Silver', price: 235.00, quantity_in_stock: 6 },
    ],
  },
  {
    id: 15,
    sku: 'AN-SG-02',
    name: 'Acetate Polarized Sunglasses',
    category: { name: 'Wearables', slug: 'wearables' },
    brand: { name: 'Atelier North', slug: 'atelier-north' },
    price: 158.00,
    rating: 4.6,
    review_count: 52,
    quantity_in_stock: 44,
    is_featured: false,
    art: 'sunglasses',
    description: 'Hand-finished Italian cellulose acetate frames fitted with polarized CR-39 UV400 lenses and five-barrel hinges.',
    specs: { Lenses: 'Polarized CR-39', Frame: 'Italian Acetate', UV: '100% UV400', Fit: 'Medium / 50-21' },
    variants: [
      { id: 1501, sku: 'AN-SG-02-TOR', name: 'Dark Tortoise', price: 158.00, quantity_in_stock: 24 },
      { id: 1502, sku: 'AN-SG-02-BLK', name: 'Piano Black', price: 158.00, quantity_in_stock: 20 },
    ],
  },
  {
    id: 16,
    sku: 'MON-ST-04',
    name: 'Aluminum Monitor Riser',
    category: { name: 'Workspace', slug: 'workspace' },
    brand: { name: 'Monolith', slug: 'monolith' },
    price: 139.00,
    rating: 4.8,
    review_count: 74,
    quantity_in_stock: 39,
    is_featured: false,
    art: 'riser',
    description: 'Single-piece bead-blasted aluminum shelf elevating your display by 9 cm with generous clearance underneath for keyboards or docks.',
    specs: { Dimensions: '56 × 22 × 9 cm', Load: 'Up to 25 kg', Material: '5mm Aluminum', Feet: 'Silicone Pads' },
    variants: [
      { id: 1601, sku: 'MON-ST-04-SLV', name: 'Natural Aluminum', price: 139.00, quantity_in_stock: 22 },
      { id: 1602, sku: 'MON-ST-04-GRY', name: 'Space Grey', price: 139.00, quantity_in_stock: 17 },
    ],
  },
];

// Infer SVG illustration key for API-loaded products based on name/category
function getProductArt(product) {
  if (product.art && PRODUCT_ART[product.art]) return PRODUCT_ART[product.art];
  const s = `${product.name || ''} ${product.category?.name || ''}`.toLowerCase();
  if (s.includes('earbud') || s.includes('pod')) return PRODUCT_ART.earbuds;
  if (s.includes('headphone') || s.includes('audio')) return PRODUCT_ART.headphones;
  if (s.includes('speaker')) return PRODUCT_ART.speaker;
  if (s.includes('keyboard')) return PRODUCT_ART.keyboard;
  if (s.includes('lamp') || s.includes('light')) return PRODUCT_ART.lamp;
  if (s.includes('mouse')) return PRODUCT_ART.mouse;
  if (s.includes('mat') || s.includes('pad')) return PRODUCT_ART.deskmat;
  if (s.includes('riser') || s.includes('stand')) return PRODUCT_ART.riser;
  if (s.includes('backpack') || s.includes('pack')) return PRODUCT_ART.backpack;
  if (s.includes('duffel') || s.includes('weekender')) return PRODUCT_ART.duffel;
  if (s.includes('wallet') || s.includes('cardholder')) return PRODUCT_ART.wallet;
  if (s.includes('kettle')) return PRODUCT_ART.kettle;
  if (s.includes('tumbler') || s.includes('mug')) return PRODUCT_ART.tumbler;
  if (s.includes('grinder')) return PRODUCT_ART.grinder;
  if (s.includes('watch')) return PRODUCT_ART.watch;
  if (s.includes('sunglass') || s.includes('glass')) return PRODUCT_ART.sunglasses;
  return PRODUCT_ART.riser;
}

const SAMPLE_TRACKING = {
  'APX-2026-4819': {
    order_number: 'APX-2026-4819',
    status: 'shipped',
    carrier: 'DHL Express',
    tracking_number: 'DHL-8841-9023-US',
    estimated_delivery: 'Dec 29, 2026',
    destination: 'San Francisco, CA',
    placed_at: 'Dec 24, 2026',
    total: 568.00,
    items: [
      { name: 'Reference Over-Ear Headphones', variant: 'Matte Black', quantity: 1, price: 349.00, art: 'headphones' },
      { name: 'Tactile 75% Mechanical Keyboard', variant: 'Charcoal / Tactile', quantity: 1, price: 219.00, art: 'keyboard' },
    ],
    events: [
      { title: 'Departed regional sorting facility', desc: 'Package is in transit to the local delivery hub.', location: 'Oakland, CA', time: 'Dec 26, 2026 · 08:42 AM', current: true },
      { title: 'Arrived at regional sorting facility', desc: 'Scanned and cleared for express routing.', location: 'Oakland, CA', time: 'Dec 25, 2026 · 11:18 PM' },
      { title: 'Picked up by carrier', desc: 'Handed over to DHL Express.', location: 'Portland, OR', time: 'Dec 25, 2026 · 03:05 PM' },
      { title: 'Packed at fulfillment center', desc: 'Quality checked and sealed for dispatch.', location: 'Portland, OR', time: 'Dec 24, 2026 · 06:20 PM' },
      { title: 'Order confirmed', desc: 'Payment authorized and order queued for fulfillment.', location: 'Online Store', time: 'Dec 24, 2026 · 02:11 PM' },
    ],
  },
  'APX-2026-4702': {
    order_number: 'APX-2026-4702',
    status: 'delivered',
    carrier: 'UPS Ground',
    tracking_number: '1Z999AA10123456784',
    estimated_delivery: 'Delivered Dec 22, 2026',
    destination: 'Brooklyn, NY',
    placed_at: 'Dec 18, 2026',
    total: 295.00,
    items: [
      { name: 'Minimal Field Watch 40mm', variant: 'Black Dial / Leather', quantity: 1, price: 295.00, art: 'watch' },
    ],
    events: [
      { title: 'Delivered', desc: 'Left securely at front reception desk.', location: 'Brooklyn, NY', time: 'Dec 22, 2026 · 02:14 PM', current: true },
      { title: 'Out for delivery', desc: 'Loaded onto local delivery vehicle.', location: 'Brooklyn, NY', time: 'Dec 22, 2026 · 07:50 AM' },
      { title: 'In transit', desc: 'Departed Newark distribution center.', location: 'Newark, NJ', time: 'Dec 21, 2026 · 09:30 PM' },
      { title: 'Packed & dispatched', desc: 'Shipment label created and handed to UPS.', location: 'Chicago, IL', time: 'Dec 19, 2026 · 04:45 PM' },
      { title: 'Order confirmed', desc: 'Payment verified and order received.', location: 'Online Store', time: 'Dec 18, 2026 · 01:02 PM' },
    ],
  },
  'APX-2026-4590': {
    order_number: 'APX-2026-4590',
    status: 'processing',
    carrier: 'FedEx Home',
    tracking_number: 'FX-5510-3328-91',
    estimated_delivery: 'Dec 31, 2026',
    destination: 'Austin, TX',
    placed_at: 'Dec 26, 2026',
    total: 225.00,
    items: [
      { name: 'Everyday Transit Backpack 22L', variant: 'Field Olive', quantity: 1, price: 225.00, art: 'backpack' },
    ],
    events: [
      { title: 'Preparing shipment', desc: 'Items picked and undergoing final quality inspection.', location: 'Dallas, TX', time: 'Dec 26, 2026 · 05:10 PM', current: true },
      { title: 'Order confirmed', desc: 'Payment authorized and sent to warehouse.', location: 'Online Store', time: 'Dec 26, 2026 · 11:24 AM' },
    ],
  },
};
