import { ArrowLeft, ChevronLeft, ChevronRight, MessageCircle, Minus, Phone, Plus, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useRoute } from "wouter";
import { useSiteContent } from "../cms/SiteContentProvider";
import type { Product } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import { ui } from "../lib/ui";

const SWIPE_THRESHOLD = 36;

function buildWhatsappUrl(product: Product, phoneRaw: string, qty: number, variantLabel?: string) {
  const variantNote = variantLabel ? ` Variant: ${variantLabel}.` : "";
  const qtyNote = qty > 1 ? ` Quantity needed: ${qty}.` : "";
  const message = `Hello, I want details about ${product.name} (${product.brand}) from the ${product.categoryTitle} range.${variantNote}${qtyNote} Catalogue ref: ${product.referencePageIds.join(", ")}.`;
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function ProductDetailPage() {
  const [, params] = useRoute("/products/:slug");
  const slug = params?.slug ? decodeURIComponent(params.slug) : "";
  const { content } = useSiteContent();
  const { brand: siteBrand, products } = content;

  const product = useMemo(() => {
    const clean = slug.replace(/^product-/, "");
    const aliased = clean === "sofa-legs-y-shape-sofa-leg" ? "fancy-legs-y-shape-corner-leg" : clean;
    return products.find((p) => {
      const pSlug = p.slug.replace(/^product-/, "");
      const pId = p.id.replace(/^product-/, "");
      return (
        p.slug === slug ||
        p.id === slug ||
        pSlug === aliased ||
        pId === aliased
      );
    });
  }, [products, slug]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (p) =>
          p.id !== product.id &&
          (p.categoryId === product.categoryId || p.brand === product.brand),
      )
      .slice(0, 4);
  }, [product, products]);

  usePageTitle(product ? `${product.name} | ${siteBrand.name}` : `Product | ${siteBrand.name}`);

  const media = useMemo(
    () => (product?.images.length ? product.images : ["/catalogue/page-000.jpg"]),
    [product],
  );
  const [activeImage, setActiveImage] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const swipeStartX = useRef<number | null>(null);
  const swipeDeltaX = useRef(0);

  const variants = product?.variants ?? [];
  const activeVariant = variants[selectedVariantIdx];

  useEffect(() => {
    setActiveImage(0);
    setFullscreen(false);
    setQuantity(1);
    setSelectedVariantIdx(0);
    setIsZooming(false);
  }, [slug]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && fullscreen) {
        setFullscreen(false);
      }
      if (media.length > 1 && event.key === "ArrowRight") {
        setActiveImage((current) => (current + 1) % media.length);
      }
      if (media.length > 1 && event.key === "ArrowLeft") {
        setActiveImage((current) => (current - 1 + media.length) % media.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [fullscreen, media.length]);

  const move = (direction: number) => {
    setActiveImage((current) => (current + direction + media.length) % media.length);
  };

  const beginSwipe = (clientX: number) => {
    swipeStartX.current = clientX;
    swipeDeltaX.current = 0;
  };

  const trackSwipe = (clientX: number) => {
    if (swipeStartX.current !== null) swipeDeltaX.current = clientX - swipeStartX.current;
  };

  const finishSwipe = () => {
    if (swipeStartX.current === null) return;
    const delta = swipeDeltaX.current;
    swipeStartX.current = null;
    swipeDeltaX.current = 0;
    if (Math.abs(delta) >= SWIPE_THRESHOLD && media.length > 1) {
      move(delta < 0 ? 1 : -1);
    }
  };

  if (!product) {
    return (
      <div className="pt-[6.5rem] pb-20">
        <div className={ui.containerWide}>
          <div className="rounded-2xl border border-[var(--border)] bg-white p-12 text-center">
            <h1 className="m-0 text-[1.6rem] text-[var(--forest-deep)]">Product not found</h1>
            <p className="mt-2 text-[0.9rem] text-[var(--text-soft)]">
              This item may have moved or been updated in the catalogue.
            </p>
            <Link href="/products" className="btn-gold mt-6">
              <ArrowLeft size={15} /> Back to products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[6rem] pb-20">
      {fullscreen && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/92 p-4"
          onClick={() => setFullscreen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Full screen product image"
        >
          <button
            type="button"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border-0 bg-white/15 text-white hover:bg-white/25"
            onClick={() => setFullscreen(false)}
            aria-label="Close full screen"
          >
            <X size={20} />
          </button>

          {media.length > 1 && (
            <button
              type="button"
              className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-white/15 text-white hover:bg-white/25"
              onClick={(e) => {
                e.stopPropagation();
                move(-1);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          <img
            src={media[activeImage]}
            alt={`${product.name} view ${activeImage + 1}`}
            className="max-h-[90vh] max-w-[90vw] rounded-xl bg-white object-contain p-4"
            onClick={(e) => e.stopPropagation()}
          />

          {media.length > 1 && (
            <button
              type="button"
              className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-white/15 text-white hover:bg-white/25"
              onClick={(e) => {
                e.stopPropagation();
                move(1);
              }}
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      )}

      <div className={ui.containerWide}>
        {/* Breadcrumb + Back link */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[0.8rem] text-[var(--text-faint)]">
            <Link href="/" className="hover:text-[var(--forest)]">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[var(--forest)]">Products</Link>
            <span>/</span>
            <span className="font-semibold text-[var(--forest-deep)]">{product.name}</span>
          </nav>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-[var(--forest)] hover:text-[var(--accent-dark)]"
          >
            <ArrowLeft size={14} /> All products
          </Link>
        </div>

        {/* 2-Column E-Commerce Product Page */}
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(21rem,0.85fr)]">
          {/* LEFT COLUMN: Gallery Stage + Thumbnails + Title + Specs */}
          <div className="min-w-0">
            <div
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-6"
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => setIsZooming(false)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
                const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
                setZoomOrigin({ x, y });
              }}
              onTouchStart={(e) => beginSwipe(e.changedTouches[0].clientX)}
              onTouchMove={(e) => trackSwipe(e.changedTouches[0].clientX)}
              onTouchEnd={finishSwipe}
              onTouchCancel={finishSwipe}
            >
              <button
                type="button"
                onClick={() => setFullscreen(true)}
                className="h-full w-full cursor-zoom-in border-0 bg-transparent p-0"
                aria-label="Zoom product image"
              >
                <img
                  src={media[activeImage]}
                  alt={`${product.name} view ${activeImage + 1}`}
                  style={{
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    transform: isZooming ? "scale(2.2)" : "scale(1)",
                  }}
                  className="h-full w-full object-contain transition-transform duration-150 ease-out"
                />
              </button>

              {media.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-white/90 text-[var(--forest-deep)] shadow-sm transition-colors hover:border-[var(--forest)]"
                  >
                    <ChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-white/90 text-[var(--forest-deep)] shadow-sm transition-colors hover:border-[var(--forest)]"
                  >
                    <ChevronRight size={17} />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setFullscreen(true)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-white/95 px-3.5 py-1.5 text-[0.72rem] font-medium text-[var(--text-soft)] shadow-sm hover:text-[var(--forest-deep)]"
              >
                <Search size={12} /> Hover / click to magnify
              </button>
            </div>

            {media.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {media.map((image, idx) => {
                  const active = idx === activeImage;
                  return (
                    <button
                      key={`${product.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      aria-label={`View angle ${idx + 1}`}
                      className={`h-18 w-18 overflow-hidden rounded-xl border bg-white p-1.5 transition-all ${
                        active
                          ? "border-[var(--forest)] ring-2 ring-[rgba(220,174,79,0.5)]"
                          : "border-[var(--border)] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img src={image} alt="" className="h-full w-full object-contain" />
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[0.74rem] font-bold uppercase tracking-[0.12em] text-[var(--text-faint)]">
                  {product.categoryTitle}
                </span>
                {product.referencePageIds.map((pid) => (
                  <span
                    key={pid}
                    className="rounded-md border border-[var(--border)] bg-white px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-[var(--accent-dark)]"
                  >
                    REF: {pid}
                  </span>
                ))}
              </div>
              <h1 className="m-0 mt-2 font-sans text-[clamp(1.7rem,2.6vw,2.3rem)] font-bold tracking-tight normal-case text-[var(--forest-deep)]">
                {product.name}
              </h1>
              <p className="m-0 mt-3 text-[0.94rem] leading-[1.75] text-[var(--text-soft)]">
                {product.description}
              </p>
            </div>

            <div className="mt-7 rounded-2xl border border-[var(--border)] bg-white p-6">
              <h2 className="m-0 text-[0.76rem] font-bold uppercase tracking-[0.14em] text-[var(--text-faint)]">
                Specifications &amp; Highlights
              </h2>
              <ul className="m-0 mt-3.5 grid gap-2.5 pl-4 text-[0.88rem] leading-[1.65] text-[var(--text-soft)]">
                {product.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Spec & Trade Enquiry Card */}
          <aside className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[0_8px_30px_rgba(36,74,39,0.06)]">
              <div className="grid gap-4">
                <div>
                  <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-faint)]">
                    Brand
                  </span>
                  <div className="mt-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[0.9rem] font-semibold text-[var(--forest-deep)]">
                    {product.brand}
                  </div>
                </div>

                <div>
                  <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-faint)]">
                    Application
                  </span>
                  <div className="mt-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[0.9rem] font-medium text-[var(--text-soft)]">
                    {product.type}
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[var(--border)] bg-[rgba(255,251,230,0.7)] p-4">
                <div className="grid gap-2.5 text-[0.82rem]">
                  {activeVariant?.sku && (
                    <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-2">
                      <span className="text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[var(--text-faint)]">
                        Variant SKU
                      </span>
                      <span className="font-mono font-bold text-[var(--forest-deep)]">{activeVariant.sku}</span>
                    </div>
                  )}
                  {product.specs.slice(0, 4).map((s) => (
                    <div key={s.label} className="flex items-center justify-between gap-3">
                      <span className="text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[var(--text-faint)]">
                        {s.label}
                      </span>
                      <span className="text-right font-semibold text-[var(--forest-deep)]">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {variants.length > 0 && (
                <div className="mt-5">
                  <span className="block text-[0.78rem] font-semibold text-[var(--forest-deep)]">
                    Select Variant / Finish
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {variants.map((v, idx) => {
                      const selected = idx === selectedVariantIdx;
                      return (
                        <button
                          key={`${v.label}-${idx}`}
                          type="button"
                          onClick={() => {
                            setSelectedVariantIdx(idx);
                            if (typeof v.imageIndex === "number" && v.imageIndex >= 0 && v.imageIndex < media.length) {
                              setActiveImage(v.imageIndex);
                            }
                          }}
                          className={`rounded-full border px-3.5 py-1.5 text-[0.78rem] font-semibold transition-all ${
                            selected
                              ? "border-[var(--forest-deep)] bg-[var(--forest-deep)] text-[var(--cream)] shadow-sm"
                              : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-soft)] hover:border-[var(--forest)]"
                          }`}
                        >
                          {v.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-5">
                <span className="block text-[0.78rem] font-semibold text-[var(--forest-deep)]">
                  Enquiry Quantity
                </span>
                <div className="mt-2 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--forest-deep)] hover:border-[var(--forest)]"
                  >
                    <Minus size={14} />
                  </button>
                  <div className="flex-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] py-2 text-center text-[0.9rem] font-semibold text-[var(--forest-deep)]">
                    {quantity}
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--forest-deep)] hover:border-[var(--forest)]"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                <a
                  href={buildWhatsappUrl(product, siteBrand.phoneRaw, quantity, activeVariant?.label)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold w-full justify-center py-3"
                >
                  <MessageCircle size={16} />
                  Enquire on WhatsApp
                </a>
                <a
                  href={siteBrand.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] py-2.5 text-[0.84rem] font-semibold text-[var(--forest-deep)] transition-colors hover:border-[var(--forest)] hover:bg-white"
                >
                  <Phone size={15} />
                  Call {siteBrand.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Hardware */}
        {relatedProducts.length > 0 && (
          <section className="mt-14 border-t border-[var(--border)] pt-8">
            <h2 className="m-0 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[var(--text-faint)]">
              Related Hardware
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="flex items-center gap-3.5 rounded-xl border border-[var(--border)] bg-white p-3.5 transition-all hover:border-[var(--forest)] hover:shadow-sm"
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 rounded-lg border border-[var(--border)] bg-white object-contain p-1"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <span className="block truncate text-[0.66rem] font-bold uppercase tracking-[0.1em] text-[var(--accent-dark)]">
                      {item.brand}
                    </span>
                    <strong className="block truncate text-[0.86rem] font-semibold text-[var(--forest-deep)]">
                      {item.name}
                    </strong>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
