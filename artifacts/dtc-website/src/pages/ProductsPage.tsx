import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Search, X, ArrowRight } from "lucide-react";
import { CATEGORIES, Category } from "@/lib/data";

function initReveal() {
  const els = document.querySelectorAll(".reveal,.reveal-x,.reveal-r");
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

function CategoryCard({ cat }: { cat: Category }) {
  return (
    <div id={cat.slug}
      className="rounded-[24px] overflow-hidden card-hover h-full"
      style={{ background: "#fff", border: "1px solid var(--cream-200)" }}>
      {/* Header band */}
      <div className="h-28 relative flex items-center px-6"
        style={{ background: `linear-gradient(135deg, ${cat.bgColor}, ${cat.color}18)` }}>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
          style={{ background: "rgba(255,255,255,0.75)", backdropFilter: "blur(8px)" }}>
          {cat.icon}
        </div>
        {cat.badge && (
          <span className="absolute top-4 right-4 tag"
            style={{ background: "rgba(255,255,255,0.9)", color: cat.color, fontSize: 10, fontWeight: 700 }}>
            {cat.badge}
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 20, fontWeight: 700, color: "var(--dark-800)", marginBottom: 2 }}>{cat.title}</h3>
        <p style={{ fontSize: 12, color: "var(--cream-400)", marginBottom: 10, fontWeight: 500 }}>{cat.subtitle}</p>
        <p style={{ fontSize: 13, lineHeight: 1.7, color: "var(--cream-500)", marginBottom: 16 }}>{cat.description}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {cat.items.map((item) => (
            <span key={item} className="tag tag-cream" style={{ fontSize: 11 }}>{item}</span>
          ))}
        </div>
        <Link href="/contact"
          className="flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
          style={{ color: cat.color, fontFamily: "var(--font-body)" }}>
          Enquire about this <ArrowRight size={14}/>
        </Link>
      </div>
    </div>
  );
}

const FILTERS = [
  { id: "all", label: "All" },
  { id: "amber", label: "Hardware" },
  { id: "blue", label: "Electrical" },
  { id: "green", label: "Materials" },
  { id: "purple", label: "Structural" },
  { id: "rose", label: "Accessories" },
];

export function ProductsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = CATEGORIES.filter((c) => {
    const matchSearch = !search ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.items.some((i) => i.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === "all" || c.pillClass.includes(filter);
    return matchSearch && matchFilter;
  });

  useEffect(() => {
    document.title = "Products | Dharamdas Trading Company";
    const cleanup = initReveal();
    const hash = window.location.hash.slice(1);
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 400);
    }
    return cleanup;
  }, []);

  return (
    <div className="page-enter pt-[68px]">
      {/* Page header */}
      <div style={{ background: "var(--cream-100)", borderBottom: "1px solid var(--cream-200)" }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="flex items-center gap-2 mb-5" style={{ fontSize: 12, color: "var(--cream-400)" }}>
            <Link href="/" className="hover:text-[var(--terra-500)] transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: "var(--dark-700)" }}>Products</span>
          </nav>
          <div className="section-label reveal">All Products</div>
          <h1 className="display-lg reveal d1 mb-4">Our Product Range</h1>
          <p className="reveal d2 mb-8" style={{ fontSize: 15, color: "var(--cream-500)", maxWidth: 480 }}>
            12 categories, 500+ products — everything for sofa manufacturing, from structural hardware to finishing accessories.
          </p>

          {/* Search + filter */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center reveal d3">
            <div className="relative">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--cream-400)" }}/>
              <input value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products, categories…"
                className="field pl-10 w-72"
                style={{ paddingTop: 11, paddingBottom: 11 }}/>
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--cream-400)" }}>
                  <X size={14}/>
                </button>
              )}
            </div>
            <div className="flex gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button key={f.id} onClick={() => setFilter(f.id)}
                  className="transition-all"
                  style={{
                    padding: "8px 18px",
                    borderRadius: 100,
                    fontSize: 12.5,
                    fontWeight: 500,
                    cursor: "pointer",
                    border: "1.5px solid",
                    borderColor: filter === f.id ? "var(--terra-500)" : "var(--cream-300)",
                    background: filter === f.id ? "var(--terra-500)" : "transparent",
                    color: filter === f.id ? "#fff" : "var(--dark-700)",
                  }}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <p style={{ fontSize: 12.5, color: "var(--cream-400)", marginBottom: 24 }}>{filtered.length} {filtered.length === 1 ? "category" : "categories"}</p>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 22, fontWeight: 700, color: "var(--dark-800)", marginBottom: 8 }}>No results found</h3>
            <p style={{ color: "var(--cream-400)", marginBottom: 24 }}>Try adjusting your search or filter.</p>
            <button onClick={() => { setSearch(""); setFilter("all"); }} className="btn btn-dark">Clear filters</button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((cat) => <CategoryCard key={cat.id} cat={cat}/>)}
          </div>
        )}
      </div>
    </div>
  );
}
