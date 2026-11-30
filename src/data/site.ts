export type CategoryFamily =
  | "hardware"
  | "electrical"
  | "structure"
  | "materials"
  | "accessories";

export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductVariant = {
  label: string;
  finish?: string;
  size?: string;
  sku?: string;
  imageIndex?: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  badge?: string;
  categoryId: string;
  categoryTitle: string;
  family: CategoryFamily;
  type: string;
  summary: string;
  description: string;
  features: string[];
  specs: ProductSpec[];
  variants?: ProductVariant[];
  tags: string[];
  images: string[];
  referencePageIds: string[];
};

export type Category = {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  badge?: string;
  accent: string;
  tone: string;
  family: CategoryFamily;
  items: string[];
  cataloguePageIds: string[];
  images: string[];
};

export type Store = {
  name: string;
  type: string;
  address: string;
  city: string;
  mapsUrl: string;
};

export type CataloguePage = {
  id: string;
  title: string;
  section: string;
  image: string;
};

export const BRAND = {
  name: "Dharamdas Trading Company",
  shortName: "DTC",
  supportLabel: "Dharamdas Fancy Centre",
  phone: "+91 99000 00278",
  phoneHref: "tel:+919900000278",
  phoneRaw: "919900000278",
  email: "ramdharamdas@gmail.com",
  emailHref: "mailto:ramdharamdas@gmail.com",
  whatsappHref:
    "https://wa.me/919900000278?text=Hello%2C%20I%20have%20an%20enquiry%20about%20your%20sofa%20hardware%20products.",
  city: "Bengaluru, India",
  intro:
    "Dharamdas Trading Company is a supply partner for recliner parts, sofa legs, trims, tools, springs, fasteners, and upholstery materials.",
};

export const STATS = [
  { value: "30+", label: "Years in business" },
  { value: "500+", label: "Products stocked" },
  { value: "2", label: "Store locations" },
  { value: "1000+", label: "Customer enquiries served" },
];

export const STORES: Store[] = [
  {
    name: "VV Puram Store",
    type: "Main Store",
    address: "No. 128/2, Dr. A N K Rao Road, VV Puram",
    city: "Bengaluru 560004",
    mapsUrl: "https://maps.google.com/?q=VV+Puram+Bengaluru",
  },
  {
    name: "Ullal Main Road",
    type: "Warehouse and Sales",
    address:
      "No. 85, Venkateshappa Gangamma Complex, Ullal Main Road, Jnanajyothi Nagar, next to KFC, below SBI Bank",
    city: "Bengaluru 560056",
    mapsUrl:
      "https://maps.google.com/?q=Ullal+Main+Road+Jnanajyothi+Nagar+Bengaluru",
  },
];

export const BRANDS = [
  "Century Foam",
  "Madura Coats",
  "Vardhman A&E",
  "KAYMO",
  "Miles",
  "Polygrip",
  "Innfix",
  "Groz-Beckert",
  "Veer",
  "Rapid",
];

export const SPECIALIZATIONS = [
  {
    title: "Manufacturer",
    summary:
      "Staple pins, hog rings, and zig-zag springs are part of the in-house supply backbone.",
    items: [
      "80 / 100 / 90 / 23-8 staple series",
      "C hog rings and C24 pins",
      "Black and gold zig-zag springs",
    ],
  },
  {
    title: "Stockist",
    summary:
      "Core materials and dependable brands are kept moving for repeat workshop demand.",
    items: [
      "Pocket springs",
      "Century Foam grades",
      "Madura Coats and Vardhman A&E threads",
    ],
  },
  {
    title: "Dealer",
    summary:
      "A broad working range for sofa makers, upholsterers, carpenters, and designers.",
    items: [
      "Professional upholstery tools",
      "Sofa hardware and accessories",
      "Thread, zipper, and trim supplies",
    ],
  },
];

const catalogueMeta = [
  { id: "01", title: "Cover", section: "Brand identity" },
  { id: "02", title: "Recliners", section: "Mechanisms" },
  { id: "03", title: "Recliners and Accessories", section: "Components" },
  { id: "04", title: "Recliner Accessories", section: "Power and controls" },
  { id: "05", title: "Chairs and Frames", section: "Structural components" },
  { id: "06", title: "Chairs and Frames", section: "Bases and swivels" },
  { id: "07", title: "Accessories", section: "Decorative hardware" },
  { id: "08", title: "Fancy Items", section: "Trim and piping" },
  { id: "09", title: "Fancy Legs", section: "Leg collection one" },
  { id: "10", title: "Fancy Legs", section: "Leg collection two" },
  { id: "11", title: "Fancy Legs", section: "Corner legs" },
  { id: "12", title: "Accessories", section: "Springs and rings" },
  { id: "13", title: "Tools", section: "Workshop tools" },
  { id: "14", title: "Staple Pins and Springs", section: "Fasteners" },
  { id: "15", title: "Zip and Runners", section: "Closures" },
  { id: "16", title: "Elastic and Fabric", section: "Materials" },
  { id: "17", title: "Threads and Accessories", section: "Sewing supplies" },
  { id: "18", title: "Accessories", section: "Electronics" },
  { id: "19", title: "Sofa Legs", section: "Premium metal legs" },
  { id: "20", title: "Contact and Info", section: "Company details" },
];

export const CATALOGUE_PAGES: CataloguePage[] = catalogueMeta.map((page, index) => ({
  ...page,
  image: `/catalogue/page-${String(index).padStart(3, "0")}.jpg`,
}));

export const CATALOGUE_FILE = "/catalogue/dtc-catalogue.pdf";

const cataloguePageMap = new Map(CATALOGUE_PAGES.map((page) => [page.id, page]));

function imageForPage(pageId: string) {
  return cataloguePageMap.get(pageId)?.image ?? CATALOGUE_PAGES[0].image;
}

function rotateImages(pageIds: string[], offset: number) {
  if (pageIds.length <= 1) {
    return pageIds.map(imageForPage);
  }

  return pageIds.map((_, index) => imageForPage(pageIds[(index + offset) % pageIds.length]));
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const rawCategories = [
  {
    id: "recliners",
    slug: "recliners",
    code: "RC",
    title: "Recliners",
    subtitle: "Mechanisms and frames",
    summary:
      "Complete recliner frames, push-back systems, wall-hugger mechanisms, and structural recliner hardware.",
    badge: "Best seller",
    accent: "#bf622c",
    tone: "#f9ece3",
    family: "hardware" as const,
    cataloguePageIds: ["02", "03", "04"],
    items: [
      "Push-back frame",
      "Manual recliner mechanism",
      "Wall hugger system",
      "Cup holder insert",
      "Headrest bracket",
      "Footrest assembly",
    ],
  },
  {
    id: "recliner-accessories",
    slug: "recliner-accessories",
    code: "EL",
    title: "Recliner Accessories",
    subtitle: "Power and electronics",
    summary:
      "Electric motors, hand controls, power units, chargers, wireless remotes, and control modules.",
    accent: "#2563eb",
    tone: "#e9f1ff",
    family: "electrical" as const,
    cataloguePageIds: ["03", "04", "18"],
    items: [
      "Dual motor set",
      "Hand control keypad",
      "USB charging port",
      "Control box unit",
      "Wireless remote receiver",
      "LED cup holder light",
    ],
  },
  {
    id: "chairs-frames",
    slug: "chairs-frames",
    code: "FR",
    title: "Chairs and Frames",
    subtitle: "Structural components",
    summary:
      "Swivel bases, chair frames, ottoman frames, back assemblies, and connector hardware.",
    accent: "#7c3aed",
    tone: "#f1eaff",
    family: "structure" as const,
    cataloguePageIds: ["05", "06"],
    items: [
      "Swivel base plate",
      "Chair shell frame",
      "Ottoman base frame",
      "Rotation disc",
      "Frame connector set",
      "Back support assembly",
    ],
  },
  {
    id: "fancy-legs",
    slug: "fancy-legs",
    code: "FL",
    title: "Fancy Legs",
    subtitle: "Decorative furniture legs",
    summary:
      "Design-led sofa and furniture legs from 2 inch to 7 inch in brushed gold, matte black, rose gold, and chrome finishes.",
    badge: "New arrivals",
    accent: "#ce6a2c",
    tone: "#fdf0e6",
    family: "hardware" as const,
    cataloguePageIds: ["09", "10", "11"],
    items: [
      "Y-shape corner leg",
      "L-shape box corner leg",
      "Wire fan corner leg",
      "Cylindrical drum pillar leg",
      "Ball sphere sofa leg",
      "Tulip goblet and cabriole leg",
    ],
  },
  {
    id: "sofa-legs",
    slug: "sofa-legs",
    code: "SL",
    title: "Sofa Legs",
    subtitle: "Premium metal & wood legs",
    summary:
      "Load-rated metal and solid-wood sofa legs from 4 inch to 14 inch, including tapered angled, V-shape, trumpet, and brass-tip designs.",
    accent: "#1f8f56",
    tone: "#eaf7ef",
    family: "hardware" as const,
    cataloguePageIds: ["19", "10", "11"],
    items: [
      "Tapered angled metal leg",
      "Wooden cone leg with brass tip",
      "V-shape and hairpin sofa leg",
      "Trumpet pedestal leg",
      "X-cross metal sofa leg",
      "Adjustable glide leg",
    ],
  },
  {
    id: "accessories",
    slug: "accessories",
    code: "AX",
    title: "Accessories",
    subtitle: "Decorative hardware",
    summary:
      "Handles, knobs, rosettes, knockers, tufting buttons, trim clips, and decorative details.",
    accent: "#d62e63",
    tone: "#ffe8f0",
    family: "accessories" as const,
    cataloguePageIds: ["07", "12", "18"],
    items: [
      "Decorative handle",
      "Metal rosette",
      "Tufting button",
      "Lion head knocker",
      "Trim clip",
      "Stud strip",
    ],
  },
  {
    id: "fancy-items",
    slug: "fancy-items",
    code: "FI",
    title: "Fancy Items",
    subtitle: "Trim and piping",
    summary:
      "Decorative piping, welt cord, corner pieces, metal trims, and finishing details for upholstery work.",
    accent: "#1186a0",
    tone: "#e7f8fb",
    family: "accessories" as const,
    cataloguePageIds: ["08", "07"],
    items: [
      "Decorative piping",
      "Welt cord roll",
      "Gimp braid trim",
      "Metal trim strip",
      "Corner angle piece",
      "Decorative nail set",
    ],
  },
  {
    id: "springs-staples",
    slug: "springs-staples",
    code: "SS",
    title: "Springs and Staples",
    subtitle: "Structural support",
    summary:
      "Staple pins, zig-zag springs, pocket springs, and hog rings for upholstery and furniture production.",
    badge: "Manufactured",
    accent: "#a65b24",
    tone: "#f7e9de",
    family: "structure" as const,
    cataloguePageIds: ["12", "14"],
    items: [
      "80 series staples",
      "100 series staples",
      "Pocket spring unit",
      "Zig-zag spring",
      "C hog ring pack",
      "C24 pin box",
    ],
  },
  {
    id: "tools",
    slug: "tools",
    code: "TL",
    title: "Tools",
    subtitle: "Workshop equipment",
    summary:
      "Staplers, tackers, scissors, regulators, tack pullers, and upholstery workshop tools.",
    accent: "#5b3fd1",
    tone: "#eee8ff",
    family: "structure" as const,
    cataloguePageIds: ["13", "14"],
    items: [
      "Pneumatic stapler",
      "Manual tacker",
      "Upholstery scissors",
      "Regulator tool",
      "Tack puller",
      "Web stretcher",
    ],
  },
  {
    id: "elastic-fabric",
    slug: "elastic-fabric",
    code: "EF",
    title: "Elastic and Fabric",
    subtitle: "Upholstery materials",
    summary:
      "Elastic webbing, seat ribbons, adhesives, and supporting materials for professional upholstery.",
    accent: "#2f9d60",
    tone: "#ebf8f0",
    family: "materials" as const,
    cataloguePageIds: ["16", "17"],
    items: [
      "Elastic webbing roll",
      "Seat ribbon",
      "Polygrip adhesive",
      "Innfix adhesive",
      "Foam bonding glue",
      "Cambric base cloth",
    ],
  },
  {
    id: "threads",
    slug: "threads",
    code: "TH",
    title: "Threads and Accessories",
    subtitle: "Sewing supplies",
    summary:
      "Madura Coats, Vardhman A&E, nylon thread counts, needles, bobbins, and sewing support items.",
    accent: "#c83660",
    tone: "#ffeaf1",
    family: "materials" as const,
    cataloguePageIds: ["17", "16"],
    items: [
      "Madura upholstery thread",
      "Vardhman A&E thread",
      "Nylon Tkt 20 cone",
      "Nylon Tkt 40 cone",
      "Upholstery needle pack",
      "Industrial bobbin set",
    ],
  },
  {
    id: "zip-runners",
    slug: "zip-runners",
    code: "ZR",
    title: "Zip and Runners",
    subtitle: "Closures and fasteners",
    summary:
      "Industrial zippers, runners, hook-and-eye tape, zipper tools, and closure hardware for covers and cushions.",
    accent: "#137f99",
    tone: "#e6f8fb",
    family: "accessories" as const,
    cataloguePageIds: ["15", "17"],
    items: [
      "Industrial zipper roll",
      "Zip runner set",
      "Continuous zip tape",
      "Hook-and-eye tape",
      "Zip plier",
      "End clip set",
    ],
  },
];

export const CATEGORIES: Category[] = rawCategories.map((category) => ({
  ...category,
  images: category.cataloguePageIds.map(imageForPage),
}));

const CATEGORY_BRANDS: Record<string, string[]> = {
  recliners: ["Miles", "Veer", "Rapid"],
  "recliner-accessories": ["Miles", "Rapid", "Veer"],
  "chairs-frames": ["Miles", "Veer", "Rapid"],
  "fancy-legs": ["Veer", "Rapid", "Miles"],
  "sofa-legs": ["Veer", "Rapid", "Miles"],
  accessories: ["Rapid", "Miles", "Veer"],
  "fancy-items": ["Rapid", "Innfix", "Polygrip"],
  "springs-staples": ["Rapid", "Veer", "Miles"],
  tools: ["KAYMO", "Miles", "Rapid"],
  "elastic-fabric": ["Polygrip", "Innfix", "Century Foam"],
  threads: ["Madura Coats", "Vardhman A&E", "Groz-Beckert"],
  "zip-runners": ["Groz-Beckert", "Rapid", "Veer"],
};

const FAMILY_DESCRIPTIONS: Record<CategoryFamily, string> = {
  hardware: "Metal hardware for frames, legs, mechanisms, and daily assembly work.",
  electrical: "Power-ready recliner controls and motion accessories for modern seating.",
  structure: "Workshop essentials for frame support, fastening, and upholstery production.",
  materials: "Consumables and upholstery materials used in repeat workshop purchasing.",
  accessories: "Decorative and finishing components for trims, closures, and visible detailing.",
};

function buildProductDescription(category: Category, item: string, brand: string) {
  return `${item} from the ${category.title} range, supplied through ${brand} for ${category.subtitle.toLowerCase()} work. Suitable for workshop restocking, custom builds, and ongoing furniture production.`;
}

function buildProductFeatures(category: Category, item: string, pageIds: string[]) {
  return [
    `${item} suited to ${category.subtitle.toLowerCase()} work and repeat fabrication demand.`,
    `Referenced across catalogue pages ${pageIds.join(", ")} for quick visual matching during enquiry.`,
    `Available for walk-in purchase, phone confirmation, and bulk requirement planning from both Bengaluru locations.`,
  ];
}

function buildProductSpecs(category: Category, brand: string, pageIds: string[]) {
  return [
    { label: "Range", value: category.title },
    { label: "Family", value: category.family },
    { label: "Brand line", value: brand },
    { label: "Catalogue ref", value: pageIds.join(", ") },
    { label: "Application", value: category.subtitle },
    { label: "Supply mode", value: "Retail, repeat orders, and project enquiries" },
  ];
}

function buildProductTags(category: Category, brand: string, item: string) {
  return [brand, category.title, item.split(" ").slice(-1)[0] ?? category.code];
}

const STUDIO_IMAGES: Record<string, string[]> = {
  "recliners-push-back-frame": [
    "/products/recliners-push-back-frame/1.jpg",
    "/products/recliners-push-back-frame/2.jpg",
    "/products/recliners-push-back-frame/3.jpg",
    "/products/recliners-push-back-frame/4.jpg",
  ],
  "recliners-manual-recliner-mechanism": [
    "/products/recliners-manual-recliner-mechanism/1.jpg",
    "/products/recliners-manual-recliner-mechanism/2.jpg",
    "/products/recliners-manual-recliner-mechanism/3.jpg",
    "/products/recliners-manual-recliner-mechanism/4.jpg",
  ],
  "recliners-wall-hugger-system": [
    "/products/recliners-wall-hugger-system/1.jpg",
    "/products/recliners-wall-hugger-system/2.jpg",
    "/products/recliners-wall-hugger-system/3.jpg",
    "/products/recliners-wall-hugger-system/4.jpg",
  ],
  "chairs-frames-swivel-base-plate": [
    "/products/chairs-frames-swivel-base-plate/1.jpg",
    "/products/chairs-frames-swivel-base-plate/2.jpg",
    "/products/chairs-frames-swivel-base-plate/3.jpg",
    "/products/chairs-frames-swivel-base-plate/4.jpg",
  ],
  "fancy-legs-y-shape-corner-leg": [
    "/products/sofa-legs-y-shape-corner-leg/1.jpg",
    "/products/sofa-legs-y-shape-corner-leg/2.jpg",
    "/products/sofa-legs-y-shape-corner-leg/3.jpg",
    "/products/sofa-legs-y-shape-corner-leg/4.jpg",
  ],
};

const PRODUCT_VARIANTS: Record<string, ProductVariant[]> = {
  "recliners-push-back-frame": [
    { label: "Standard Manual", finish: "Matte Black Steel", size: "Single Seater", sku: "DTC-RC-PB01" },
  ],
  "recliners-manual-recliner-mechanism": [
    { label: "Handle Release", finish: "Powder-Coated Black", size: "Standard", sku: "DTC-RC-MN01", imageIndex: 0 },
    { label: "Cable Release", finish: "Powder-Coated Black", size: "Standard", sku: "DTC-RC-MN02", imageIndex: 1 },
  ],
  "recliners-wall-hugger-system": [
    { label: "Single Seater", finish: "Black Steel", size: "Zero-Clearance", sku: "DTC-RC-WH01" },
    { label: "3-Seater Pair", finish: "Black Steel", size: "Zero-Clearance", sku: "DTC-RC-WH03" },
  ],
  "recliner-accessories-dual-motor-set": [
    { label: "Single Motor", finish: "Black Actuator", size: "24V DC", sku: "DTC-EL-MT01" },
    { label: "Dual Motor Set", finish: "Black Actuator", size: "24V DC", sku: "DTC-EL-MT02" },
  ],
  "recliner-accessories-hand-control-keypad": [
    { label: "2-Button Oval", finish: "Chrome / Black", size: "Wired", sku: "DTC-EL-KP02" },
    { label: "5-Button + USB", finish: "Brushed Steel", size: "Wired", sku: "DTC-EL-KP05" },
  ],
  "chairs-frames-swivel-base-plate": [
    { label: "Matte Black Ring", finish: "Matte Black", size: "22 inch", sku: "DTC-FR-SW01", imageIndex: 0 },
    { label: "Brushed Gold Ring", finish: "Brushed Gold", size: "22 inch", sku: "DTC-FR-SW02" },
    { label: "Rose Gold Ring", finish: "Rose Gold", size: "22 inch", sku: "DTC-FR-SW03" },
  ],
  "fancy-legs-y-shape-corner-leg": [
    { label: "Brushed Gold · 5\"", finish: "Brushed Gold", size: "5 inch", sku: "DTC-FL-Y05-GLD", imageIndex: 0 },
    { label: "Matte Black · 5\"", finish: "Matte Black", size: "5 inch", sku: "DTC-FL-Y05-BLK" },
    { label: "Rose Gold · 6\"", finish: "Rose Gold", size: "6 inch", sku: "DTC-FL-Y06-RGD" },
    { label: "Chrome · 6\"", finish: "Chrome", size: "6 inch", sku: "DTC-FL-Y06-CRM" },
  ],
  "fancy-legs-l-shape-box-corner-leg": [
    { label: "Gold · 2\"", finish: "Gold", size: "2 inch", sku: "DTC-FL-L02-GLD" },
    { label: "Gold · 3\"", finish: "Gold", size: "3 inch", sku: "DTC-FL-L03-GLD" },
    { label: "Matte Black · 3\"", finish: "Matte Black", size: "3 inch", sku: "DTC-FL-L03-BLK" },
    { label: "Rose Gold · 3\"", finish: "Rose Gold", size: "3 inch", sku: "DTC-FL-L03-RGD" },
  ],
  "fancy-legs-wire-fan-corner-leg": [
    { label: "Matte Black · 5\"", finish: "Matte Black", size: "5 inch", sku: "DTC-FL-WF05-BLK" },
    { label: "Gold · 6\"", finish: "Gold", size: "6 inch", sku: "DTC-FL-WF06-GLD" },
    { label: "Rose Gold · 6\"", finish: "Rose Gold", size: "6 inch", sku: "DTC-FL-WF06-RGD" },
  ],
  "fancy-legs-cylindrical-drum-pillar-leg": [
    { label: "Chrome · Model 211", finish: "Chrome", size: "Model 211", sku: "DTC-FL-DR211" },
    { label: "Fluted Chrome · Model 239", finish: "Chrome", size: "Model 239", sku: "DTC-FL-DR239" },
    { label: "Rose Gold · Model 281", finish: "Rose Gold", size: "Model 281", sku: "DTC-FL-DR281" },
  ],
  "fancy-legs-ball-sphere-sofa-leg": [
    { label: "Matte Black · 3\"", finish: "Matte Black", size: "3 inch", sku: "DTC-FL-BL03-BLK" },
    { label: "Polished Gold · 3\"", finish: "Gold", size: "3 inch", sku: "DTC-FL-BL03-GLD" },
    { label: "Rose Gold · 3\"", finish: "Rose Gold", size: "3 inch", sku: "DTC-FL-BL03-RGD" },
  ],
  "sofa-legs-tapered-angled-metal-leg": [
    { label: "Gold · 6\"", finish: "Gold", size: "6 inch", sku: "DTC-SL-TP06-GLD" },
    { label: "Black & Gold Tip · 8\"", finish: "Black / Gold", size: "8 inch", sku: "DTC-SL-TP08-BGD" },
    { label: "Rose Gold · 6\"", finish: "Rose Gold", size: "6 inch", sku: "DTC-SL-TP06-RGD" },
    { label: "Tall · 10\"–14\"", finish: "Matte Black", size: "10-14 inch", sku: "DTC-SL-TP12-BLK" },
  ],
  "sofa-legs-wooden-cone-leg-with-brass-tip": [
    { label: "Walnut · 4\"", finish: "Walnut / Brass", size: "4 inch", sku: "DTC-SL-WD04-WAL" },
    { label: "Teak · 6\"", finish: "Teak / Brass", size: "6 inch", sku: "DTC-SL-WD06-TEK" },
    { label: "Natural Ash · 6\"", finish: "Natural Wood", size: "6 inch", sku: "DTC-SL-WD06-NAT" },
  ],
  "springs-staples-80-series-staples": [
    { label: "80/9 mm Box", finish: "Galvanized", size: "9 mm", sku: "DTC-SS-8009" },
    { label: "80/12 mm Box", finish: "Galvanized", size: "12 mm", sku: "DTC-SS-8012" },
    { label: "100/45 Heavy", finish: "Galvanized", size: "45 mm", sku: "DTC-SS-10045" },
  ],
  "springs-staples-zig-zag-spring": [
    { label: "Black · 9 Gauge Roll", finish: "Black Coated", size: "9 Gauge", sku: "DTC-SS-ZZ09B" },
    { label: "Gold · 9 Gauge Roll", finish: "Gold Coated", size: "9 Gauge", sku: "DTC-SS-ZZ09G" },
  ],
};

export const PRODUCTS: Product[] = CATEGORIES.flatMap((category) => {
  const brands = CATEGORY_BRANDS[category.id] ?? [BRANDS[0]];

  return category.items.map((item, index) => {
    const id = `${category.id}-${slugify(item)}`;
    const brand = brands[index % brands.length];
    const referencePageIds = category.cataloguePageIds.length > 2
      ? [
          category.cataloguePageIds[index % category.cataloguePageIds.length],
          category.cataloguePageIds[(index + 1) % category.cataloguePageIds.length],
          category.cataloguePageIds[(index + 2) % category.cataloguePageIds.length],
        ]
      : [
          category.cataloguePageIds[index % category.cataloguePageIds.length],
          category.cataloguePageIds[(index + 1) % category.cataloguePageIds.length],
          category.cataloguePageIds[index % category.cataloguePageIds.length],
        ];

    const variants = PRODUCT_VARIANTS[id];
    const variantSummary = variants?.length
      ? ` Available in ${variants.map((v) => v.label).slice(0, 3).join(", ")}.`
      : "";

    return {
      id,
      slug: slugify(`${category.id}-${item}`),
      name: item,
      brand,
      badge: index === 0 ? category.badge : undefined,
      categoryId: category.id,
      categoryTitle: category.title,
      family: category.family,
      type: category.subtitle,
      summary: `${item} for ${category.title.toLowerCase()} builds.${variantSummary}`,
      description: buildProductDescription(category, item, brand),
      features: buildProductFeatures(category, item, referencePageIds),
      specs: buildProductSpecs(category, brand, referencePageIds),
      variants,
      tags: buildProductTags(category, brand, item),
      images: STUDIO_IMAGES[id] ?? rotateImages(referencePageIds, index),
      referencePageIds,
    };
  });
});

export const FEATURED_CATEGORY_IDS = [
  "recliners",
  "fancy-legs",
  "sofa-legs",
  "springs-staples",
  "tools",
  "accessories",
];

export const FEATURED_PRODUCT_IDS = PRODUCTS.filter(
  (product) => product.badge || ["recliners", "fancy-legs", "tools", "sofa-legs"].includes(product.categoryId),
)
  .slice(0, 8)
  .map((product) => product.id);

export const FAMILY_FILTERS: { id: CategoryFamily | "all"; label: string }[] = [
  { id: "all", label: "All families" },
  { id: "hardware", label: "Hardware" },
  { id: "electrical", label: "Electrical" },
  { id: "structure", label: "Structure" },
  { id: "materials", label: "Materials" },
  { id: "accessories", label: "Accessories" },
];

export const RANGE_FILTERS = [
  { id: "all", label: "All ranges" },
  ...CATEGORIES.map((category) => ({ id: category.id, label: category.title })),
];

export const BRAND_FILTERS = [
  { id: "all", label: "All brands" },
  ...Array.from(new Set(PRODUCTS.map((product) => product.brand))).map((brand) => ({
    id: brand,
    label: brand,
  })),
];

export const HERO_MEDIA = [
  {
    eyebrow: "Live stock focus",
    title: "Recliner hardware",
    description: "Mechanisms, frames, and powered accessories for modern seating builds.",
    image: imageForPage("02"),
  },
  {
    eyebrow: "Decorative range",
    title: "Leg collections",
    description: "Fancy legs, premium sofa legs, and finish-led details for visible styling.",
    image: imageForPage("09"),
  },
  {
    eyebrow: "Workshop supply",
    title: "Tools and support",
    description: "Staplers, springs, trims, and materials used in daily upholstery production.",
    image: imageForPage("13"),
  },
];

export const PRODUCT_PAGE_SUMMARY = {
  eyebrow: "Product catalogue",
  title: "Browse by range, brand, and application.",
  description:
    "Explore recliner hardware, legs, trims, tools, springs, and workshop supplies from Dharamdas Trading Company with photo-led product detail views.",
};

export const FAMILY_OVERVIEW = FAMILY_DESCRIPTIONS;
