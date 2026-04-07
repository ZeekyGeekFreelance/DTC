import { useRevealOnScroll } from "@/hooks/useIntersectionObserver";

const highlights = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: "Comprehensive Range",
    desc: "From recliner mechanisms to sofa legs, threads to tools — everything under one roof.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    title: "Trusted Quality",
    desc: "Authorized stockist of Century Foam, Madura Coats, Vardhman A&E and other leading brands.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
    title: "2 Locations",
    desc: "Conveniently located at VV Puram and Ullal Main Road, Bengaluru for easy access.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
      </svg>
    ),
    title: "Manufacturer & Stockist",
    desc: "We manufacture stapler pins, zig zag springs, C hog rings and stock an extensive catalogue.",
  },
];

export function About() {
  useRevealOnScroll();

  return (
    <section id="about" className="py-24 md:py-36 bg-[hsl(30,15%,6%)] relative overflow-hidden">
      <div
        className="absolute right-0 top-0 w-96 h-96 opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(43,74%,60%) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute left-0 bottom-0 w-64 h-64 opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(43,74%,60%) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="reveal">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-gold" />
                <span className="text-gold font-sans text-xs tracking-[0.3em] uppercase">Our Story</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(36,30%,92%)] mb-6 leading-tight">
                Bengaluru's Premier<br />
                <span className="gradient-text">Sofa Hardware</span><br />
                Specialists
              </h2>
            </div>
            <div className="reveal stagger-1">
              <p className="text-[hsl(36,20%,60%)] text-base leading-relaxed mb-6 font-sans">
                Dharamdas Trading Company has been the backbone of Bengaluru's furniture manufacturing industry for decades. Established under the banner of Dharamdas Fancy Centre, we supply everything from recliner mechanisms to fancy sofa legs, threads, springs, and professional-grade upholstery tools.
              </p>
              <p className="text-[hsl(36,20%,55%)] text-base leading-relaxed mb-10 font-sans">
                Whether you're a furniture manufacturer, upholsterer, or artisan, our extensive catalogue ensures you have every component you need — from the finest quality springs and staples to cutting-edge recliner systems and decorative accessories.
              </p>
            </div>
            <div className="reveal stagger-2">
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                  <span className="text-[hsl(36,20%,60%)] text-sm font-sans">Manufacturer</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                  <span className="text-[hsl(36,20%,60%)] text-sm font-sans">Stockist</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                  <span className="text-[hsl(36,20%,60%)] text-sm font-sans">Dealer</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                  <span className="text-[hsl(36,20%,60%)] text-sm font-sans">Distributor</span>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <div
                  key={item.title}
                  className={`category-card glass rounded-lg p-6 card-hover stagger-${i + 1}`}
                >
                  <div className="text-gold mb-4">{item.icon}</div>
                  <h4 className="font-serif text-base font-semibold text-[hsl(36,30%,88%)] mb-2">{item.title}</h4>
                  <p className="text-[hsl(36,20%,50%)] text-xs leading-relaxed font-sans">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 reveal">
          <div className="separator-line mb-12" />
          <div className="bg-[hsl(30,15%,9%)] rounded-lg p-8 md:p-12 border border-[hsl(30,15%,16%)]">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-gold text-center mb-4">
              One Stop Shop For All Sofa And Foam Needs
            </h3>
            <p className="text-center text-[hsl(36,20%,55%)] font-sans max-w-2xl mx-auto">
              From raw materials to finished components — we stock everything the modern furniture manufacturer needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
