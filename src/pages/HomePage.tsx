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
    <div className="home-page">
      <Hero />

      <section className="section-gap">
        <div className="container-wide">
          <div className="section-head-row">
            <SectionHeading
              eyebrow="Featured ranges"
              title="Core ranges buyers check first."
              description="Quick visual access to recliners, leg collections, trims, and workshop essentials."
            />
          </div>

          <div className="featured-range-grid">
            {rangeItems.map((category, index) => (
              <article
                key={`range-slot-${index}`}
                className="range-card"
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <div className="range-card__media">
                  <MediaCarousel
                    images={category.images}
                    alt={category.title}
                    autoPlay
                    showArrows
                    showDots
                    showCount={false}
                  />
                </div>
                <div className="range-card__body">
                  <div className="range-card__meta-row">
                    <span className="chip">{category.code}</span>
                    <span className="range-card__subtitle">{category.subtitle}</span>
                  </div>
                  <h3>{category.title}</h3>
                  <p className="range-card__summary">{category.summary}</p>
                  <div className="range-card__items">
                    {category.items.slice(0, 3).map((item) => (
                      <span key={`${category.id}-${item}`}>{item}</span>
                    ))}
                  </div>
                  <Link href={`/products#${category.id}`} className="button button-secondary">
                    Open this range
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="section-index section-index--with-arrows" data-reveal>
            <div className="section-index__pager">
              <button
                type="button"
                className="icon-button section-index__arrow"
                onPointerDown={(event) => event.stopPropagation()}
                aria-label="Previous featured ranges"
                onClick={() =>
                  setRangePage((current) => (current - 1 + rangePageCount) % rangePageCount)
                }
              >
                <ChevronLeft size={18} />
              </button>

              <div className="section-index__dots">
                {Array.from({ length: rangePageCount }).map((_, index) => (
                  <button
                    key={`range-page-${index}`}
                    type="button"
                    className={`section-index__dot${index === rangePage ? " is-active" : ""}`}
                    onClick={() => setRangePage(index)}
                    aria-label={`Go to featured ranges page ${index + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="icon-button section-index__arrow"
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

      <section className="section-gap section-muted">
        <div className="container-wide">
          <div className="section-head-row">
            <SectionHeading
              eyebrow="Featured products"
              title="Selected stock highlights."
              description="Open key items for photos, features, and contact-ready product details."
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {productItems.map((product, index) => (
              <div key={`product-slot-${index}`} style={{ transitionDelay: `${index * 80}ms` }}>
                <ProductCard
                  product={product}
                  onOpen={() => navigate(`/products#${product.id}`)}
                  whatsappUrl={buildWhatsappUrl(product.name)}
                />
              </div>
            ))}
          </div>

          <div className="section-index section-index--with-arrows" data-reveal>
            <div className="section-index__pager">
              <button
                type="button"
                className="icon-button section-index__arrow"
                onPointerDown={(event) => event.stopPropagation()}
                aria-label="Previous featured products"
                onClick={() =>
                  setProductPage((current) => (current - 1 + productPageCount) % productPageCount)
                }
              >
                <ChevronLeft size={18} />
              </button>

              <div className="section-index__dots">
                {Array.from({ length: productPageCount }).map((_, index) => (
                  <button
                    key={`product-page-${index}`}
                    type="button"
                    className={`section-index__dot${index === productPage ? " is-active" : ""}`}
                    onClick={() => setProductPage(index)}
                    aria-label={`Go to featured products page ${index + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="icon-button section-index__arrow"
                onPointerDown={(event) => event.stopPropagation()}
                aria-label="Next featured products"
                onClick={() => setProductPage((current) => (current + 1) % productPageCount)}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <span>
              {String(productPage + 1).padStart(2, "0")} / {String(productPageCount).padStart(2, "0")}
            </span>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container-wide">
          <div className="value-panel surface-dark">
            <SectionHeading
              eyebrow="Why Dharamdas Trading Company"
              title="A supply partner built around workshop demand."
              description={`${BRAND.name} supports repeat buying, replacement needs, and project-led sourcing across sofa hardware and upholstery supplies.`}
            />

            <div className="grid gap-5 lg:grid-cols-3">
              {SPECIALIZATIONS.map((specialization, index) => (
                <article
                  key={specialization.title}
                  className="value-card"
                  data-reveal
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <p className="value-card__kicker">Supply role</p>
                  <h3>{specialization.title}</h3>
                  <p className="value-card__summary">{specialization.summary}</p>
                  <ul>
                    {specialization.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container-wide">
          <div className="grid gap-10 xl:grid-cols-[0.88fr_1.12fr] xl:items-start">
            <div>
              <SectionHeading
                eyebrow="Brands and locations"
                title="Trusted lines with two Bengaluru touchpoints."
                description={`${BRAND.name} serves walk-in buyers, workshop restocking, and project enquiries from its store and warehouse locations.`}
              />
              <div className="brand-cloud" data-reveal>
                {BRANDS.map((brand) => (
                  <span key={brand} className="chip brand-cloud__item">
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            <div className="store-grid">
              {STORES.map((store, index) => (
                <article
                  key={store.name}
                  className="store-card"
                  data-reveal="right"
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <span className="chip">{store.type}</span>
                  <h3>{store.name}</h3>
                  <p className="store-card__address">
                    <span>{store.address}</span>
                    <span>{store.city}</span>
                  </p>
                  <a href={store.mapsUrl} target="_blank" rel="noreferrer">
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

