// Studio product visuals for homepage hero, promo, and featured hardware cards.
export const PART_PHOTOS: Record<string, string> = {
  recliners: "/parts/hero-recliner.jpg",
  "fancy-legs": "/parts/promo-legs.jpg",
  "sofa-legs": "/parts/promo-legs.jpg",
};

export const partPhoto = (id: string): string | undefined => PART_PHOTOS[id];
