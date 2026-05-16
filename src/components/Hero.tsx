import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { BRAND, HERO_MEDIA, STATS } from "../data/site";
import { ui } from "../lib/ui";
import { AnimatedCount } from "./AnimatedCount";

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = HERO_MEDIA[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_MEDIA.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setActiveIndex((index + HERO_MEDIA.length) % HERO_MEDIA.length);
  };

  return (
    <section className={`${ui.pageTop} pb-14 max-[780px]:pb-10`} style={{ backgroundColor: "#f9fafb" }}>
      <div className={ui.containerWide}>
        <div className="grid items-stretch gap-12 max-[780px]:gap-8 min-[1101px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">

          {/* Left — text content, CSS-animated on load */}
          <div className="py-10 pb-4 max-[780px]:py-6 max-[780px]:pb-2">
            <span className="hero-badge inline-flex items-center gap-2 rounded-full border px-4 py-[0.45rem] text-[0.72rem] font-semibold uppercase tracking-[0.1em] max-[560px]:hidden"
              style={{ borderColor: "#d1d5db", backgroundColor: "#ffffff", color: "#374151", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
              Bengaluru · Sofa Hardware Specialists
            </span>

            <p className="hero-eyebrow mt-6 inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.2em]"
              style={{ color: "#c8922a" }}>
              <span style={{ display: "inline-block", width: "1.75rem", height: "1px", background: "currentColor", flexShrink: 0 }} />
              Trusted by workshops across Bengaluru
            </p>

            <h1 className="hero-heading m-0 mt-5 text-balance font-display text-[clamp(3rem,5.5vw,5.8rem)] leading-[0.95] tracking-[-0.04em] max-[780px]:text-[clamp(2.4rem,11vw,3.4rem)] max-[780px]:leading-[0.98] max-[560px]:text-[clamp(2rem,12vw,2.8rem)]"
              style={{ color: "#0f172a" }}>
              Recliner hardware, sofa legs, trims &amp; workshop essentials.
            </h1>

            <p className="hero-body m-0 mt-5 max-w-[42rem] text-[clamp(1rem,1.5vw,1.08rem)] leading-[1.9] max-[780px]:mt-4 max-[780px]:text-[0.95rem] max-[780px]:leading-[1.7]"
              style={{ color: "#374151" }}>
              {BRAND.name} supplies moving mechanisms, fittings, tools, fasteners, threads, and
              support materials for daily workshop buying and project enquiries.
            </p>

            <div className="hero-cta mt-8 flex flex-wrap gap-3">
              <Link href="/products" className={`shimmer ${ui.buttonBase} ${ui.buttonPrimary}`}>
                Explore products
                <ArrowRight size={15} />
              </Link>
              <Link href="/catalogue" className={`shimmer ${ui.buttonBase} ${ui.buttonSecondary}`}>
                View catalogue
                <BookOpen size={15} />
              </Link>
            </div>

            {/* Stats */}
            <div className="hero-stats mt-10 grid grid-cols-2 gap-4 max-[780px]:mt-8 max-[560px]:gap-3">
              {STATS.map((stat, i) => (
                <article
                  key={stat.label}
                  className="card-lift rounded-xl border p-5 max-[780px]:p-4"
                  style={{
                    borderColor: "#e5e7eb",
                    backgroundColor: "#ffffff",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.07)",
                    animationDelay: `${640 + i * 80}ms`,
                  }}
                >
                  <strong className="stat-number block font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.9] max-[780px]:text-[clamp(2.4rem,10vw,3.6rem)]">
                    <AnimatedCount value={stat.value} />
                  </strong>
                  <span className="mt-2 block text-[0.85rem] leading-[1.5] max-[780px]:text-[0.82rem]"
                    style={{ color: "#6b7280" }}>
                    {stat.label}
                  </span>
                </article>
              ))}
            </div>
          </div>

          {/* Right — image carousel + thumbnails + contact tiles */}
          <div className="hero-image flex flex-col gap-4">
            {/* Main image */}
            <div className="relative min-h-[34rem] overflow-hidden rounded-2xl max-[780px]:min-h-[22rem] max-[780px]:rounded-xl max-[560px]:min-h-[19rem]"
              style={{ backgroundColor: "#1e293b", boxShadow: "0 4px 8px rgba(0,0,0,0.12), 0 24px 64px rgba(0,0,0,0.22)" }}>
              <img
                key={activeItem.image}
                src={activeItem.image}
                alt={activeItem.title}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ animation: "fade-in 500ms ease both" }}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              {/* Rich layered overlay */}
              <div className="absolute inset-0" style={{
                background: "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.18) 40%, rgba(0,0,0,0.82) 100%)"
              }} />
              {/* Gold accent line at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px]" style={{ background: "linear-gradient(90deg, transparent, #c8922a, transparent)" }} />

              {/* Top bar */}
              <div className="absolute inset-x-5 top-5 z-[2] flex items-center justify-between">
                <span className="inline-flex items-center rounded-md px-3 py-[0.4rem] text-[0.72rem] font-semibold tracking-[0.06em] text-white"
                  style={{ border: "1px solid rgba(255,255,255,0.2)", backgroundColor: "rgba(0,0,0,0.35)", backdropFilter: "blur(8px)" }}>
                  {activeItem.eyebrow}
                </span>
                <span className="text-[0.75rem] font-bold tracking-[0.14em]" style={{ color: "#c8922a" }}>
                  {String(activeIndex + 1).padStart(2, "0")} / {String(HERO_MEDIA.length).padStart(2, "0")}
                </span>
              </div>

              {/* Caption */}
              <div className="absolute inset-x-5 bottom-16 z-[2] max-[780px]:inset-x-4 max-[780px]:bottom-14">
                <h2 className="m-0 font-display text-[clamp(2rem,4vw,3.2rem)] tracking-[-0.02em] text-white max-[780px]:text-[clamp(1.75rem,7vw,2.4rem)]">
                  {activeItem.title}
                </h2>
                <p className="m-0 mt-2 max-w-[30rem] text-[0.9rem] leading-[1.75] max-[780px]:text-[0.86rem]"
                  style={{ color: "rgba(255,255,255,0.78)" }}>
                  {activeItem.description}
                </p>
              </div>

              {/* Controls */}
              <div className="absolute inset-x-5 bottom-5 z-[2] flex items-center justify-between max-[780px]:inset-x-4">
                <button type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-[background-color] duration-150"
                  style={{ border: "1px solid rgba(255,255,255,0.2)", backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)" }}
                  aria-label="Previous"
                  onClick={() => goTo(activeIndex - 1)}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,0,0,0.65)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,0,0,0.4)")}
                >
                  <ChevronLeft size={17} />
                </button>
                <div className="flex gap-2">
                  {HERO_MEDIA.map((item, index) => (
                    <button key={item.title} type="button"
                      className="h-[0.5rem] rounded-full border-0 transition-[width,background-color] duration-400"
                      style={{
                        width: index === activeIndex ? "1.75rem" : "0.5rem",
                        backgroundColor: index === activeIndex ? "#c8922a" : "rgba(255,255,255,0.38)",
                      }}
                      onClick={() => goTo(index)}
                      aria-label={`Show ${item.title}`}
                    />
                  ))}
                </div>
                <button type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-[background-color] duration-150"
                  style={{ border: "1px solid rgba(255,255,255,0.2)", backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)" }}
                  aria-label="Next"
                  onClick={() => goTo(activeIndex + 1)}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,0,0,0.65)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,0,0,0.4)")}
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid gap-3 min-[781px]:grid-cols-3">
              {HERO_MEDIA.map((item, index) => (
                <button key={item.title} type="button"
                  className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3 rounded-xl border p-3 text-left transition-[border-color,box-shadow,transform] duration-300"
                  style={{
                    borderColor: index === activeIndex ? "#c8922a" : "#e5e7eb",
                    backgroundColor: "#ffffff",
                    boxShadow: index === activeIndex ? "0 2px 12px rgba(200,146,42,0.22)" : "0 1px 3px rgba(0,0,0,0.05)",
                    transform: index === activeIndex ? "translateY(-1px)" : "none",
                  }}
                  onClick={() => goTo(index)}
                >
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async"
                    className="h-12 w-12 rounded-lg object-cover" />
                  <div>
                    <span className="text-[0.67rem] font-semibold uppercase tracking-[0.1em]" style={{ color: "#9ca3af" }}>
                      {item.eyebrow}
                    </span>
                    <strong className="mt-1 block text-[0.86rem] font-semibold" style={{ color: "#111827" }}>
                      {item.title}
                    </strong>
                  </div>
                </button>
              ))}
            </div>

            {/* Contact tiles */}
            <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
              {[
                {
                  href: BRAND.phoneHref,
                  icon: <Phone size={14} />,
                  label: "Direct call",
                  value: BRAND.phone,
                  isLink: false,
                },
                {
                  href: "/contact",
                  icon: <MapPin size={14} />,
                  label: "Visit us",
                  value: "VV Puram and Ullal Road",
                  isLink: true,
                },
              ].map((tile) => {
                const inner = (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg text-white"
                        style={{ backgroundColor: "#0f172a" }}>
                        {tile.icon}
                      </div>
                      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.1em]" style={{ color: "#9ca3af" }}>
                        {tile.label}
                      </span>
                    </div>
                    <strong className="text-[0.9rem]" style={{ color: "#111827" }}>{tile.value}</strong>
                  </>
                );
                const cls = "flex flex-col gap-2 rounded-xl border p-4 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-[2px]";
                const sty = { borderColor: "#e5e7eb", backgroundColor: "#ffffff", boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.06)" };
                const hoverIn = (e: React.MouseEvent) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#c8922a";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(200,146,42,0.18)";
                };
                const hoverOut = (e: React.MouseEvent) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#e5e7eb";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.06)";
                };
                return tile.isLink
                  ? <Link key={tile.label} href={tile.href} className={cls} style={sty} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>{inner}</Link>
                  : <a key={tile.label} href={tile.href} className={cls} style={sty} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>{inner}</a>;
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
