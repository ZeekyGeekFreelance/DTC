import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { STATS, BRANDS } from "@/lib/data";

function SofaIllustration() {
  return (
    <svg viewBox="0 0 520 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Floor shadow */}
      <ellipse cx="260" cy="318" rx="180" ry="14" fill="rgba(28,14,5,0.07)"/>

      {/* Main sofa body */}
      <rect x="60" y="170" width="400" height="110" rx="24" fill="#D4A574" />
      <rect x="60" y="170" width="400" height="110" rx="24" fill="url(#sofaGrad)" />

      {/* Seat cushions */}
      <rect x="78" y="185" width="163" height="78" rx="16" fill="#C9903A" opacity="0.85"/>
      <rect x="81" y="188" width="157" height="72" rx="14" fill="#E8B870"/>
      <rect x="83" y="190" width="153" height="68" rx="12" fill="url(#cushGrad1)"/>

      <rect x="279" y="185" width="163" height="78" rx="16" fill="#C9903A" opacity="0.85"/>
      <rect x="282" y="188" width="157" height="72" rx="14" fill="#E8B870"/>
      <rect x="284" y="190" width="153" height="68" rx="12" fill="url(#cushGrad1)"/>

      {/* Center divider */}
      <rect x="244" y="185" width="32" height="78" rx="8" fill="#B8823A" opacity="0.7"/>

      {/* Backrest */}
      <rect x="60" y="100" width="400" height="88" rx="24" fill="#B87840"/>
      <rect x="60" y="100" width="400" height="88" rx="24" fill="url(#backGrad)"/>

      {/* Back cushions */}
      <rect x="78" y="112" width="163" height="64" rx="14" fill="url(--cushBack)"/>
      <rect x="80" y="114" width="159" height="60" rx="12" fill="#D4A060" opacity="0.9"/>

      <rect x="279" y="112" width="163" height="64" rx="14" fill="#D4A060" opacity="0.9"/>
      <rect x="281" y="114" width="159" height="60" rx="12" fill="#D4A060" opacity="0.9"/>

      {/* Arm rests */}
      <rect x="36" y="130" width="42" height="130" rx="18" fill="url(--armGrad)"/>
      <rect x="36" y="130" width="42" height="130" rx="18" fill="#B87840"/>
      <rect x="36" y="130" width="42" height="130" rx="18" fill="url(#armGrad)"/>

      <rect x="442" y="130" width="42" height="130" rx="18" fill="#B87840"/>
      <rect x="442" y="130" width="42" height="130" rx="18" fill="url(#armGrad)"/>

      {/* Legs */}
      <rect x="100" y="272" width="20" height="36" rx="6" fill="#8B5A2B"/>
      <rect x="400" y="272" width="20" height="36" rx="6" fill="#8B5A2B"/>
      <rect x="170" y="272" width="16" height="28" rx="5" fill="#8B5A2B"/>
      <rect x="334" y="272" width="16" height="28" rx="5" fill="#8B5A2B"/>

      {/* Decorative stitching lines on cushions */}
      <line x1="120" y1="210" x2="220" y2="210" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="6 4"/>
      <line x1="321" y1="210" x2="421" y2="210" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="6 4"/>

      {/* Cushion button effect */}
      <circle cx="160" cy="225" r="3" fill="rgba(255,255,255,0.4)"/>
      <circle cx="360" cy="225" r="3" fill="rgba(255,255,255,0.4)"/>

      <defs>
        <linearGradient id="sofaGrad" x1="60" y1="170" x2="460" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8B870" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#8B5A2B" stopOpacity="0.2"/>
        </linearGradient>
        <linearGradient id="backGrad" x1="60" y1="100" x2="460" y2="188" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0C080" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#8B5A2B" stopOpacity="0.1"/>
        </linearGradient>
        <linearGradient id="cushGrad1" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#F5C880"/>
          <stop offset="100%" stopColor="#D4A060"/>
        </linearGradient>
        <linearGradient id="armGrad" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#D4A060"/>
          <stop offset="100%" stopColor="#8B5A2B"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Hero() {
  useEffect(() => {
    document.title = "Dharamdas Trading Company | Sofa Hardware | Bengaluru";
    const els = document.querySelectorAll(".reveal,.reveal-x,.reveal-r");
    const io = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }), { threshold: 0.08 });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden pt-[68px]" style={{ background: "var(--cream-50)" }}>
      <div className="dot-grid absolute inset-0 opacity-60 pointer-events-none"/>

      {/* Warm blob */}
      <div className="absolute top-0 right-0 w-[55%] h-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse 90% 80% at 80% 40%, #F5E8D0 0%, transparent 70%)" }}/>

      <div className="max-w-7xl mx-auto px-6 min-h-[calc(100vh-68px)] flex flex-col justify-center gap-0">
        {/* Small announcement */}
        <div className="flex items-center gap-2 mb-10 reveal">
          <span className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full"
            style={{ background: "var(--cream-200)", color: "var(--dark-700)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block"/>
            Open · VV Puram & Ullal Main Road, Bengaluru
          </span>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center pb-16">
          {/* Left: Headline */}
          <div>
            <div className="section-label reveal">Sofa Hardware Specialists</div>
            <h1 className="display-xl mb-6 reveal d1">
              Everything Your<br/>
              <em style={{ fontStyle: "italic", color: "var(--terra-500)" }}>Sofa</em>{" "}
              Needs,<br/>
              Under One Roof
            </h1>
            <p className="reveal d2 mb-10" style={{ fontSize: 16, lineHeight: 1.75, color: "var(--cream-500)", maxWidth: 480 }}>
              From recliner mechanisms to premium foam — Dharamdas Trading Company supplies 500+ products to furniture manufacturers across Bengaluru and India.
            </p>
            <div className="flex flex-wrap gap-3 mb-12 reveal d3">
              <Link href="/products" className="btn btn-dark">
                Explore Products <ArrowRight size={16}/>
              </Link>
              <Link href="/catalogue" className="btn btn-ghost">
                View Catalogue
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 reveal d4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.6rem,3vw,2.5rem)", fontWeight: 800, color: "var(--dark-800)", lineHeight: 1, letterSpacing: "-0.03em" }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: "var(--cream-400)", fontWeight: 500, marginTop: 3, letterSpacing: "0.03em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Illustration + floating badges */}
          <div className="relative reveal-r d1 hidden lg:block">
            {/* Main card */}
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl"
              style={{ background: "linear-gradient(135deg, #F5E8D0 0%, #EDD4B0 100%)", padding: "48px 32px 32px", aspectRatio: "4/3" }}>
              <div className="absolute inset-0 dot-grid opacity-30"/>
              <div className="relative z-10">
                <SofaIllustration />
              </div>

              {/* Badge: quality */}
              <div className="float-card absolute -top-4 -left-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--terra-500)" }}>
                  <span style={{ fontSize: 18 }}>✦</span>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 14, color: "var(--dark-800)" }}>500+ Products</div>
                  <div style={{ fontSize: 11, color: "var(--cream-400)" }}>in stock now</div>
                </div>
              </div>

              {/* Badge: store */}
              <div className="float-card absolute -bottom-4 -right-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "#EDF1EA" }}>
                  <MapPin size={18} style={{ color: "var(--sage-500)" }}/>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 14, color: "var(--dark-800)" }}>2 Store Locations</div>
                  <div style={{ fontSize: 11, color: "var(--cream-400)" }}>Bengaluru</div>
                </div>
              </div>

              {/* Badge: years */}
              <div className="float-card absolute top-1/2 -translate-y-1/2 -right-8 flex flex-col items-center gap-1">
                <div style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 28, color: "var(--dark-800)", lineHeight: 1 }}>30+</div>
                <div style={{ fontSize: 10, color: "var(--cream-400)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>Years</div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand ticker strip */}
        <div style={{ borderTop: "1px solid var(--cream-200)", paddingTop: 20, paddingBottom: 8 }}
          className="ticker-wrap reveal d5">
          <div className="flex items-center gap-4 mb-3">
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--cream-400)", flexShrink: 0 }}>Brands We Stock</span>
            <div style={{ flex: 1, height: 1, background: "var(--cream-200)" }}/>
          </div>
          <div className="ticker-inner">
            {[...BRANDS, ...BRANDS, ...BRANDS].map((b, i) => (
              <span key={i} style={{
                fontSize: 12,
                fontWeight: 700,
                color: "var(--cream-400)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "0 40px",
                borderRight: "1px solid var(--cream-200)",
              }}>{b}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
