import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Product } from "../data/site";
import { ui } from "../lib/ui";
import { MediaCarousel } from "./MediaCarousel";

type ProductCardProps = {
  product: Product;
  onOpen: (product: Product) => void;
  whatsappUrl: string;
  className?: string;
};

export function ProductCard({
  product,
  onOpen,
  whatsappUrl,
  className = "",
}: ProductCardProps) {
  return (
    <article
      className={`group flex flex-col transform-gpu overflow-hidden rounded-[1.6rem] border border-[color:var(--border)] bg-white/80 [backface-visibility:hidden] [will-change:transform] shadow-[0_24px_70px_rgba(39,24,12,0.08)] transition-[transform,box-shadow,border-color,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.014] hover:border-[rgba(191,98,44,0.2)] hover:shadow-[0_28px_64px_rgba(39,24,12,0.14)] max-[780px]:rounded-[1.5rem] max-[560px]:rounded-[1.25rem] ${className}`.trim()}
      data-reveal
    >
      <div className="relative">
        <MediaCarousel
          images={product.images}
          alt={product.name}
          aspect="landscape"
          autoPlay
          showArrows
          showDots
          showCount={false}
          className="aspect-[16/9] w-full"
        />

        <div className="absolute inset-x-4 top-4 z-[2] flex justify-between gap-3">
          <span className="rounded-full bg-[rgba(18,12,8,0.58)] px-3 py-[0.45rem] text-[0.72rem] font-extrabold uppercase tracking-[0.08em] text-white">
            {product.brand}
          </span>
          {product.badge ? (
            <span className="rounded-full bg-[color:var(--accent)] px-3 py-[0.45rem] text-[0.72rem] font-extrabold uppercase tracking-[0.08em] text-white">
              {product.badge}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-[0.95rem] px-[1.35rem] py-[1.22rem] max-[780px]:gap-[1.08rem] max-[780px]:p-[1.25rem] max-[560px]:p-[1.15rem] max-[380px]:p-[1rem]">
        <p className="block text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[color:var(--text-faint)] max-[380px]:text-[0.7rem]">
          {product.categoryTitle}
        </p>
        <h3 className="m-0 line-clamp-2 font-display text-[clamp(1.5rem,2vw,1.85rem)] leading-[1.02] tracking-[-0.02em] max-[780px]:text-[clamp(1.45rem,7vw,2rem)] max-[780px]:leading-[1.04] max-[560px]:text-[clamp(1.3rem,7vw,1.75rem)] max-[380px]:text-[clamp(1.18rem,8vw,1.5rem)]">
          {product.name}
        </h3>
        <p className="m-0 line-clamp-2 leading-[1.8] text-[color:var(--text-soft)] max-[780px]:text-[0.92rem] max-[780px]:leading-[1.55] max-[560px]:text-[0.9rem] max-[380px]:text-[0.86rem] max-[380px]:leading-[1.45]">
          {product.summary}
        </p>

        <div className="flex min-w-0 items-center justify-between gap-3 text-[0.78rem] font-bold uppercase tracking-[0.08em] text-[color:var(--text-faint)]">
          <span className="truncate whitespace-nowrap max-[380px]:text-[0.7rem]">{product.type}</span>
          <span className="truncate whitespace-nowrap max-[380px]:text-[0.7rem]">
            Ref {product.referencePageIds.join(" / ")}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-[0.58rem]">
          {product.tags.slice(0, 3).map((tag) => (
            <span
              key={`${product.id}-${tag}`}
              className="inline-flex min-h-[2.05rem] max-w-full items-center justify-center overflow-hidden text-ellipsis whitespace-nowrap rounded-full bg-[rgba(191,98,44,0.08)] px-[0.68rem] py-[0.28rem] text-[0.74rem] font-bold leading-[1.05] text-[color:var(--accent-dark)] max-[780px]:min-h-[1.85rem] max-[780px]:px-[0.56rem] max-[780px]:py-[0.24rem] max-[780px]:text-[0.68rem] max-[380px]:min-h-[1.7rem] max-[380px]:px-[0.48rem] max-[380px]:py-[0.2rem] max-[380px]:text-[0.64rem]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto grid grid-cols-2 gap-[0.78rem] pt-[1.35rem] max-[780px]:flex max-[780px]:flex-col-reverse max-[780px]:gap-[0.88rem] max-[780px]:pt-[1.5rem] max-[380px]:gap-[0.72rem]">
          <button
            type="button"
            className={`${ui.buttonBase} ${ui.buttonPrimary} min-w-0`}
            onClick={() => onOpen(product)}
          >
            View details
            <ArrowUpRight size={16} />
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className={`${ui.buttonBase} ${ui.buttonSecondary} min-w-0`}
          >
            <MessageCircle size={15} />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
