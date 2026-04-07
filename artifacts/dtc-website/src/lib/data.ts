export const BRAND_NAME = "Dharamdas Trading Company";
export const BRAND_SHORT = "DTC";
export const PHONE = "+91 99000 00278";
export const EMAIL = "ramdharamdas@gmail.com";

export const STORES = [
  {
    name: "VV Puram Store",
    type: "Main Store",
    address: "No.128/2, Dr ANK Rao Road, VV Puram",
    city: "Bengaluru – 560004",
    mapUrl: "https://maps.google.com/?q=VV+Puram+Bengaluru",
  },
  {
    name: "Ullal Main Road",
    type: "Warehouse & Sales",
    address: "No 85, Venkateshappa Gangamma Complex, Ullal Main Road, Jnanajyothi Nagar, Next to KFC, Below SBI Bank",
    city: "Bengaluru – 560056",
    mapUrl: "https://maps.google.com/?q=Ullal+Main+Road+Jnanajyothi+Nagar+Bengaluru",
  },
];

export type Category = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  bgColor: string;
  pillClass: string;
  icon: string;
  items: string[];
  badge?: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "recliners",
    slug: "recliners",
    title: "Recliners",
    subtitle: "Mechanisms & Frames",
    description: "Complete recliner frames, push-back mechanisms, wall hugger systems, cup holders, and all structural components for modern recliner sofas.",
    color: "#E87C1E",
    bgColor: "#FFF3E0",
    pillClass: "pill-amber",
    icon: "⟳",
    badge: "Bestseller",
    items: ["Push-back frames", "Manual recliner mechanisms", "Wall hugger systems", "Cup holders", "Headrest brackets", "Footrest assemblies", "Side arm mechanisms", "Spring-assist systems"],
  },
  {
    id: "recliner-accessories",
    slug: "recliner-accessories",
    title: "Recliner Accessories",
    subtitle: "Power & Electronics",
    description: "Advanced power recliner accessories — motors, hand controls, USB charging ports, wireless remotes, and electronic control panels for motorized sofas.",
    color: "#2563EB",
    bgColor: "#EFF6FF",
    pillClass: "pill-blue",
    icon: "⚡",
    items: ["Electric motors", "Hand controls", "USB/wireless chargers", "Control boxes", "Power supply units", "LED ambient lights", "Wireless remotes", "Swivel systems"],
  },
  {
    id: "chairs-frames",
    slug: "chairs-frames",
    title: "Chairs & Frames",
    subtitle: "Structural Components",
    description: "Swivel bases, chair frames, ottoman frames, rotation mechanisms, and complete structural elements for seating furniture.",
    color: "#7C3AED",
    bgColor: "#F5F3FF",
    pillClass: "pill-purple",
    icon: "⬛",
    items: ["Swivel base plates", "Chair frames", "Sofa frames", "Ottoman bases", "Rotation discs", "Frame connectors", "Armrest brackets", "Back frame assemblies"],
  },
  {
    id: "fancy-legs",
    slug: "fancy-legs",
    title: "Fancy Legs",
    subtitle: "Decorative Furniture Legs",
    description: "Extensive decorative furniture leg collection — heights from 3\" to 7\", in chrome, gold, rose-gold, matte black, and brushed finishes.",
    color: "#E87C1E",
    bgColor: "#FFF8F0",
    pillClass: "pill-amber",
    icon: "▽",
    badge: "New Arrivals",
    items: ["3-inch fancy legs", "5-inch chrome legs", "6-inch gold finish", "7-inch matte black", "Corner leg sets", "Bun feet", "Hairpin legs", "Sled base legs"],
  },
  {
    id: "sofa-legs",
    slug: "sofa-legs",
    title: "Sofa Legs",
    subtitle: "Premium Metal Legs",
    description: "Premium polished and brushed metal sofa legs in multiple sizes (5\" and 6\"), from sleek Y-shaped to classic tapered designs.",
    color: "#16A34A",
    bgColor: "#F0FDF4",
    pillClass: "pill-green",
    icon: "⊺",
    items: ["6-inch Y-shape legs", "6-inch X-cross legs", "6-inch tapered legs", "5-inch trumpet legs", "Adjustable glides", "Floor protectors", "Polished chrome", "Brushed nickel"],
  },
  {
    id: "accessories",
    slug: "accessories",
    title: "Accessories",
    subtitle: "Decorative Hardware",
    description: "Ornamental handles, decorative knobs, rosettes, lion-head knockers, tufting buttons, and all decorative sofa hardware pieces.",
    color: "#E11D48",
    bgColor: "#FFF1F2",
    pillClass: "pill-rose",
    icon: "◈",
    items: ["Decorative handles", "Metal rosettes", "Lion head knockers", "Tufting buttons", "Corner guards", "Sofa tacks & studs", "Ornamental knobs", "Trim clips"],
  },
  {
    id: "fancy-items",
    slug: "fancy-items",
    title: "Fancy Items",
    subtitle: "Trims & Piping",
    description: "Decorative piping, welt cord, trim strips, corner pieces, and gimp braid in various materials and finishes.",
    color: "#0891B2",
    bgColor: "#F0FDFF",
    pillClass: "pill-blue",
    icon: "≈",
    items: ["Decorative piping cord", "Welt cord", "Gimp braid trim", "Corner angle pieces", "Metal trim strips", "Nail head trim", "Rosette trim", "Decorative nails"],
  },
  {
    id: "springs-staples",
    slug: "springs-staples",
    title: "Springs & Staples",
    subtitle: "Structural Support",
    description: "Manufactured range of staple pins (80/100/90/23-8 series), zig zag springs (black & gold), pocket springs, and C hog rings.",
    color: "#E87C1E",
    bgColor: "#FFF3E0",
    pillClass: "pill-amber",
    icon: "⌀",
    badge: "Manufactured",
    items: ["80 series staples", "100 series staples", "90 series staples", "23/8 series staples", "Zig zag springs (Black)", "Zig zag springs (Gold)", "Pocket springs", "C hog rings & C24 pins"],
  },
  {
    id: "tools",
    slug: "tools",
    title: "Tools",
    subtitle: "Professional Equipment",
    description: "Professional upholstery tools — pneumatic staplers, manual tackers, KAYMO & Miles brand equipment, scissors, and specialized furniture tools.",
    color: "#7C3AED",
    bgColor: "#F5F3FF",
    pillClass: "pill-purple",
    icon: "🔧",
    items: ["Pneumatic staplers", "Manual tackers", "KAYMO brand tools", "Miles brand tools", "Upholstery scissors", "Regulator tools", "Tack pullers", "Web stretchers"],
  },
  {
    id: "elastic-fabric",
    slug: "elastic-fabric",
    title: "Elastic & Fabric",
    subtitle: "Upholstery Materials",
    description: "Elastic webbing, seat ribbons (SR), Polygrip and Innfix adhesives, and quality materials for professional upholstery.",
    color: "#16A34A",
    bgColor: "#F0FDF4",
    pillClass: "pill-green",
    icon: "⊙",
    items: ["Elastic webbing rolls", "Seat ribbon (SR)", "Polygrip adhesive", "Innfix contact adhesive", "Foam bonding glue", "Rapid adhesive", "Base cloth", "Cambric fabric"],
  },
  {
    id: "threads",
    slug: "threads",
    title: "Threads & Accessories",
    subtitle: "Sewing Supplies",
    description: "Full range of upholstery threads — Madura Coats, Vardhman A&E, nylon Tkt 10/20/30/40 in full color ranges, plus needles and sewing accessories.",
    color: "#E11D48",
    bgColor: "#FFF1F2",
    pillClass: "pill-rose",
    icon: "∞",
    items: ["Madura Coats threads", "Vardhman A&E threads", "Nylon Tkt 10", "Nylon Tkt 20", "Nylon Tkt 30", "Nylon Tkt 40", "Upholstery needles", "Bobbins & accessories"],
  },
  {
    id: "zip-runners",
    slug: "zip-runners",
    title: "Zip & Runners",
    subtitle: "Closures & Fasteners",
    description: "Industrial zippers, zip runners, hook-and-eye tape, needles, pliers, and all closure hardware for cushion covers and upholstery.",
    color: "#0891B2",
    bgColor: "#F0FDFF",
    pillClass: "pill-blue",
    icon: "⊞",
    items: ["Industrial zippers", "Continuous zip rolls", "Zip runners/sliders", "Hook-and-eye tape", "Groz-Beckert needles", "Zip pliers", "Roller pins", "End clips"],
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

export const CATALOGUE_PAGES = [
  { pg: "01", title: "Cover", cat: "Brand Identity" },
  { pg: "02", title: "Recliners", cat: "Mechanisms" },
  { pg: "03", title: "Recliners & Accessories", cat: "Components" },
  { pg: "04", title: "Recliner Accessories", cat: "Power & Controls" },
  { pg: "05", title: "Chairs & Frames", cat: "Structural" },
  { pg: "06", title: "Chairs & Frames", cat: "Bases & Swivels" },
  { pg: "07", title: "Accessories", cat: "Decorative Hardware" },
  { pg: "08", title: "Fancy Items", cat: "Trim & Piping" },
  { pg: "09", title: "Fancy Legs", cat: "Leg Set 1" },
  { pg: "10", title: "Fancy Legs", cat: "Leg Set 2" },
  { pg: "11", title: "Fancy Legs", cat: "Corner Legs" },
  { pg: "12", title: "Accessories", cat: "Springs & Rings" },
  { pg: "13", title: "Tools", cat: "Upholstery Equipment" },
  { pg: "14", title: "Staple Pins & Springs", cat: "Fasteners" },
  { pg: "15", title: "Zip & Runners", cat: "Closures" },
  { pg: "16", title: "Elastic & Fabric", cat: "Materials" },
  { pg: "17", title: "Threads & Accessories", cat: "Sewing Supplies" },
  { pg: "18", title: "Accessories", cat: "Electronics" },
  { pg: "19", title: "Sofa Legs", cat: "Premium Metal" },
  { pg: "20", title: "Contact & Info", cat: "Company Details" },
];

export const STATS = [
  { value: "30+", label: "Years in business" },
  { value: "500+", label: "Products stocked" },
  { value: "2", label: "Store locations" },
  { value: "1000+", label: "Happy clients" },
];

export const SPECIALIZATIONS = [
  { label: "Manufacturer", icon: "🏭", items: ["Stapler Pins — 80/100/90/23-8 series", "C Hog Rings & C24 Pins", "Zig Zag Springs (Black & Gold)"] },
  { label: "Stockist", icon: "🏪", items: ["Pocket Springs", "Century Foam (all grades)", "Madura Coats Threads", "Vardhman A&E Threads"] },
  { label: "Dealer", icon: "🤝", items: ["Nylon Tkt 10, 20, 30, 40 (full colors)", "Professional Upholstery Tools", "All Sofa Hardware & Accessories"] },
];

export const FEATURED_IDS = ["recliners", "fancy-legs", "sofa-legs", "springs-staples", "tools", "accessories"];
export const BESTSELLER_IDS = ["recliners", "springs-staples", "threads", "elastic-fabric"];
