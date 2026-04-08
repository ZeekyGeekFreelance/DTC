import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Product } from "../data/site";
import { MediaCarousel } from "./MediaCarousel";

type ProductCardProps = {
  product: Product;
  onOpen: (product: Product) => void;
  whatsappUrl: string;
  carouselAutoPlay?: boolean;
};

export function ProductCard({
  product,
  onOpen,
  whatsappUrl,
  carouselAutoPlay = true,
}: ProductCardProps) {
  return (
    <article className="product-card" data-reveal>
      <div className="product-card__media">
        <MediaCarousel
          images={product.images}
          alt={product.name}
          aspect="landscape"
          autoPlay={carouselAutoPlay}
          showArrows
          showDots
          showCount={false}
        />

        <div className="product-card__badge-row">
          <span className="product-card__pill">{product.brand}</span>
          {product.badge ? <span className="product-card__pill is-accent">{product.badge}</span> : null}
        </div>
      </div>

      <div className="product-card__body">
        <p className="product-card__eyebrow">{product.categoryTitle}</p>
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__summary">{product.summary}</p>

        <div className="product-card__meta-row">
          <span className="product-card__type">{product.type}</span>
          <span className="product-card__ref">
            Ref {product.referencePageIds.join(" / ")}
          </span>
        </div>

        <div className="product-card__tags">
          {product.tags.slice(0, 3).map((tag) => (
            <span key={`${product.id}-${tag}`} className="product-card__tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="product-card__actions">
          <button
            type="button"
            className="button button-primary"
            onClick={() => onOpen(product)}
          >
            View details
            <ArrowUpRight size={16} />
          </button>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button button-secondary">
            <MessageCircle size={15} />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
