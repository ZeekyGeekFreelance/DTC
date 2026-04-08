import { ChevronLeft, ChevronRight, Mail, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { BRAND, type Product } from "../data/site";

type ProductModalProps = {
  product: Product;
  relatedProducts: Product[];
  onClose: () => void;
  onOpenProduct: (product: Product) => void;
};

const SWIPE_THRESHOLD = 40;

function buildWhatsappUrl(product: Product) {
  const message = `Hello, I want details about ${product.name} from the ${product.categoryTitle} range. Catalogue ref: ${product.referencePageIds.join(", ")}.`;
  return `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function ProductModal({
  product,
  relatedProducts,
  onClose,
  onOpenProduct,
}: ProductModalProps) {
  const media = useMemo(
    () => (product.images.length ? product.images : ["/catalogue/page-000.jpg"]),
    [product.images],
  );
  const [activeImage, setActiveImage] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const swipeStartX = useRef<number | null>(null);
  const swipeDeltaX = useRef(0);

  useEffect(() => {
    setActiveImage(0);
    setFullscreen(false);
  }, [product.id]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarCompensation = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarCompensation > 0) {
      document.body.style.paddingRight = `${scrollbarCompensation}px`;
    }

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

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [fullscreen, media.length, onClose]);

  const move = (direction: number) => {
    setActiveImage((current) => (current + direction + media.length) % media.length);
  };

  const startSwipe = (clientX: number) => {
    swipeStartX.current = clientX;
    swipeDeltaX.current = 0;
  };

  const updateSwipe = (clientX: number) => {
    if (swipeStartX.current === null) {
      return;
    }

    swipeDeltaX.current = clientX - swipeStartX.current;
  };

  const commitSwipe = () => {
    if (swipeStartX.current === null) {
      return;
    }

    const delta = swipeDeltaX.current;
    swipeStartX.current = null;
    swipeDeltaX.current = 0;

    if (media.length <= 1 || Math.abs(delta) < SWIPE_THRESHOLD) {
      return;
    }

    move(delta < 0 ? 1 : -1);
  };

  return (
    <>
      {fullscreen ? (
        <div
          className="product-modal__fullscreen"
          onClick={() => setFullscreen(false)}
          onTouchStart={(event) => startSwipe(event.changedTouches[0].clientX)}
          onTouchMove={(event) => updateSwipe(event.changedTouches[0].clientX)}
          onTouchEnd={commitSwipe}
        >
          <button
            type="button"
            className="product-modal__fullscreen-close"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => setFullscreen(false)}
            aria-label="Exit full screen image"
          >
            <X size={18} />
          </button>

          {media.length > 1 ? (
            <button
              type="button"
              className="product-modal__fullscreen-nav is-prev"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation();
                move(-1);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>
          ) : null}

          <img
            src={media[activeImage]}
            alt={`${product.name} full view ${activeImage + 1}`}
            onClick={(event) => event.stopPropagation()}
          />

          {media.length > 1 ? (
            <button
              type="button"
              className="product-modal__fullscreen-nav is-next"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation();
                move(1);
              }}
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="modal-backdrop" onClick={onClose}>
        <div
          className="product-modal"
          onClick={(event) => event.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} details`}
        >
          <button
            type="button"
            className="product-modal__close"
            onClick={onClose}
            aria-label="Close product details"
          >
            <X size={18} />
          </button>

          <div className="product-modal__layout">
            <div className="product-modal__media-pane">
              <div className="product-modal__gallery-shell">
                <div
                  className="product-modal__gallery-window"
                  onTouchStart={(event) => startSwipe(event.changedTouches[0].clientX)}
                  onTouchMove={(event) => updateSwipe(event.changedTouches[0].clientX)}
                  onTouchEnd={commitSwipe}
                >
                  <div
                    className="product-modal__gallery-track"
                    style={{ transform: `translateX(-${activeImage * 100}%)` }}
                  >
                    {media.map((image, index) => (
                      <div key={`${product.id}-image-${index}`} className="product-modal__gallery-slide">
                        <button
                          type="button"
                          className="product-modal__image-button"
                          onClick={() => setFullscreen(true)}
                          aria-label={`Open image ${index + 1} in full screen`}
                        >
                          <img
                            src={image}
                            alt={`${product.name} ${index + 1}`}
                            className="product-modal__gallery-image"
                            loading={index === 0 ? "eager" : "lazy"}
                            draggable={false}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {media.length > 1 ? (
                  <>
                    <button
                      type="button"
                      className="product-modal__gallery-nav is-prev"
                      onPointerDown={(event) => event.stopPropagation()}
                      onClick={(event) => {
                        event.stopPropagation();
                        move(-1);
                      }}
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className="product-modal__gallery-nav is-next"
                      onPointerDown={(event) => event.stopPropagation()}
                      onClick={(event) => {
                        event.stopPropagation();
                        move(1);
                      }}
                      aria-label="Next image"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                ) : null}

                <div className="product-modal__gallery-footer">
                  <div className="product-modal__gallery-dots">
                    {media.map((_, index) => (
                      <button
                        key={`${product.id}-dot-${index}`}
                        type="button"
                        className={`product-modal__gallery-dot${index === activeImage ? " is-active" : ""}`}
                        aria-label={`Go to image ${index + 1}`}
                        onPointerDown={(event) => event.stopPropagation()}
                        onClick={() => setActiveImage(index)}
                      />
                    ))}
                  </div>
                  <span className="product-modal__gallery-count">
                    {String(activeImage + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")}
                  </span>
                </div>

                <button
                  type="button"
                  className="product-modal__expand"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={() => setFullscreen(true)}
                >
                  Open full screen image
                </button>
              </div>

              {media.length > 1 ? (
                <div className="product-modal__thumbs" role="tablist" aria-label="Product images">
                  {media.map((image, index) => (
                    <button
                      key={`${product.id}-thumb-${index}`}
                      type="button"
                      role="tab"
                      aria-selected={index === activeImage}
                      className={`product-modal__thumb${index === activeImage ? " is-active" : ""}`}
                      onClick={() => setActiveImage(index)}
                    >
                      <img src={image} alt={`${product.name} thumbnail ${index + 1}`} loading="lazy" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="product-modal__content">
              <div className="product-modal__intro">
                <p className="product-modal__eyebrow">
                  {product.brand} / {product.categoryTitle}
                </p>
                <h2 className="product-modal__title">{product.name}</h2>
                <p className="product-modal__description">{product.description}</p>
                <p className="product-modal__mobile-hint">Swipe up for full specifications</p>
              </div>

              <div className="product-modal__info-scroll">
                <div className="product-modal__spec-grid">
                  {product.specs.map((spec) => (
                    <article key={`${product.id}-${spec.label}`} className="product-modal__spec-card">
                      <span>{spec.label}</span>
                      <strong>{spec.value}</strong>
                    </article>
                  ))}
                </div>

                <div className="product-modal__detail-grid">
                  <section className="product-modal__detail-card">
                    <h3>Highlights</h3>
                    <ul>
                      {product.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </section>

                  <section className="product-modal__detail-card">
                    <h3>Catalogue reference</h3>
                    <div className="product-modal__chips">
                      {product.referencePageIds.map((pageId) => (
                        <span key={`${product.id}-page-${pageId}`} className="product-modal__chip">
                          Page {pageId}
                        </span>
                      ))}
                    </div>
                    <h3 className="product-modal__subheading">Tags</h3>
                    <div className="product-modal__chips">
                      {product.tags.map((tag) => (
                        <span key={`${product.id}-tag-${tag}`} className="product-modal__chip is-soft">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </section>
                </div>

                {relatedProducts.length ? (
                  <section className="product-modal__related">
                    <div className="product-modal__related-head">
                      <h3>Related products</h3>
                      <p>Open nearby matches from the same range or brand.</p>
                    </div>
                    <div className="product-modal__related-grid">
                      {relatedProducts.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="product-modal__related-card"
                          onClick={() => onOpenProduct(item)}
                        >
                          <img src={item.images[0]} alt={item.name} loading="lazy" />
                          <div>
                            <span>{item.brand}</span>
                            <strong>{item.name}</strong>
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>
                ) : null}
              </div>

              <div className="product-modal__actions">
                <a href={BRAND.phoneHref} className="button button-secondary">
                  <Phone size={15} />
                  Call now
                </a>
                <a
                  href={buildWhatsappUrl(product)}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-primary"
                >
                  <MessageCircle size={15} />
                  Ask on WhatsApp
                </a>
                <a href={BRAND.emailHref} className="button button-secondary">
                  <Mail size={15} />
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


