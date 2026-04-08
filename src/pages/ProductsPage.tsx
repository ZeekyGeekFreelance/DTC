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

    const productMatch = PRODUCTS.find(
      (product) => product.id === hash || product.slug === hash,
    );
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
  const rangeDescription = currentRange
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
        (product.categoryId === selectedProduct.categoryId ||
          product.brand === selectedProduct.brand),
    ).slice(0, 4);
  }, [selectedProduct]);

  const activeFilterLabels = [
    family !== "all" ? FAMILY_FILTERS.find((option) => option.id === family)?.label : null,
    range !== "all" ? RANGE_FILTERS.find((option) => option.id === range)?.label : null,
    brand !== "all" ? BRAND_FILTERS.find((option) => option.id === brand)?.label : null,
  ].filter(Boolean) as string[];

  const renderFilterSelects = (mode: "desktop" | "mobile") => (
    <>
      <CustomSelect
        label="Family"
        options={FAMILY_FILTERS}
        value={family}
        onChange={(value) => setFamily(value as (typeof FAMILY_FILTERS)[number]["id"])}
        className={`product-filter-select product-filter-select--${mode}`}
      />
      <CustomSelect
        label="Range"
        options={RANGE_FILTERS}
        value={range}
        onChange={setRange}
        className={`product-filter-select product-filter-select--${mode}`}
      />
      <CustomSelect
        label="Brand"
        options={BRAND_FILTERS}
        value={brand}
        onChange={setBrand}
        className={`product-filter-select product-filter-select--${mode}`}
      />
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
    <div className="page-top product-page">
      {selectedProduct ? (
        <ProductModal
          product={selectedProduct}
          relatedProducts={relatedProducts}
          onClose={closeProduct}
          onOpenProduct={openProduct}
        />
      ) : null}

      <section className="section-gap !pb-8">
        <div className="container-wide">
          <Breadcrumbs current="Products" />
          <div className="product-page__hero">
            <div>
              <SectionHeading
                eyebrow={PRODUCT_PAGE_SUMMARY.eyebrow}
                title={PRODUCT_PAGE_SUMMARY.title}
                description={rangeDescription}
              />
            </div>
            <div className="product-page__hero-card" data-reveal="right">
              <span className="chip">{filteredProducts.length} products</span>
              <h2>Browse stock by family, range, and brand.</h2>
              <p>
                Review the live range, narrow by application, and open any item for
                photos, features, and enquiry details.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap !pt-0">
        <div className="container-wide product-results-shell">
          <div className="product-filter-sticky">
            <div className="product-filter-bar surface-card">
              <div className="product-filter-row">
                <div className="product-filter-control product-search product-search--wide">
                  <span className="custom-select__label product-search__label">Search</span>
                  <div className="product-search__field">
                    <Search size={16} className="product-search__icon" />
                    <input
                      className="field product-search__input"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search products, brands, or tags"
                      aria-label="Search products, brands, or tags"
                    />
                    {search ? (
                      <button
                        type="button"
                        className="product-search__clear"
                        onClick={() => setSearch("")}
                        aria-label="Clear search"
                      >
                        <X size={14} />
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="product-filter-selects product-filter-selects--desktop">
                  {renderFilterSelects("desktop")}
                </div>

                <button
                  type="button"
                  className="button button-secondary product-filter-reset product-filter-reset--desktop"
                  onClick={resetFilters}
                >
                  Reset
                </button>

                <div className="product-filter-mobile-actions">
                  <button
                    type="button"
                    className="button button-secondary product-filter-toggle"
                    onClick={() => setFiltersOpen((current) => !current)}
                    aria-expanded={filtersOpen}
                  >
                    <SlidersHorizontal size={15} />
                    {filtersOpen ? "Hide filters" : "Show filters"}
                  </button>

                  <button
                    type="button"
                    className="button button-secondary product-filter-reset"
                    onClick={resetFilters}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className={`product-filter-mobile-panel${filtersOpen ? " is-open" : ""}`}>
                <div className="product-filter-grid">
                  {renderFilterSelects("mobile")}
                </div>
              </div>

              {activeFilterLabels.length ? (
                <div className="product-filter-footer">
                  <div className="product-filter-tags">
                    {activeFilterLabels.map((label) => (
                      <span key={label} className="chip">
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div ref={resultsTopRef} className="product-results-head product-results-head--anchor">
            <p>
              Showing <strong>{filteredProducts.length}</strong> matching products
            </p>
            <p>
              Page {String(safePage + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
            </p>
          </div>

          {hasResults ? (
            <>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={openProduct}
                    whatsappUrl={buildWhatsappUrl(product)}
                    carouselAutoPlay
                  />
                ))}
              </div>

              {totalPages > 1 ? (
                <div className="pagination-row pagination-row--with-nav" data-reveal>
                  <button
                    type="button"
                    className="pagination-row__button pagination-row__button--arrow"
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
                      className={`pagination-row__button${index === safePage ? " is-active" : ""}`}
                      onClick={() => goToPage(index)}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="pagination-row__button pagination-row__button--arrow"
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
            <div className="empty-state surface-card" data-reveal>
              <p className="eyebrow mx-auto justify-center">No matches</p>
              <h2>Try a broader selection.</h2>
              <p>
                No products match this combination yet. Clear one or more filters to
                return to the wider stocked range.
              </p>
              <button
                type="button"
                className="button button-primary"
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


