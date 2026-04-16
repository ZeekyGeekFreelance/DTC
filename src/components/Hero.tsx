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
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setActiveIndex((index + HERO_MEDIA.length) % HERO_MEDIA.length);
  };

  return (
    <section className={`${ui.pageTop} pb-8 max-[780px]:pb-8`}>
      <div className={ui.containerWide}>
        <div className="grid items-stretch gap-9 max-[780px]:gap-[1.65rem] min-[1101px]:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
          <div className="py-[2.2rem] pb-[1.2rem] max-[780px]:py-[1.3rem] max-[780px]:pb-[0.85rem]">
            <span className={`${ui.chip} max-[560px]:hidden`} data-reveal>
              Bengaluru supplier for upholstery workshops
            </span>

            <p
              className="mt-7 inline-flex items-center gap-3 text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-[color:var(--accent)] before:h-px before:w-[1.85rem] before:bg-current before:content-['']"
              data-reveal
              style={{ transitionDelay: "70ms" }}
            >
              Sofa hardware specialists
            </p>

            <h1
              className="m-0 mt-[1.2rem] text-balance font-display text-[clamp(3rem,6vw,6.2rem)] leading-[0.94] tracking-[-0.045em] max-[780px]:text-[clamp(2.35rem,11vw,3.3rem)] max-[780px]:leading-[0.98] max-[560px]:text-[clamp(2rem,12vw,2.8rem)]"
              data-reveal
              style={{ transitionDelay: "140ms" }}
            >
              Recliner hardware, sofa legs, trims, and workshop essentials in one place.
            </h1>

            <p
              className="m-0 mt-[1.4rem] max-w-[44rem] text-[color:var(--text-soft)] text-[clamp(1.02rem,1.6vw,1.18rem)] leading-[1.9] max-[780px]:mt-4 max-[780px]:text-[0.96rem] max-[780px]:leading-[1.65]"
              data-reveal
              style={{ transitionDelay: "220ms" }}
            >
              {BRAND.name} supplies moving mechanisms, fittings, tools, fasteners, threads, and
              support materials for daily workshop buying and project enquiries.
            </p>

            <div
              className="mt-[2rem] flex flex-wrap gap-[0.92rem] max-[780px]:gap-[0.9rem]"
              data-reveal
              style={{ transitionDelay: "300ms" }}
            >
              <Link href="/products" className={`${ui.buttonBase} ${ui.buttonPrimary}`}>
                Explore products
                <ArrowRight size={16} />
              </Link>
              <Link href="/catalogue" className={`${ui.buttonBase} ${ui.buttonSecondary}`}>
                View catalogue
                <BookOpen size={16} />
              </Link>
            </div>

            <div
              className="mt-9 grid grid-cols-2 gap-5 max-[780px]:mt-8 max-[780px]:gap-[1.25rem] max-[560px]:gap-[1.1rem]"
              data-reveal
              style={{ transitionDelay: "380ms" }}
            >
              {STATS.map((stat) => (
                <article
                  key={stat.label}
                  className="rounded-3xl border border-[color:var(--border)] bg-white/60 p-[1.3rem] px-[1.35rem] transition-[transform,box-shadow,border-color,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.01] hover:shadow-[0_20px_40px_rgba(39,24,12,0.08)] max-[780px]:p-4 max-[780px]:px-[1.05rem]"
                >
                  <strong className="block font-display text-[clamp(3.35rem,5.05vw,5.8rem)] leading-[0.9] max-[780px]:text-[clamp(2.92rem,10.2vw,4.12rem)]">
                    <AnimatedCount value={stat.value} />
                  </strong>
                  <span className="mt-[0.35rem] block text-[clamp(0.96rem,1.2vw,1.18rem)] leading-[1.6] text-[color:var(--text-faint)] max-[780px]:text-[0.95rem]">
                    {stat.label}
                  </span>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 max-[780px]:gap-[1.28rem]" data-reveal="right">
            <div className="relative min-h-[34rem] transform-gpu overflow-hidden rounded-[2rem] border border-white/30 bg-[#d8c4b2] [backface-visibility:hidden] [will-change:transform] shadow-[0_26px_90px_rgba(27,17,8,0.16)] transition-[transform,box-shadow,border-color,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.014] max-[780px]:min-h-[22rem] max-[780px]:rounded-[1.5rem] max-[560px]:min-h-[19rem]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,7,5,0.12)_0%,rgba(10,7,5,0.8)_100%)]" />

              <div className="absolute inset-x-[1.3rem] top-[1.3rem] z-[2] flex items-center justify-between max-[780px]:inset-x-4">
                <span className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-[0.82rem] py-[0.48rem] text-[0.74rem] font-bold tracking-[0.04em] text-white max-[780px]:px-[0.64rem] max-[780px]:py-[0.38rem] max-[780px]:text-[0.68rem]">
                  {activeItem.eyebrow}
                </span>
                <span className="text-[0.78rem] font-extrabold tracking-[0.15em] text-[color:var(--accent)]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(HERO_MEDIA.length).padStart(2, "0")}
                </span>
              </div>

              <div className="absolute inset-x-[1.3rem] bottom-[4.8rem] z-[2] text-white max-[780px]:inset-x-4 max-[780px]:bottom-[4.2rem]">
                <h2 className="m-0 font-display text-[clamp(2.2rem,4vw,3.4rem)] tracking-[-0.02em] max-[780px]:text-[clamp(1.85rem,7vw,2.5rem)]">
                  {activeItem.title}
                </h2>
                <p className="m-0 mt-[0.7rem] max-w-[30rem] leading-[1.8] text-white/85 max-[780px]:mt-[0.55rem] max-[780px]:text-[0.92rem] max-[780px]:leading-[1.55]">
                  {activeItem.description}
                </p>
              </div>

              <div className="absolute inset-x-[1.3rem] bottom-[1.4rem] z-[2] flex items-center justify-between max-[780px]:inset-x-4">
                <button
                  type="button"
                  className="inline-flex h-[3.05rem] min-h-[3.05rem] w-[3.05rem] min-w-[3.05rem] transform-gpu items-center justify-center rounded-full border border-white/20 bg-[rgba(17,12,9,0.5)] text-white [backface-visibility:hidden] [will-change:transform] transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-[rgba(17,12,9,0.78)] max-[560px]:h-[2.7rem] max-[560px]:w-[2.7rem] max-[560px]:min-h-[2.7rem] max-[560px]:min-w-[2.7rem] max-[380px]:h-[2.45rem] max-[380px]:w-[2.45rem] max-[380px]:min-h-[2.45rem] max-[380px]:min-w-[2.45rem]"
                  aria-label="Previous hero slide"
                  onClick={() => goTo(activeIndex - 1)}
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="flex gap-[0.55rem]">
                  {HERO_MEDIA.map((item, index) => {
                    const active = index === activeIndex;
                    return (
                      <button
                        key={item.title}
                        type="button"
                        className={`h-[0.62rem] w-[0.62rem] rounded-full border-0 transition-[transform,background-color] duration-200 ${active ? "scale-110" : ""}`.trim()}
                        style={{
                          backgroundColor: active
                            ? "var(--accent)"
                            : "rgba(255,255,255,0.36)",
                        }}
                        onClick={() => goTo(index)}
                        aria-label={`Show ${item.title}`}
                      />
                    );
                  })}
                </div>
                <button
                  type="button"
                  className="inline-flex h-[3.05rem] min-h-[3.05rem] w-[3.05rem] min-w-[3.05rem] transform-gpu items-center justify-center rounded-full border border-white/20 bg-[rgba(17,12,9,0.5)] text-white [backface-visibility:hidden] [will-change:transform] transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-[rgba(17,12,9,0.78)] max-[560px]:h-[2.7rem] max-[560px]:w-[2.7rem] max-[560px]:min-h-[2.7rem] max-[560px]:min-w-[2.7rem] max-[380px]:h-[2.45rem] max-[380px]:w-[2.45rem] max-[380px]:min-h-[2.45rem] max-[380px]:min-w-[2.45rem]"
                  aria-label="Next hero slide"
                  onClick={() => goTo(activeIndex + 1)}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="grid gap-[0.95rem] min-[781px]:grid-cols-3 max-[780px]:gap-[1.2rem]">
              {HERO_MEDIA.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  className={`grid transform-gpu grid-cols-[3.6rem_minmax(0,1fr)] gap-[0.8rem] rounded-[1.6rem] border p-3 text-left [backface-visibility:hidden] [will-change:transform] transition-[transform,box-shadow,border-color,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.014] ${
                    index === activeIndex
                      ? "border-[rgba(191,98,44,0.24)] bg-white shadow-[0_18px_36px_rgba(39,24,12,0.08)]"
                      : "border-[color:var(--border)] bg-white/70"
                  }`.trim()}
                  onClick={() => goTo(index)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-[3.6rem] w-[3.6rem] rounded-2xl object-cover"
                  />
                  <div>
                    <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[color:var(--text-faint)]">
                      {item.eyebrow}
                    </span>
                    <strong className="mt-[0.35rem] block text-[0.94rem]">{item.title}</strong>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex gap-[1.05rem] max-[780px]:gap-[1.2rem] max-[560px]:flex-col">
              <a
                href={BRAND.phoneHref}
                className="flex flex-1 transform-gpu flex-col items-start justify-center gap-[0.45rem] rounded-[1.6rem] border border-[color:var(--border)] bg-white/80 p-4 [backface-visibility:hidden] [will-change:transform] shadow-[0_24px_70px_rgba(39,24,12,0.08)] transition-[transform,box-shadow,border-color,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.014]"
              >
                <div className="inline-flex items-center gap-[0.55rem]">
                  <Phone size={18} />
                  <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[color:var(--text-faint)]">
                    Direct call
                  </span>
                </div>
                <strong>{BRAND.phone}</strong>
              </a>
              <Link
                href="/contact"
                className="flex flex-1 transform-gpu flex-col items-start justify-center gap-[0.45rem] rounded-[1.6rem] border border-[color:var(--border)] bg-white/80 p-4 [backface-visibility:hidden] [will-change:transform] shadow-[0_24px_70px_rgba(39,24,12,0.08)] transition-[transform,box-shadow,border-color,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.014]"
              >
                <div className="inline-flex items-center gap-[0.55rem]">
                  <MapPin size={18} />
                  <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[color:var(--text-faint)]">
                    Visit us
                  </span>
                </div>
                <strong>VV Puram and Ullal Road</strong>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

