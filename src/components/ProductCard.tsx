import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import type { Product } from "../data/site";

type ProductCardProps = {
  product: Product;
  whatsappUrl: string;
  className?: string;
};

export function ProductCard({
  product,
  whatsappUrl,
  className = "",
}: ProductCardProps) {
  const coverImage = product.images[0] ?? "/catalogue/page-000.jpg";
  const detailHref = `/products/${product.slug}`;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[0_16px_36px_rgba(36,74,39,0.08)] ${className}`.trim()}
    >
      <Link
        href={detailHref}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--border)] bg-white p-4"
      >
        <img
          src={coverImage}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 z-[2] rounded-sm bg-[var(--forest-deep)] px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-[var(--gold)]">
            {product.badge}
          </span>
        ) : null}
        {product.images.length > 1 && (
          <span className="absolute bottom-2.5 right-2.5 rounded border border-[var(--border)] bg-[rgba(255,251,230,0.92)] px-2 py-0.5 text-[0.64rem] font-semibold text-[var(--forest-deep)]">
            {product.images.length} views
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[var(--text-faint)]">
          <span className="truncate text-[var(--accent-dark)]">{product.brand}</span>
          <span className="truncate">{product.categoryTitle}</span>
        </div>

        <Link href={detailHref} className="mt-2 block">
          <h3 className="m-0 line-clamp-1 font-sans text-[1.02rem] font-semibold tracking-normal normal-case text-[var(--forest-deep)] transition-colors group-hover:text-[var(--accent-dark)]">
            {product.name}
          </h3>
        </Link>

        <p className="m-0 mt-1.5 line-clamp-2 text-[0.82rem] leading-[1.6] text-[var(--text-soft)]">
          {product.summary}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-[var(--border)] pt-3.5 mt-4">
          <Link
            href={detailHref}
            className="inline-flex items-center gap-1.5 text-[0.75rem] font-bold uppercase tracking-[0.1em] text-[var(--forest)] transition-colors hover:text-[var(--accent-dark)]"
          >
            Inspect specs <ArrowUpRight size={14} />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[0.74rem] font-semibold text-[var(--text-soft)] transition-colors hover:text-[var(--forest)]"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
          >
            <MessageCircle size={14} className="text-[var(--accent-dark)]" />
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
