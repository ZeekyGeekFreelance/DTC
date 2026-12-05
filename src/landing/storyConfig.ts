export type StoryChapterConfig = {
  id: string;
  navLabel: string;
  threshold: number;
  eyebrow?: string;
  heading: [string, string];
  lead: string;
  panelSide: "l" | "r" | "c";
  exploded: boolean;
  camera: {
    pos: [number, number, number];
    tgt: [number, number, number];
    shift: number;
  };
  link?: {
    href: string;
    label: string;
  };
};

// External preset scroll thresholds (0..1) and camera poses for each chapter.
export const STORY_CHAPTERS: StoryChapterConfig[] = [
  {
    id: "intro",
    navLabel: "Intro",
    threshold: 0,
    heading: ["Parts that build", "lasting furniture."],
    lead: "Recliner mechanisms, legs, springs, staples and trims for sofa makers and upholsterers.",
    panelSide: "l",
    exploded: false,
    camera: { pos: [3.1, 1.55, 4.3], tgt: [0, 0.42, 0], shift: 0.17 },
  },
  {
    id: "explode",
    navLabel: "Take apart",
    threshold: 0.025,
    eyebrow: "Exploded view",
    heading: ["Six layers.", "All in stock."],
    lead: "Tap any callout or scroll through each part.",
    panelSide: "l",
    exploded: true,
    camera: { pos: [4.3, 2.4, 6.6], tgt: [0, 0.55, 0], shift: 0.08 },
  },
  {
    id: "seat",
    navLabel: "01 · Seat & foam",
    threshold: 0.145,
    eyebrow: "01 / Seat & foam",
    heading: ["Seat &", "upholstery."],
    lead: "Elastic webbing, cambric base cloth, seat ribbon and bonding adhesives for daily workshop use.",
    panelSide: "l",
    exploded: true,
    camera: { pos: [2.6, 2.35, 3.6], tgt: [0.35, 1.55, 0.2], shift: 0.15 },
    link: { href: "/products#elastic-fabric", label: "Shop seat & foam" },
  },
  {
    id: "back",
    navLabel: "02 · Back & zips",
    threshold: 0.265,
    eyebrow: "02 / Back & zips",
    heading: ["Zips, runners", "& thread."],
    lead: "Continuous zip tape, heavy-duty runners, hook-and-eye tape and bonded nylon thread.",
    panelSide: "r",
    exploded: true,
    camera: { pos: [3.4, 1.7, -2.9], tgt: [0, 1.0, -1.1], shift: -0.15 },
    link: { href: "/products#zip-runners", label: "Shop zips & runners" },
  },
  {
    id: "springs",
    navLabel: "03 · Springs",
    threshold: 0.385,
    eyebrow: "03 / Springs",
    heading: ["Springs &", "staples."],
    lead: "Zig-zag no-sag springs, pocket spring units, hog rings and industrial staples.",
    panelSide: "l",
    exploded: true,
    camera: { pos: [2.5, 1.65, 3.2], tgt: [0.25, 0.92, 0.1], shift: 0.15 },
    link: { href: "/products#springs-staples", label: "Shop springs & staples" },
  },
  {
    id: "frame",
    navLabel: "04 · Frame",
    threshold: 0.505,
    eyebrow: "04 / Frame",
    heading: ["Frames &", "mechanisms."],
    lead: "Chair shell frames, swivel base plates, rotation discs and recliner hardware.",
    panelSide: "r",
    exploded: true,
    camera: { pos: [2.2, 0.95, 3.3], tgt: [0.15, 0.32, 0.2], shift: -0.15 },
    link: { href: "/products#chairs-frames", label: "Shop frames & mechanisms" },
  },
  {
    id: "legs",
    navLabel: "05 · Legs",
    threshold: 0.625,
    eyebrow: "05 / Legs",
    heading: ["Sofa &", "fancy legs."],
    lead: "Tapered, hairpin, cabriole and brass-tipped legs in gold, matte black, antique brass and chrome.",
    panelSide: "l",
    exploded: true,
    camera: { pos: [-0.3, -0.1, 2.7], tgt: [-1.1, -0.42, 0.45], shift: 0.15 },
    link: { href: "/products#fancy-legs", label: "Shop legs" },
  },
  {
    id: "trim",
    navLabel: "06 · Studs & trims",
    threshold: 0.745,
    eyebrow: "06 / Studs & trims",
    heading: ["Studs, nails", "& trims."],
    lead: "Decorative nails, piping, welt cord, gimp braid and tufting buttons by the box or roll.",
    panelSide: "r",
    exploded: true,
    camera: { pos: [4.3, 0.95, 1.7], tgt: [2.05, 0.66, 0.05], shift: -0.15 },
    link: { href: "/products#fancy-items", label: "Shop studs & trims" },
  },
  {
    id: "finale",
    navLabel: "Same day",
    threshold: 0.865,
    eyebrow: "VV Puram & Ullal · Bengaluru",
    heading: ["Right part.", "Same day."],
    lead: "Walk in at VV Puram or Ullal Main Road, or send a photo on WhatsApp.",
    panelSide: "c",
    exploded: false,
    camera: { pos: [3.0, 1.5, 4.9], tgt: [0, 0.45, 0], shift: 0 },
  },
];

export function resolveChapterIndex(progress: number): number {
  let idx = 0;
  for (let i = 0; i < STORY_CHAPTERS.length; i++) {
    if (progress >= STORY_CHAPTERS[i].threshold) idx = i;
  }
  return idx;
}

export function getChapterMidProgress(index: number): number {
  const cur = STORY_CHAPTERS[index];
  const next = STORY_CHAPTERS[index + 1];
  if (!cur) return 0;
  if (index === 0) return 0.02;
  const end = next ? next.threshold : 1;
  return (cur.threshold + end) / 2;
}
