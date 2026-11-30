import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, MapPin, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useSiteContent } from "../cms/SiteContentProvider";
import { BrandMarquee } from "../components/BrandMarquee";
import { LandingHero } from "../landing/LandingHero";
import { PartIcon, kindFor } from "../components/PartIcon";
import { usePageTitle } from "../hooks/usePageTitle";
import { useReveal, useScrollCenterSpotlight } from "../hooks/useReveal";
import { useSwipe } from "../hooks/useSwipe";
import { partPhoto } from "../lib/media";
import { ui } from "../lib/ui";

const star = Array.from({ length: 32 }, (_, i) => {
  const r = i % 2 ? 38 : 48;
  const a = (i * Math.PI) / 16;
  return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
}).join(" ");

const PROMO_SPECS = [
  {
    title: "Finishes & Materials",
    detail: "Brushed gold, matte black, antique brass, chrome, and heavy cast-iron hardware stocked across workshop grades.",
  },
  {
    title: "Workshop Mounting & Load",
    detail: "Engineered for 3-seater frames, sectionals, recliner mechanisms, and heavy daily upholstery production.",
  },
  {
    title: "Bulk Carton & Same-Day Pickup",
    detail: "Available in workshop packs and full cartons at both VV Puram and Ullal Main Road counters.",
  },
];

export function HomePage() {
  const { content } = useSiteContent();
  const { brand, categories, products, featuredCategoryIds, featuredProductIds, stores, brands, stats, specializations } = content;
  usePageTitle(`${brand.name} | Furniture Hardware & Parts`);
  useReveal();

  const ranges = categories.filter((c) => featuredCategoryIds.includes(c.id));
  const spotlightRanges = ranges.slice(0, 6);
  const [activeSpotlight, setActiveSpotlight] = useScrollCenterSpotlight(spotlightRanges.length);

  // Featured Range Carousel slides — only include ranges with real studio photos (never doodles)
  const photoRanges = ranges.filter((c) => Boolean(partPhoto(c.id)));
  const promoSlides = [
    ...photoRanges.filter((c) => c.id === "fancy-legs"),
    ...photoRanges.filter((c) => c.id !== "fancy-legs"),
  ];
  const [promoIndex, setPromoIndex] = useState(0);
  const [promoPaused, setPromoPaused] = useState(false);
  const [openSpec, setOpenSpec] = useState<number | null>(0);

  useEffect(() => {
    if (promoSlides.length <= 1 || promoPaused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setPromoIndex((curr) => (curr + 1) % promoSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [promoSlides.length, promoPaused]);

  const activePromo = promoSlides[promoIndex] ?? categories[0];
  const promoPhoto = activePromo ? partPhoto(activePromo.id) : undefined;
  const promoSwipe = useSwipe(
    () => setPromoIndex((curr) => (curr + 1) % promoSlides.length),
    () => setPromoIndex((curr) => (curr - 1 + promoSlides.length) % promoSlides.length),
  );

  const matchedPicks = products.filter((p) => featuredProductIds.includes(p.id));
  const picks = (matchedPicks.length > 0 ? matchedPicks : products).slice(0, 6);
  const wa = (name: string) =>
    `https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(`Hello, I want to enquire about ${name}.`)}`;

  return (
    <div>
      <LandingHero />

      {/* ─── LINE-ART RAIL + SCROLL-DRIVEN SPOTLIGHT ─── */}
      <section className="band-cream">
        <div className={ui.containerWide}>
          <h2 className="sec-title">Products</h2>

          <div className="rail">
            {ranges.map((c) => (
              <Link key={c.id} href={`/products#${c.id}`} className="rail-item group">
                <div className="mx-auto mb-3 grid h-20 w-20 place-items-center rounded-full border border-[rgba(47,90,50,0.18)] bg-[rgba(220,174,79,0.16)] transition-transform duration-300 group-hover:-translate-y-1.5">
                  <PartIcon kind={kindFor(c.id)} className="static h-11 w-11 text-[var(--forest)]" />
                </div>
                <h3>{c.title}</h3>
                <p>{c.subtitle}</p>
              </Link>
            ))}
          </div>

          <div className="mt-16">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <h3 className="m-0 text-[1.25rem] text-[var(--forest)]">Core Workshop Categories</h3>
              <Link href="/products" className="btn-gold">
                All ranges <ArrowRight size={14} />
              </Link>
            </div>

            <div>
              {spotlightRanges.map((c, idx) => {
                const isActive = activeSpotlight === idx;
                return (
                  <Link
                    key={c.id}
                    href={`/products#${c.id}`}
                    data-spotlight-index={idx}
                    onMouseEnter={() => setActiveSpotlight(idx)}
                    className={`spotlight-row ${isActive ? "is-active" : ""}`}
                  >
                    <span className="spotlight-num font-mono text-[0.78rem] font-bold tracking-[0.14em] text-[var(--accent-dark)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[rgba(47,90,50,0.14)] bg-[rgba(255,251,230,0.8)]">
                        <PartIcon kind={kindFor(c.id)} className="static h-6 w-6 text-[var(--forest)]" />
                      </span>
                      <div className="min-w-0">
                        <strong className="block text-[0.95rem] uppercase tracking-[0.04em] text-[var(--forest-deep)]">
                          <span className="mr-1.5 font-mono text-[0.75rem] text-[var(--accent-dark)] min-[821px]:hidden">
                            {String(idx + 1).padStart(2, "0")} ·
                          </span>
                          {c.title}
                        </strong>
                        <span className="block text-[0.76rem] text-[var(--text-faint)]">
                          {c.subtitle}
                          <span className="min-[821px]:hidden"> &middot; {c.items.length} items</span>
                        </span>
                      </div>
                    </div>

                    <p className="spotlight-desc m-0 text-[0.82rem] leading-[1.55] text-[var(--text-soft)] line-clamp-2">
                      {c.summary}
                    </p>

                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[0.74rem] font-bold uppercase tracking-[0.1em] text-[var(--forest)]">
                      <span className="spotlight-count">{c.items.length} items</span> <ArrowRight size={14} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── AUTO-SCROLLING FEATURED RANGE CAROUSEL ─── */}
      {activePromo && (
        <section
          className={`${ui.containerWide} promo-wrap`}
          onMouseEnter={() => setPromoPaused(true)}
          onMouseLeave={() => setPromoPaused(false)}
          onFocusCapture={() => setPromoPaused(true)}
          onBlurCapture={() => setPromoPaused(false)}
        >
          <div className="promo surface-fluted [touch-action:pan-y]" {...promoSwipe}>
            <div className="promo-img surface-fluted">
              {promoPhoto ? (
                <img
                  key={activePromo.id}
                  src={promoPhoto}
                  alt={activePromo.title}
                  loading="lazy"
                  decoding="async"
                  className="animate-[fade-in_400ms_ease]"
                />
              ) : (
                <PartIcon kind={kindFor(activePromo.id)} className="static promo-ico" />
              )}
            </div>

            <svg className="promo-star" viewBox="0 0 100 100" aria-hidden="true">
              <polygon points={star} />
              <text x="50" y="57" textAnchor="middle">
                NEW
              </text>
            </svg>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[0.72rem] font-semibold tracking-[0.14em] text-[var(--gold)]">
                  {String(promoIndex + 1).padStart(2, "0")} / {String(promoSlides.length).padStart(2, "0")}
                </span>
              </div>

              <h2 className="mt-3">Elevate every build with {activePromo.title.toLowerCase()}</h2>
              <p>{activePromo.summary}</p>

              <div className="mt-6 border-t border-white/15">
                {PROMO_SPECS.map((item, i) => {
                  const isOpen = openSpec === i;
                  return (
                    <div key={item.title} className="accordion-item border-b border-white/15" data-open={isOpen}>
                      <button
                        type="button"
                        onClick={() => setOpenSpec(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between py-3 text-left text-[0.82rem] font-semibold uppercase tracking-[0.06em] text-[var(--cream)]"
                      >
                        <span>{item.title}</span>
                        <ChevronDown
                          size={15}
                          className={`text-[var(--gold)] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      <div className="accordion-body">
                        <div className="accordion-inner">
                          <p className="m-0 pb-3 text-[0.8rem] leading-[1.6] text-[rgba(255,251,230,0.78)]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col items-start gap-5">
                <Link href={`/products#${activePromo.id}`} className="btn-gold">
                  Browse {activePromo.title} <ArrowRight size={14} />
                </Link>

                {promoSlides.length > 1 && (
                  <div className="mx-auto flex w-full items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setPromoIndex((curr) => (curr - 1 + promoSlides.length) % promoSlides.length)}
                      aria-label="Previous featured range"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[var(--cream)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
                    >
                      <ChevronLeft size={15} />
                    </button>

                    <div className="flex items-center gap-2" role="tablist" aria-label="Featured range slides">
                      {promoSlides.map((slide, idx) => {
                        const active = idx === promoIndex;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            aria-label={`Show ${slide.title}`}
                            onClick={() => setPromoIndex(idx)}
                            className={`h-2 rounded-full border-0 transition-all duration-300 ${
                              active ? "w-6 bg-[var(--gold)]" : "w-2 bg-white/30 hover:bg-white/55"
                            }`}
                          />
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setPromoIndex((curr) => (curr + 1) % promoSlides.length)}
                      aria-label="Next featured range"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[var(--cream)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
                    >
                      <ChevronRight size={15} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── IN STOCK NOW ─── */}
      <section className="band-cream dot-grid-cream">
        <div className={ui.containerWide}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="m-0 text-[clamp(1.8rem,3vw,2.5rem)] text-[var(--forest)]">In stock now</h2>
            <Link href="/products" className="link-quiet">
              View full catalogue <ArrowRight size={14} />
            </Link>
          </div>

          <div className="parts">
            {picks.map((p) => {
              const photo = p.images?.[0] ?? partPhoto(p.id) ?? partPhoto(p.categoryId) ?? "/parts/hero-recliner.jpg";
              return (
                <article key={p.id} className="part card-lift rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-5">
                  <Link href={`/products/${p.slug}`} className="part-img bg-white p-3">
                    <img src={photo} alt={p.name} loading="lazy" decoding="async" className="!object-contain" />
                  </Link>
                  <span className="chip-gold">{p.brand}</span>
                  <Link href={`/products/${p.slug}`} className="block">
                    <h3>{p.name}</h3>
                  </Link>
                  <p>{p.categoryTitle}</p>
                  <a href={wa(p.name)} target="_blank" rel="noreferrer" className="link-quiet">
                    <MessageCircle size={14} /> Enquire
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── FOREST GREEN SUPPLY BACKBONE + STORES ─── */}
      <section className="band-green dot-grid-forest">
        <div className={ui.containerWide}>
          <div className="mb-12 grid grid-cols-2 gap-6 border-b border-white/15 pb-10 min-[800px]:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <strong className="block font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-none text-[var(--gold)]">
                  {s.value}
                </strong>
                <span className="mt-1 block text-[0.82rem] opacity-85">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="mb-12">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="m-0 text-[clamp(1.5rem,2.6vw,2.2rem)] text-[var(--cream)]">
                Manufacturer &middot; Stockist &middot; Dealer
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {specializations.map((spec, idx) => (
                <div
                  key={spec.title}
                  className="flex flex-col justify-between rounded-lg border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[var(--gold)]">
                        {spec.title}
                      </span>
                      <span className="font-mono text-[0.72rem] text-white/45">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="m-0 mt-4 text-[0.86rem] leading-[1.65] text-[rgba(255,251,230,0.88)]">
                      {spec.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {spec.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[0.7rem] text-[rgba(255,251,230,0.85)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <BrandMarquee
            items={brands}
            itemClassName="whitespace-nowrap rounded-md border border-[rgba(220,174,79,0.35)] bg-white/5 px-3.5 py-1.5 text-[0.8rem] text-[var(--cream)]"
          />

          <div className="mt-12 grid gap-5 min-[800px]:grid-cols-2">
            {stores.map((s) => (
              <article key={s.name} className="store border border-white/15">
                <span className="chip-gold">{s.type}</span>
                <h3>{s.name}</h3>
                <p>
                  {s.address}, {s.city}
                </p>
                <a href={s.mapsUrl} target="_blank" rel="noreferrer" className="link-quiet">
                  <MapPin size={14} /> Open in Maps
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
