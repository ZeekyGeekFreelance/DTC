import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CustomSelect } from "../components/CustomSelect";
import { ProductCard } from "../components/ProductCard";
import { ProductModal } from "../components/ProductModal";
import { SectionHeading } from "../components/SectionHeading";
import {
  BRAND,
  BRAND_FILTERS,
  CATEGORIES,
  FAMILY_FILTERS,
  FAMILY_OVERVIEW,
  PRODUCT_PAGE_SUMMARY,
  PRODUCTS,
  RANGE_FILTERS,
  type Product,
} from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import { useReveal } from "../hooks/useReveal";
import { ui } from "../lib/ui";

const PAGE_SIZE = 9;

function buildWhatsappUrl(product: Product) {
  const message = `Hello, I want to enquire about ${product.name} from the ${product.categoryTitle} range.`;
  return `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function ProductsPage() {
  const resultsTopRef = useRef<HTMLDivElement | null>(null);
  const [search, setSearch] = useState("");
  const [family, setFamily] = useState<(typeof FAMILY_FILTERS)[number]["id"]>("all");
  const [range, setRange] = useState("all");
  const [brand, setBrand] = useState("all");
  const [page, setPage] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  usePageTitle("Products | Dharamdas Trading Company");
  useReveal();

  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace("#", ""));

    if (!hash) {
      return;
    }

    const categoryMatch = CATEGORIES.find((category) => category.id === hash);
    if (categoryMatch) {
      setRange(categoryMatch.id);
      return;
    }

    const productMatch = PRODUCTS.find((product) => product.id === hash || product.slug === hash);
    if (productMatch) {
      setSelectedProduct(productMatch);
      setRange(productMatch.categoryId);
      setBrand(productMatch.brand);
      setFamily(productMatch.family);
    }
  }, []);

  useEffect(() => {
    setPage(0);
  }, [search, family, range, brand]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      const matchesFamily = family === "all" || product.family === family;
      const matchesRange = range === "all" || product.categoryId === range;
      const matchesBrand = brand === "all" || product.brand === brand;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.categoryTitle.toLowerCase().includes(query) ||
        product.type.toLowerCase().includes(query) ||
        product.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesFamily && matchesRange && matchesBrand && matchesQuery;
    });
  }, [brand, family, range, search]);

  const hasResults = filteredProducts.length > 0;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);

  useEffect(() => {
    if (page !== safePage) {
      setPage(safePage);
    }
  }, [page, safePage]);

  const currentRange = CATEGORIES.find((category) => category.id === range);
  const rangeDescription =
    currentRange
      ? currentRange.summary
      : family !== "all"
        ? FAMILY_OVERVIEW[family]
        : PRODUCT_PAGE_SUMMARY.description;

  const paginatedProducts = filteredProducts.slice(
    safePage * PAGE_SIZE,
    safePage * PAGE_SIZE + PAGE_SIZE,
  );

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) {
      return [];
    }

    return PRODUCTS.filter(
      (product) =>
        product.id !== selectedProduct.id &&
        (product.categoryId === selectedProduct.categoryId || product.brand === selectedProduct.brand),
    ).slice(0, 4);
  }, [selectedProduct]);

  const activeFilterLabels = [
    family !== "all" ? FAMILY_FILTERS.find((option) => option.id === family)?.label : null,
    range !== "all" ? RANGE_FILTERS.find((option) => option.id === range)?.label : null,
    brand !== "all" ? BRAND_FILTERS.find((option) => option.id === brand)?.label : null,
  ].filter(Boolean) as string[];

  const renderFilterSelects = () => (
    <>
      <CustomSelect
        label="Family"
        options={FAMILY_FILTERS}
        value={family}
        onChange={(value) => setFamily(value as (typeof FAMILY_FILTERS)[number]["id"])}
      />
      <CustomSelect label="Range" options={RANGE_FILTERS} value={range} onChange={setRange} />
      <CustomSelect label="Brand" options={BRAND_FILTERS} value={brand} onChange={setBrand} />
    </>
  );

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    window.history.replaceState(null, "", `#${product.id}`);
  };

  const closeProduct = () => {
    setSelectedProduct(null);
    window.history.replaceState(null, "", window.location.pathname);
  };

  const resetFilters = () => {
    setSearch("");
    setFamily("all");
    setRange("all");
    setBrand("all");
    setFiltersOpen(false);
  };

  const goToPage = (nextPage: number) => {
    const resolvedPage = Math.max(0, Math.min(totalPages - 1, nextPage));
    setPage(resolvedPage);
    window.setTimeout(() => {
      resultsTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  return (
    <div className={`${ui.pageTop} [--product-list-card-height:38.5rem]`}>
      {selectedProduct ? (
        <ProductModal
          product={selectedProduct}
          relatedProducts={relatedProducts}
          onClose={closeProduct}
          onOpenProduct={openProduct}
        />
      ) : null}

      <section className={ui.sectionGapIntro}>
        <div className={ui.containerWide}>
          <Breadcrumbs current="Products" />
          <div className="grid gap-6 min-[1101px]:grid-cols-[minmax(0,1.08fr)_minmax(22rem,0.92fr)]">
            <div>
              <SectionHeading
                eyebrow={PRODUCT_PAGE_SUMMARY.eyebrow}
                title={PRODUCT_PAGE_SUMMARY.title}
                description={rangeDescription}
              />
            </div>
            <div
              className="h-full rounded-[1.6rem] border border-[color:var(--border)] bg-white/80 p-[1.4rem] shadow-[0_24px_70px_rgba(39,24,12,0.08)] max-[780px]:rounded-[1.5rem] max-[780px]:p-4 max-[560px]:rounded-[1.25rem] max-[560px]:p-[0.88rem]"
              data-reveal="right"
            >
              <span className={ui.chip}>{filteredProducts.length} products</span>
              <h2 className="m-0 mt-[0.95rem] font-display text-[clamp(2rem,2.8vw,2.55rem)] leading-[1.02] max-[780px]:text-[clamp(1.75rem,7vw,2.35rem)] max-[780px]:leading-[1.05]">
                Browse stock by family, range, and brand.
              </h2>
              <p className="m-0 mt-[0.8rem] leading-[1.8] text-[color:var(--text-soft)]">
                Review the live Dharamdas Trading Company range, narrow by application, and open
                any item for photos, features, and enquiry details.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={ui.sectionGapNoTop}>
        <div className={ui.containerWide}>
          <div className="relative z-[70] mb-[1.4rem] w-full max-[780px]:mb-[0.85rem] min-[781px]:sticky min-[781px]:top-[6.45rem]">
            <div className={`${ui.surfaceCard} overflow-visible rounded-[1.15rem] bg-[rgba(255,249,243,0.92)] p-[0.7rem] px-[0.82rem] shadow-[0_12px_28px_rgba(39,24,12,0.06)] backdrop-blur-[14px] max-[780px]:rounded-2xl max-[780px]:p-[0.72rem]`}>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-[0.6rem] max-[1180px]:grid-cols-1 max-[780px]:gap-[0.55rem]">
                <div className="min-w-0">
                  <span className="sr-only">Search</span>
                  <div className="relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[color:var(--text-faint)]" />
                    <input
                      className={`${ui.field} min-h-[2.8rem] rounded-full pl-[2.6rem] pr-[2.5rem]`}
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search products, brands, or tags"
                      aria-label="Search products, brands, or tags"
                    />
                    {search ? (
                      <button
                        type="button"
                        className="absolute right-[0.7rem] top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(191,98,44,0.08)]"
                        onClick={() => setSearch("")}
                        aria-label="Clear search"
                      >
                        <X size={14} />
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="hidden grid-cols-[repeat(3,minmax(0,1fr))] gap-[0.55rem] min-[1181px]:grid">
                  {renderFilterSelects()}
                </div>

                <div className="hidden min-[1181px]:block">
                  <button
                    type="button"
                    className={`${ui.buttonBase} ${ui.buttonSecondary}`}
                    onClick={resetFilters}
                  >
                    Reset
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-[0.5rem] justify-end min-[1181px]:hidden max-[560px]:grid-cols-1">
                  <button
                    type="button"
                    className={`${ui.buttonBase} ${ui.buttonSecondary}`}
                    onClick={() => setFiltersOpen((current) => !current)}
                    aria-expanded={filtersOpen}
                  >
                    <SlidersHorizontal size={15} />
                    {filtersOpen ? "Hide filters" : "Show filters"}
                  </button>
                  <button
                    type="button"
                    className={`${ui.buttonBase} ${ui.buttonSecondary}`}
                    onClick={resetFilters}
                  >
                    Reset
                  </button>
                </div>
              </div>

              {filtersOpen ? (
                <div className="mt-[0.62rem] grid gap-[0.6rem] min-[561px]:grid-cols-2 min-[781px]:min-[1181px]:hidden">
                  {renderFilterSelects()}
                </div>
              ) : null}

              {activeFilterLabels.length ? (
                <div className="mt-[0.58rem] flex items-center gap-[0.55rem] max-[780px]:block">
                  <div className="flex min-w-0 flex-1 flex-wrap gap-[0.4rem]">
                    {activeFilterLabels.map((label) => (
                      <span key={label} className={`${ui.chip} px-[0.58rem] py-[0.32rem] text-[0.68rem]`}>
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div
            ref={resultsTopRef}
            className="mb-[1.35rem] flex items-center justify-between gap-4 font-bold text-[color:var(--text-faint)] max-[780px]:flex-col max-[780px]:items-start"
          >
            <p>
              Showing <strong>{filteredProducts.length}</strong> matching products
            </p>
            <p>
              Page {String(safePage + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
            </p>
          </div>

          {hasResults ? (
            <>
              <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={openProduct}
                    whatsappUrl={buildWhatsappUrl(product)}
                    className="h-[var(--product-list-card-height)]"
                  />
                ))}
              </div>

              {totalPages > 1 ? (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-[0.7rem]" data-reveal>
                  <button
                    type="button"
                    className={ui.iconButton}
                    onClick={() => goToPage(safePage - 1)}
                    aria-label="Previous page"
                    disabled={safePage === 0}
                  >
                    <ChevronLeft size={16} />
                  </button>

                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={`page-${index}`}
                      type="button"
                      className={`inline-flex h-[3rem] min-w-[3rem] items-center justify-center rounded-full border px-[0.9rem] text-[0.9rem] font-extrabold tracking-[0.06em] transition-[transform,background-color,color,border-color,box-shadow] duration-200 ${
                        index === safePage
                          ? "border-[color:var(--accent)] bg-[color:var(--accent)] text-white shadow-[0_18px_34px_rgba(191,98,44,0.18)]"
                          : "border-[color:var(--border)] bg-white/85 text-[color:var(--text-soft)] hover:-translate-y-[3px] hover:border-[rgba(191,98,44,0.28)] hover:bg-white hover:text-[color:var(--accent-dark)] hover:shadow-[0_18px_34px_rgba(39,24,12,0.08)]"
                      }`.trim()}
                      onClick={() => goToPage(index)}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </button>
                  ))}

                  <button
                    type="button"
                    className={ui.iconButton}
                    onClick={() => goToPage(safePage + 1)}
                    aria-label="Next page"
                    disabled={safePage === totalPages - 1}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              ) : null}
            </>
          ) : (
            <div className={`${ui.surfaceCard} text-center`} data-reveal>
              <p className="mx-auto inline-flex items-center justify-center gap-3 text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-[color:var(--accent)] before:h-px before:w-[1.85rem] before:bg-current before:content-['']">
                No matches
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)]">
                Try a broader selection.
              </h2>
              <p className="mx-auto mt-3 max-w-[38rem] leading-[1.8] text-[color:var(--text-soft)]">
                No products match this combination yet. Clear one or more filters to return to the
                wider stocked range.
              </p>
              <button
                type="button"
                className={`${ui.buttonBase} ${ui.buttonPrimary} mt-6`}
                onClick={resetFilters}
              >
                Reset and view all
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

