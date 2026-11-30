import { ChevronDown, ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "wouter";
import { useSiteContent } from "../cms/SiteContentProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ProductCard } from "../components/ProductCard";
import {
  FAMILY_FILTERS,
  type Product,
} from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import { ui } from "../lib/ui";

const PAGE_SIZE = 12;

function buildWhatsappUrl(product: Product, phoneRaw: string) {
  const message = `Hello, I want to enquire about ${product.name} from the ${product.categoryTitle} range.`;
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}

type FilterAccordionProps = {
  title: string;
  options: { id: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  defaultOpen?: boolean;
};

function FilterAccordion({ title, options, value, onChange, defaultOpen = true }: FilterAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[var(--border)] py-3.5 first:pt-0 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between bg-transparent p-0 border-0 text-left text-[0.74rem] font-bold uppercase tracking-[0.14em] text-[var(--forest-deep)]"
      >
        <span>{title}</span>
        <ChevronDown
          size={14}
          className={`text-[var(--text-faint)] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="mt-2.5 flex flex-col gap-1">
          {options.map((opt) => {
            const active = opt.id === value;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChange(opt.id)}
                className={`flex items-center justify-between rounded-md border-0 px-2.5 py-1.5 text-left text-[0.82rem] transition-colors ${
                  active
                    ? "bg-[rgba(220,174,79,0.2)] font-semibold text-[var(--forest-deep)]"
                    : "bg-transparent font-normal text-[var(--text-soft)] hover:bg-[rgba(47,90,50,0.05)] hover:text-[var(--forest)]"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {active && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--forest)]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ProductsPage() {
  const { content } = useSiteContent();
  const { brand: siteBrand, categories, products } = content;
  const [, setLocation] = useLocation();
  const resultsTopRef = useRef<HTMLDivElement | null>(null);
  const [search, setSearch] = useState("");
  const [family, setFamily] = useState<(typeof FAMILY_FILTERS)[number]["id"]>("all");
  const [range, setRange] = useState("all");
  const [brand, setBrand] = useState("all");
  const [page, setPage] = useState(0);
  const filterDialogRef = useRef<HTMLDialogElement>(null);

  const openFilterDrawer = () => {
    filterDialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
  };

  const closeFilterDrawer = () => {
    filterDialogRef.current?.close();
    document.body.style.overflow = "";
  };

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  usePageTitle(`Products | ${siteBrand.name}`);

  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace("#", ""));
    if (!hash) return;
    const categoryMatch = categories.find((c) => c.id === hash);
    if (categoryMatch) {
      setRange(categoryMatch.id);
      return;
    }
    const productMatch = products.find((p) => p.id === hash || p.slug === hash);
    if (productMatch) {
      setLocation(`/products/${productMatch.slug}`);
    }
  }, [categories, products, setLocation]);

  useEffect(() => {
    if (family === "all") return;
    const validRanges = new Set(products.filter((p) => p.family === family).map((p) => p.categoryId));
    if (range !== "all" && !validRanges.has(range)) setRange("all");
  }, [family, products]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const base = products.filter(
      (p) => (family === "all" || p.family === family) && (range === "all" || p.categoryId === range),
    );
    const validBrands = new Set(base.map((p) => p.brand));
    if (brand !== "all" && !validBrands.has(brand)) setBrand("all");
  }, [family, range, products]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setPage(0);
  }, [search, family, range, brand]);

  const rangeOptions = useMemo(() => {
    const validIds = new Set(
      family === "all"
        ? products.map((p) => p.categoryId)
        : products.filter((p) => p.family === family).map((p) => p.categoryId),
    );
    return [
      { id: "all", label: "All ranges" },
      ...categories.filter((c) => validIds.has(c.id)).map((c) => ({ id: c.id, label: c.title })),
    ];
  }, [family, categories, products]);

  const brandOptions = useMemo(() => {
    const base = products.filter(
      (p) => (family === "all" || p.family === family) && (range === "all" || p.categoryId === range),
    );
    const seen = new Set<string>();
    const brands: { id: string; label: string }[] = [{ id: "all", label: "All brands" }];
    for (const p of base) {
      if (!seen.has(p.brand)) {
        seen.add(p.brand);
        brands.push({ id: p.brand, label: p.brand });
      }
    }
    return brands;
  }, [family, range, products]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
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
  }, [brand, family, range, search, products]);

  const [pageSize, setPageSize] = useState(() => (window.innerWidth <= 780 ? 8 : PAGE_SIZE));

  useEffect(() => {
    const update = () => setPageSize(window.innerWidth <= 780 ? 8 : PAGE_SIZE);
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const hasResults = filteredProducts.length > 0;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);

  useEffect(() => {
    if (page !== safePage) setPage(safePage);
  }, [page, safePage]);

  const paginatedProducts = filteredProducts.slice(safePage * pageSize, safePage * pageSize + pageSize);

  const activeFilterChips = [
    family !== "all"
      ? {
          key: "family",
          label: FAMILY_FILTERS.find((o) => o.id === family)?.label ?? family,
          clear: () => setFamily("all"),
        }
      : null,
    range !== "all"
      ? {
          key: "range",
          label: rangeOptions.find((o) => o.id === range)?.label ?? range,
          clear: () => setRange("all"),
        }
      : null,
    brand !== "all"
      ? {
          key: "brand",
          label: brandOptions.find((o) => o.id === brand)?.label ?? brand,
          clear: () => setBrand("all"),
        }
      : null,
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  const resetFilters = () => {
    setSearch("");
    setFamily("all");
    setRange("all");
    setBrand("all");
    if (filterDialogRef.current?.open) closeFilterDrawer();
  };

  const goToPage = (nextPage: number) => {
    const resolvedPage = Math.max(0, Math.min(totalPages - 1, nextPage));
    setPage(resolvedPage);
    window.setTimeout(() => {
      resultsTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  const hasActiveFilters = family !== "all" || range !== "all" || brand !== "all" || search !== "";

  return (
    <div className="pt-[5.5rem] pb-16">
      {/* ─── COMPACT EDITORIAL HEADER + SEARCH BAR ─── */}
      <section className="border-b border-[var(--border)] pb-6 pt-4">
        <div className={ui.containerWide}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Breadcrumbs current="Products" />
              <div className="mt-2 flex items-baseline gap-3">
                <h1 className="m-0 text-[clamp(1.6rem,2.8vw,2.2rem)] tracking-tight text-[var(--forest-deep)]">
                  Product Catalogue
                </h1>
                <span className="text-[0.82rem] font-medium text-[var(--text-faint)]">
                  {filteredProducts.length} items
                </span>
              </div>
            </div>

            {/* Clean full-pill / hairline search */}
            <div className="relative w-full min-[720px]:w-[22rem]">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-faint)]"
              />
              <input
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] py-2.5 pl-10 pr-9 text-[0.86rem] text-[var(--forest-deep)] placeholder:text-[var(--text-faint)] focus:border-[var(--forest)] focus:outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, range, brand, or SKU..."
                aria-label="Search products"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full border-0 bg-transparent p-1 text-[var(--text-faint)] hover:text-[var(--forest)]"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── NMPL-INSPIRED SIDEBAR + CLEAN GRID ─── */}
      <section className="pt-8" ref={resultsTopRef}>
        <div className={ui.containerWide}>
          {/* Mobile filter trigger + Clear all */}
          <div className="mb-5 flex items-center justify-between gap-3 lg:hidden">
            <button
              type="button"
              onClick={openFilterDrawer}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-[0.82rem] font-semibold text-[var(--forest-deep)] shadow-sm transition-colors hover:border-[var(--forest)]"
            >
              <SlidersHorizontal size={14} />
              <span>Filters</span>
              {activeFilterChips.length > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--forest-deep)] px-1.5 text-[0.68rem] font-bold text-[var(--cream)]">
                  {activeFilterChips.length}
                </span>
              )}
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-[0.8rem] font-semibold text-[var(--forest-deep)] shadow-sm transition-colors hover:border-[var(--forest)]"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Mobile (< lg): Slide-out Left Filter Drawer */}
          <dialog
            ref={filterDialogRef}
            onClose={() => {
              document.body.style.overflow = "";
            }}
            aria-label="Product filters"
            className="drawer-dialog m-0 h-full max-h-none w-[min(320px,85vw)] border-r border-[var(--border)] bg-[var(--surface)] p-0 backdrop:bg-[rgba(18,30,19,0.4)] lg:hidden"
            onClick={(event) => {
              if (event.target === filterDialogRef.current) closeFilterDrawer();
            }}
          >
            <div className="flex h-full w-full flex-col overflow-hidden">
              {/* Sticky Header */}
              <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--border)] px-4 sm:px-5">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal size={16} className="text-[var(--forest-deep)]" />
                  <h2 className="m-0 font-sans text-[0.95rem] font-semibold text-[var(--forest-deep)]">Filters</h2>
                  {activeFilterChips.length > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--forest-deep)] px-1.5 text-[0.68rem] font-bold text-[var(--cream)]">
                      {activeFilterChips.length}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={closeFilterDrawer}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-0 bg-transparent text-[var(--forest-deep)] hover:bg-[rgba(47,90,50,0.08)]"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden px-4 py-3.5 sm:px-5">
                {activeFilterChips.length > 0 && (
                  <div className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-3">
                    <span className="w-full text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-faint)]">
                      Applied
                    </span>
                    {activeFilterChips.map((chip) => (
                      <button
                        key={chip.key}
                        type="button"
                        onClick={chip.clear}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[rgba(220,174,79,0.16)] px-3 py-1 text-[0.74rem] font-semibold text-[var(--forest-deep)]"
                      >
                        {chip.label} <X size={12} />
                      </button>
                    ))}
                  </div>
                )}

                <FilterAccordion
                  title="Family"
                  options={[...FAMILY_FILTERS]}
                  value={family}
                  onChange={(v) => setFamily(v as typeof family)}
                />
                <FilterAccordion
                  title="Range"
                  options={rangeOptions}
                  value={range}
                  onChange={setRange}
                />
                <FilterAccordion
                  title="Brand"
                  options={brandOptions}
                  value={brand}
                  onChange={setBrand}
                  defaultOpen={false}
                />
              </div>

              {/* Sticky Footer */}
              <div className="flex shrink-0 items-center gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 sm:px-5">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-[0.84rem] font-semibold text-[var(--forest-deep)] transition-colors hover:border-[var(--forest)]"
                  >
                    Clear all
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeFilterDrawer}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-xl border-0 bg-[var(--forest-deep)] px-4 text-[0.84rem] font-semibold text-[var(--cream)] transition-opacity hover:opacity-90"
                >
                  Apply
                </button>
              </div>
            </div>
          </dialog>

          <div className="grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
            {/* Desktop (>= lg): Left Sidebar Filters */}
            <aside className="hidden lg:sticky lg:top-24 lg:block rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[var(--text-faint)]">
                  Filters
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="border-0 bg-transparent p-0 text-[0.74rem] font-semibold text-[var(--accent-dark)] hover:text-[var(--forest)]"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <FilterAccordion
                title="Family"
                options={[...FAMILY_FILTERS]}
                value={family}
                onChange={(v) => setFamily(v as typeof family)}
              />
              <FilterAccordion
                title="Range"
                options={rangeOptions}
                value={range}
                onChange={setRange}
              />
              <FilterAccordion
                title="Brand"
                options={brandOptions}
                value={brand}
                onChange={setBrand}
                defaultOpen={false}
              />
            </aside>

            {/* Main Product Grid */}
            <div className="min-w-0">
              {/* Active chips + page count */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {activeFilterChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={chip.clear}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-[0.74rem] font-semibold text-[var(--forest)] hover:border-[var(--forest)]"
                    >
                      {chip.label} <X size={12} />
                    </button>
                  ))}
                  {activeFilterChips.length === 0 && (
                    <span className="text-[0.82rem] text-[var(--text-faint)]">
                      Showing all stocked hardware
                    </span>
                  )}
                </div>
                <span className="text-[0.78rem] font-medium text-[var(--text-faint)]">
                  Page {String(safePage + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
                </span>
              </div>

              {hasResults ? (
                <>
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {paginatedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        whatsappUrl={buildWhatsappUrl(product, siteBrand.phoneRaw)}
                      />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--forest)] disabled:opacity-40"
                        onClick={() => goToPage(safePage - 1)}
                        aria-label="Previous page"
                        disabled={safePage === 0}
                      >
                        <ChevronLeft size={16} />
                      </button>

                      {Array.from({ length: totalPages }).map((_, index) => {
                        const active = index === safePage;
                        return (
                          <button
                            key={`page-${index}`}
                            type="button"
                            onClick={() => goToPage(index)}
                            className={`inline-flex h-10 min-w-[2.5rem] items-center justify-center rounded-lg border px-3 text-[0.82rem] font-semibold transition-colors ${
                              active
                                ? "border-[var(--forest)] bg-[var(--forest)] text-[var(--cream)]"
                                : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-soft)] hover:border-[var(--forest)]"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--forest)] disabled:opacity-40"
                        onClick={() => goToPage(safePage + 1)}
                        aria-label="Next page"
                        disabled={safePage === totalPages - 1}
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center">
                  <h2 className="m-0 text-[1.4rem] text-[var(--forest-deep)]">No matching hardware</h2>
                  <p className="mx-auto mt-2 max-w-md text-[0.88rem] text-[var(--text-soft)]">
                    Clear one or more filters or try a different keyword.
                  </p>
                  <button type="button" className="btn-gold mt-5" onClick={resetFilters}>
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
