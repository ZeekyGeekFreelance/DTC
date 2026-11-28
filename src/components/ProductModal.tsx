import { ChevronLeft, ChevronRight, MessageCircle, Minus, Phone, Plus, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSiteContent } from "../cms/SiteContentProvider";
import type { Product } from "../data/site";

type ProductModalProps = {
  product: Product;
  relatedProducts: Product[];
  onClose: () => void;
  onOpenProduct: (product: Product) => void;
};

const SWIPE_THRESHOLD = 36;

function buildWhatsappUrl(product: Product, phoneRaw: string, qty: number) {
  const qtyNote = qty > 1 ? ` Quantity needed: ${qty}.` : "";
  const message = `Hello, I want details about ${product.name} (${product.brand}) from the ${product.categoryTitle} range.${qtyNote} Catalogue ref: ${product.referencePageIds.join(", ")}.`;
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function ProductModal({
  product,
  relatedProducts,
  onClose,
  onOpenProduct,
}: ProductModalProps) {
  const { content } = useSiteContent();
  const { brand: siteBrand } = content;

  const media = useMemo(
    () => (product.images.length ? product.images : ["/catalogue/page-000.jpg"]),
    [product.images],
  );
  const [activeImage, setActiveImage] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const swipeStartX = useRef<number | null>(null);
  const swipeDeltaX = useRef(0);

  useEffect(() => {
    setActiveImage(0);
    setFullscreen(false);
    setQuantity(1);
  }, [product.id]);

  useEffect(() => {
    const scrollY = window.scrollY;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyWidth = document.body.style.width;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.width = prevBodyWidth;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.scrollTo(0, scrollY);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (fullscreen) {
          setFullscreen(false);
          return;
        }
        onClose();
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
  }, [fullscreen, media.length, onClose]);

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

  return (
    <>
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

      <div
        className="fixed inset-0 z-[130] flex items-center justify-center overflow-y-auto bg-[rgba(18,30,19,0.62)] p-4 backdrop-blur-sm max-[780px]:p-0"
        onClick={onClose}
      >
        <div
          className="relative flex max-h-[92vh] w-[min(1220px,100%)] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--cream)] shadow-2xl max-[780px]:h-[100dvh] max-[780px]:max-h-none max-[780px]:rounded-none"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} details`}
        >
          {/* Top close bar */}
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-6 py-3.5">
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--text-faint)]">
              {product.categoryTitle} &middot; {product.brand}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--forest-deep)] transition-colors hover:border-[var(--forest)]"
            >
              <X size={16} />
            </button>
          </div>

          {/* Main scrollable body — NMPL-inspired 2-column e-commerce layout */}
          <div className="min-h-0 flex-1 overflow-y-auto p-6 md:p-8">
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)]">
              {/* LEFT COLUMN: Gallery Stage + Thumbnails + Title + Specs */}
              <div className="min-w-0">
                {/* Main Image Stage */}
                <div
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-6"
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
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  {media.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => move(-1)}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-white/90 text-[var(--forest-deep)] shadow-sm transition-colors hover:border-[var(--forest)]"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => move(1)}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-white/90 text-[var(--forest-deep)] shadow-sm transition-colors hover:border-[var(--forest)]"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setFullscreen(true)}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-white/95 px-3 py-1 text-[0.72rem] font-medium text-[var(--text-soft)] shadow-sm hover:text-[var(--forest-deep)]"
                  >
                    <Search size={12} /> Click to magnify
                  </button>
                </div>

                {/* Horizontal Thumbnail Strip */}
                {media.length > 1 && (
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    {media.map((image, idx) => {
                      const active = idx === activeImage;
                      return (
                        <button
                          key={`${product.id}-thumb-${idx}`}
                          type="button"
                          onClick={() => setActiveImage(idx)}
                          aria-label={`View angle ${idx + 1}`}
                          className={`h-16 w-16 overflow-hidden rounded-xl border bg-white p-1.5 transition-all ${
                            active
                              ? "border-[var(--forest)] ring-2 ring-[rgba(220,174,79,0.45)]"
                              : "border-[var(--border)] opacity-75 hover:opacity-100"
                          }`}
                        >
                          <img src={image} alt="" className="h-full w-full object-contain" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Title & Chips (NMPL style) */}
                <div className="mt-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--text-faint)]">
                      {product.categoryTitle}
                    </span>
                    {product.referencePageIds.map((pid) => (
                      <span
                        key={pid}
                        className="rounded-md border border-[var(--border)] bg-white px-2 py-0.5 font-mono text-[0.68rem] font-semibold text-[var(--accent-dark)]"
                      >
                        REF: {pid}
                      </span>
                    ))}
                  </div>
                  <h2 className="m-0 mt-2 font-sans text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-tight normal-case text-[var(--forest-deep)]">
                    {product.name}
                  </h2>
                  <p className="m-0 mt-2 text-[0.9rem] leading-[1.7] text-[var(--text-soft)]">
                    {product.description}
                  </p>
                </div>

                {/* Specifications & Highlights Card */}
                <div className="mt-6 rounded-2xl border border-[var(--border)] bg-white p-5">
                  <h3 className="m-0 text-[0.74rem] font-bold uppercase tracking-[0.14em] text-[var(--text-faint)]">
                    Specifications &amp; Highlights
                  </h3>
                  <ul className="m-0 mt-3 grid gap-2 pl-4 text-[0.86rem] leading-[1.6] text-[var(--text-soft)]">
                    {product.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* RIGHT COLUMN: Clean Sticky Spec & Enquiry Card */}
              <div className="lg:sticky lg:top-0">
                <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[0_8px_28px_rgba(36,74,39,0.06)]">
                  <div className="grid gap-3.5">
                    <div>
                      <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-faint)]">
                        Brand
                      </span>
                      <div className="mt-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[0.88rem] font-semibold text-[var(--forest-deep)]">
                        {product.brand}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-faint)]">
                        Application
                      </span>
                      <div className="mt-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[0.88rem] font-medium text-[var(--text-soft)]">
                        {product.type}
                      </div>
                    </div>
                  </div>

                  {/* Soft-tinted spec summary box (NMPL SKU/HSN style) */}
                  <div className="mt-4 rounded-xl border border-[var(--border)] bg-[rgba(255,251,230,0.65)] p-4">
                    <div className="grid gap-2 text-[0.8rem]">
                      {product.specs.slice(0, 4).map((s) => (
                        <div key={s.label} className="flex items-center justify-between gap-3">
                          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[var(--text-faint)]">
                            {s.label}
                          </span>
                          <span className="font-semibold text-[var(--forest-deep)]">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quantity Selector */}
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

                  {/* Two-color layered pill CTAs */}
                  <div className="mt-6 grid gap-3">
                    <a
                      href={buildWhatsappUrl(product, siteBrand.phoneRaw, quantity)}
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
              </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
              <div className="mt-10 border-t border-[var(--border)] pt-6">
                <h3 className="m-0 text-[0.76rem] font-bold uppercase tracking-[0.14em] text-[var(--text-faint)]">
                  Related Hardware
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {relatedProducts.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onOpenProduct(item)}
                      className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-white p-3 text-left transition-all hover:border-[var(--forest)]"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="h-12 w-12 shrink-0 rounded-lg border border-[var(--border)] bg-white object-contain p-1"
                        loading="lazy"
                      />
                      <div className="min-w-0">
                        <span className="block truncate text-[0.66rem] font-bold uppercase tracking-[0.1em] text-[var(--accent-dark)]">
                          {item.brand}
                        </span>
                        <strong className="block truncate text-[0.84rem] font-semibold text-[var(--forest-deep)]">
                          {item.name}
                        </strong>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
