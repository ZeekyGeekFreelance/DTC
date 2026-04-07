import { useRevealOnScroll } from "@/hooks/useIntersectionObserver";

const brands = [
  "Century Foam",
  "Madura Coats",
  "Vardhman A&E",
  "KAYMO",
  "Miles",
  "Polygrip",
  "Innfix",
  "Groz-Beckert",
  "Veer",
  "MaxFix",
];

const specializations = [
  {
    label: "Manufacturer",
    items: [
      "Stapler Pins — 80/100/90/23/8 series",
      "C Hog Rings",
      "C24 Pins",
      "Zig Zag Springs (Black & Gold)",
    ],
  },
  {
    label: "Stockist",
    items: [
      "Pocket Springs",
      "Century Foam (All grades)",
      "Madura Coats Threads",
      "Vardhman A&E Threads",
    ],
  },
  {
    label: "Dealer",
    items: [
      "Nylon Tkt 10, 20, 30, 40 (Full colors)",
      "Professional Upholstery Tools",
      "Recliner Mechanisms",
      "All Sofa Hardware",
    ],
  },
];

export function Brands() {
  useRevealOnScroll();

  return (
    <section className="py-24 bg-[hsl(30,15%,5%)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="reveal">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold font-sans text-xs tracking-[0.3em] uppercase">Brands We Carry</span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[hsl(36,30%,92%)] text-center mb-12">
            Trusted <span className="gradient-text">Partnerships</span>
          </h2>
        </div>

        <div className="relative overflow-hidden mb-20 reveal">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[hsl(30,15%,5%)] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[hsl(30,15%,5%)] to-transparent z-10 pointer-events-none" />
          <div className="ticker flex gap-16 items-center py-4">
            {[...brands, ...brands].map((brand, i) => (
              <div key={`${brand}-${i}`} className="flex-shrink-0 flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-gold opacity-50" />
                <span className="font-serif text-lg text-[hsl(36,20%,50%)] hover:text-gold transition-colors whitespace-nowrap">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {specializations.map((spec, i) => (
            <div key={spec.label} className={`reveal stagger-${i + 1}`}>
              <div className="bg-[hsl(30,15%,9%)] border border-[hsl(30,15%,16%)] rounded-xl p-8 h-full card-hover">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded bg-gold/10 border border-gold/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="hsl(43,74%,60%)">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-gold">{spec.label}</h3>
                </div>
                <ul className="space-y-3">
                  {spec.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[hsl(36,20%,58%)] font-sans">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold/50 mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
