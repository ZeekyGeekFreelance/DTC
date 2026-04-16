import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Hero } from "../components/Hero";
import { MediaCarousel } from "../components/MediaCarousel";
import { ProductCard } from "../components/ProductCard";
import { SectionHeading } from "../components/SectionHeading";
import {
  BRAND,
  BRANDS,
  CATEGORIES,
  FEATURED_CATEGORY_IDS,
  FEATURED_PRODUCT_IDS,
  PRODUCTS,
  SPECIALIZATIONS,
  STORES,
} from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import { useReveal } from "../hooks/useReveal";
import { ui } from "../lib/ui";

const RANGE_PAGE_SIZE = 3;
const PRODUCT_PAGE_SIZE = 3;

function buildWhatsappUrl(productName: string) {
  return `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(`Hello, I want to enquire about ${productName}.`)}`;
}

function getLoopedPageItems<T>(items: T[], page: number, pageSize: number) {
  if (!items.length) {
    return [];
  }

  return Array.from({ length: pageSize }, (_, offset) => {
    const index = (page * pageSize + offset) % items.length;
    return items[index];
  });
}

export function HomePage() {
  const [, navigate] = useLocation();
  const [rangePage, setRangePage] = useState(0);
  const [productPage, setProductPage] = useState(0);

  usePageTitle("Dharamdas Trading Company | Sofa Hardware Specialists");
  useReveal();

  const featuredRanges = CATEGORIES.filter((category) =>
    FEATURED_CATEGORY_IDS.includes(category.id),
  );
  const featuredProducts = PRODUCTS.filter((product) =>
    FEATURED_PRODUCT_IDS.includes(product.id),
  );
  const rangePageCount = Math.max(1, Math.ceil(featuredRanges.length / RANGE_PAGE_SIZE));
  const productPageCount = Math.max(1, Math.ceil(featuredProducts.length / PRODUCT_PAGE_SIZE));

  useEffect(() => {
    if (rangePageCount <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setRangePage((current) => (current + 1) % rangePageCount);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [rangePageCount]);

  useEffect(() => {
    if (productPageCount <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setProductPage((current) => (current + 1) % productPageCount);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [productPageCount]);

  const rangeItems = getLoopedPageItems(featuredRanges, rangePage, RANGE_PAGE_SIZE);
  const productItems = getLoopedPageItems(featuredProducts, productPage, PRODUCT_PAGE_SIZE);

  return (
    <div className="[--home-range-card-height:36rem] [--home-product-card-height:38.5rem]">
      <Hero />

      <section className={ui.sectionGap}>
        <div className={ui.containerWide}>
          <div className={ui.sectionHeadRow}>
            <SectionHeading
              eyebrow="Featured ranges"
              title="Core ranges buyers check first."
              description="Quick visual access to recliners, leg collections, trims, and workshop essentials."
            />
          </div>

          <div className="grid items-stretch gap-[1.45rem] lg:grid-cols-3 max-[780px]:gap-[1.35rem] max-[560px]:gap-[1.2rem]">
            {rangeItems.map((category, index) => (
              <article
                key={`range-slot-${index}`}
                className="grid h-[var(--home-range-card-height)] min-h-0 transform-gpu grid-rows-[minmax(0,48%)_minmax(0,52%)] overflow-hidden rounded-[1.6rem] border border-[color:var(--border)] bg-white/80 [backface-visibility:hidden] [will-change:transform] shadow-[0_24px_70px_rgba(39,24,12,0.08)] transition-[transform,box-shadow,border-color,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.014] hover:border-[rgba(191,98,44,0.2)] hover:shadow-[0_28px_64px_rgba(39,24,12,0.14)] max-[780px]:rounded-[1.5rem] max-[560px]:rounded-[1.25rem]"
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <div className="min-h-0 border-b border-[color:var(--border)]">
                  <MediaCarousel
                    images={category.images}
                    alt={category.title}
                    autoPlay
                    showArrows
                    showDots
                    showCount={false}
                    className="h-full aspect-auto"
                  />
                </div>
                <div className="grid min-h-0 grid-rows-[auto_auto_minmax(0,1fr)_auto_auto] gap-[0.9rem] overflow-hidden px-[1.35rem] py-[1.2rem] max-[780px]:gap-[1rem] max-[780px]:p-[1.25rem] max-[560px]:p-[1.15rem] max-[380px]:p-[1rem]">
                  <div className="flex flex-wrap items-center justify-between gap-[0.7rem]">
                    <span className={ui.chip}>{category.code}</span>
                    <span className="truncate whitespace-nowrap text-right text-[0.78rem] font-bold uppercase tracking-[0.08em] text-[color:var(--text-faint)] max-[380px]:text-[0.7rem]">
                      {category.subtitle}
                    </span>
                  </div>
                  <h3 className="m-0 line-clamp-2 font-display text-[clamp(1.65rem,2vw,2.05rem)] leading-[1.02] tracking-[-0.02em] max-[780px]:text-[clamp(1.45rem,7vw,2rem)] max-[780px]:leading-[1.04] max-[560px]:text-[clamp(1.3rem,7vw,1.75rem)] max-[380px]:text-[clamp(1.18rem,8vw,1.5rem)]">
                    {category.title}
                  </h3>
                  <p className="m-0 line-clamp-3 min-h-0 leading-[1.8] text-[color:var(--text-soft)] max-[780px]:text-[0.92rem] max-[780px]:leading-[1.55] max-[560px]:text-[0.9rem] max-[380px]:text-[0.86rem] max-[380px]:leading-[1.45]">
                    {category.summary}
                  </p>
                  <div className="m-0 flex min-h-[2.05rem] max-h-[2.05rem] min-w-0 flex-wrap items-center gap-[0.48rem] overflow-hidden">
                    {category.items.slice(0, 3).map((item) => (
                      <span
                        key={`${category.id}-${item}`}
                        className="inline-flex min-h-[2.05rem] max-w-full items-center justify-center overflow-hidden text-ellipsis whitespace-nowrap rounded-full bg-[color:var(--accent-pale)] px-[0.68rem] py-[0.28rem] text-[0.74rem] font-bold leading-[1.05] text-[color:var(--accent-dark)] max-[780px]:min-h-[1.85rem] max-[780px]:px-[0.56rem] max-[780px]:py-[0.24rem] max-[780px]:text-[0.68rem] max-[380px]:min-h-[1.7rem] max-[380px]:px-[0.48rem] max-[380px]:py-[0.2rem] max-[380px]:text-[0.64rem]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/products#${category.id}`}
                    className={`${ui.buttonBase} ${ui.buttonSecondary} min-w-0 self-end`}
                  >
                    Open this range
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className={`${ui.sectionIndex} ${ui.sectionIndexWithArrows}`} data-reveal>
            <div className={ui.sectionIndexPager}>
              <button
                type="button"
                className={ui.iconButton}
                onPointerDown={(event) => event.stopPropagation()}
                aria-label="Previous featured ranges"
                onClick={() =>
                  setRangePage((current) => (current - 1 + rangePageCount) % rangePageCount)
                }
              >
                <ChevronLeft size={18} />
              </button>

              <div className={ui.sectionIndexDots}>
                {Array.from({ length: rangePageCount }).map((_, index) => {
                  const active = index === rangePage;
                  return (
                    <button
                      key={`range-page-${index}`}
                      type="button"
                      className={`${ui.sectionIndexDot} ${active ? "scale-110" : ""}`.trim()}
                      style={{
                        backgroundColor: active
                          ? "var(--accent)"
                          : "rgba(36,22,13,0.18)",
                      }}
                      onClick={() => setRangePage(index)}
                      aria-label={`Go to featured ranges page ${index + 1}`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                className={ui.iconButton}
                onPointerDown={(event) => event.stopPropagation()}
                aria-label="Next featured ranges"
                onClick={() => setRangePage((current) => (current + 1) % rangePageCount)}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <span>
              {String(rangePage + 1).padStart(2, "0")} / {String(rangePageCount).padStart(2, "0")}
            </span>
          </div>
        </div>
      </section>

      <section className={`${ui.sectionGap} ${ui.sectionMuted}`}>
        <div className={ui.containerWide}>
          <div className={ui.sectionHeadRow}>
            <SectionHeading
              eyebrow="Featured products"
              title="Selected stock highlights."
              description="Open key items for photos, features, and contact-ready product details."
            />
          </div>

          <div className="grid items-stretch gap-7 max-[780px]:gap-[1.35rem] max-[560px]:gap-[1.2rem] lg:grid-cols-3">
            {productItems.map((product, index) => (
              <div
                key={`product-slot-${index}`}
                className="flex min-w-0"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <ProductCard
                  product={product}
                  onOpen={() => navigate(`/products#${product.id}`)}
                  whatsappUrl={buildWhatsappUrl(product.name)}
                  className="h-[var(--home-product-card-height)] w-full"
                />
              </div>
            ))}
          </div>

          <div className={`${ui.sectionIndex} ${ui.sectionIndexWithArrows}`} data-reveal>
            <div className={ui.sectionIndexPager}>
              <button
                type="button"
                className={ui.iconButton}
                onPointerDown={(event) => event.stopPropagation()}
                aria-label="Previous featured products"
                onClick={() =>
                  setProductPage((current) => (current - 1 + productPageCount) % productPageCount)
                }
              >
                <ChevronLeft size={18} />
              </button>

              <div className={ui.sectionIndexDots}>
                {Array.from({ length: productPageCount }).map((_, index) => {
                  const active = index === productPage;
                  return (
                    <button
                      key={`product-page-${index}`}
                      type="button"
                      className={`${ui.sectionIndexDot} ${active ? "scale-110" : ""}`.trim()}
                      style={{
                        backgroundColor: active
                          ? "var(--accent)"
                          : "rgba(36,22,13,0.18)",
                      }}
                      onClick={() => setProductPage(index)}
                      aria-label={`Go to featured products page ${index + 1}`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                className={ui.iconButton}
                onPointerDown={(event) => event.stopPropagation()}
                aria-label="Next featured products"
                onClick={() => setProductPage((current) => (current + 1) % productPageCount)}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <span>
              {String(productPage + 1).padStart(2, "0")} /{" "}
              {String(productPageCount).padStart(2, "0")}
            </span>
          </div>
        </div>
      </section>

      <section className={ui.sectionGap}>
        <div className={ui.containerWide}>
          <div className={`rounded-[2.2rem] p-8 max-[780px]:rounded-[1.5rem] max-[780px]:p-4 max-[560px]:rounded-[1.25rem] max-[560px]:p-[0.88rem] ${ui.surfaceDark}`}>
            <SectionHeading
              eyebrow="Why Dharamdas Trading Company"
              title="A supply partner built around workshop demand."
              description={`${BRAND.name} supports repeat buying, replacement needs, and project-led sourcing across sofa hardware and upholstery supplies.`}
            />

            <div className="grid gap-6 max-[780px]:gap-[1.35rem] max-[560px]:gap-[1.2rem] lg:grid-cols-3">
              {SPECIALIZATIONS.map((specialization, index) => (
                <article
                  key={specialization.title}
                  className="flex h-full transform-gpu flex-col gap-[0.85rem] rounded-[1.6rem] border border-white/10 bg-white/5 p-[1.55rem] text-inherit [backface-visibility:hidden] [will-change:transform] transition-[transform,box-shadow,border-color,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.014] max-[780px]:rounded-[1.5rem] max-[780px]:p-4 max-[560px]:rounded-[1.25rem] max-[560px]:p-[0.88rem] max-[380px]:p-[0.82rem]"
                  data-reveal
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <p className="m-0 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-[rgba(255,255,255,0.62)]">
                    Supply role
                  </p>
                  <h3 className="m-0 font-display text-[clamp(1.45rem,1.8vw,1.75rem)] leading-[1.06]">
                    {specialization.title}
                  </h3>
                  <p className="m-0 line-clamp-3 text-[color:inherit] opacity-85 max-[780px]:text-[0.92rem] max-[780px]:leading-[1.55]">
                    {specialization.summary}
                  </p>
                  <ul className="mt-auto grid gap-[0.34rem]">
                    {specialization.items.map((item) => (
                      <li key={item} className="flex items-start gap-[0.6rem]">
                        <span
                          aria-hidden="true"
                          className="mt-[0.42rem] h-[0.36rem] w-[0.36rem] shrink-0 rounded-full bg-[rgba(241,211,184,0.94)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={ui.sectionGap}>
        <div className={ui.containerWide}>
          <div className="grid gap-10 xl:grid-cols-[0.88fr_1.12fr] xl:items-start">
            <div>
              <SectionHeading
                eyebrow="Brands and locations"
                title="Trusted lines with two Bengaluru touchpoints."
                description={`${BRAND.name} serves walk-in buyers, workshop restocking, and project enquiries from its store and warehouse locations.`}
              />
              <div className="flex flex-wrap gap-[0.75rem] max-[780px]:gap-[0.9rem]" data-reveal>
                {BRANDS.map((brand) => (
                  <span
                    key={brand}
                    className={`${ui.chip} bg-white/85`}
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-[1.45rem] max-[780px]:gap-[1.35rem] max-[560px]:gap-[1.2rem]">
              {STORES.map((store, index) => (
                <article
                  key={store.name}
                  className="flex h-full min-h-[17rem] transform-gpu flex-col gap-[0.72rem] overflow-hidden rounded-[1.6rem] border border-[color:var(--border)] bg-white/80 p-[1.55rem] px-[1.65rem] [backface-visibility:hidden] [will-change:transform] shadow-[0_24px_70px_rgba(39,24,12,0.08)] transition-[transform,box-shadow,border-color,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.014] max-[780px]:min-h-0 max-[780px]:rounded-[1.5rem] max-[780px]:p-4 max-[560px]:rounded-[1.25rem] max-[560px]:p-[0.88rem] max-[380px]:p-[0.82rem]"
                  data-reveal="right"
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <span className={ui.chip}>{store.type}</span>
                  <h3 className="m-0 mt-[0.15rem] font-display text-[clamp(1.5rem,2vw,1.9rem)] leading-[1.04]">
                    {store.name}
                  </h3>
                  <p className="mt-[0.2rem] grid gap-[0.5rem] text-[color:var(--text-soft)] leading-[1.78]">
                    <span>{store.address}</span>
                    <span>{store.city}</span>
                  </p>
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-start gap-[0.55rem] text-[0.92rem] font-bold text-[color:var(--accent)]"
                  >
                    <MapPin size={15} />
                    Open in Maps
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

