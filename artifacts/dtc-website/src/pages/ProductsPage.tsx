import { useEffect, useState } from "react";
import { initReveal } from "@/lib/scroll";
import { Link } from "wouter";
import { ArrowRight, Search, X } from "lucide-react";
import { CATEGORIES, Category } from "@/lib/data";

function CategoryCard({ cat }: { cat: Category }) {
  return (
    <div id={cat.slug} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden card-lift">
      <div className="h-1.5" style={{ background: cat.color }}/>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            {cat.badge && <span className={`pill ${cat.pillClass} mb-2 inline-flex`}>{cat.badge}</span>}
            <h3 className="font-extrabold text-gray-900 text-xl">{cat.title}</h3>
            <p className="text-sm text-gray-400 mt-0.5">{cat.subtitle}</p>
          </div>
          <div className="icon-box flex-shrink-0" style={{ background: cat.bgColor }}>
            <span className="text-xl" style={{ color: cat.color }}>{cat.icon}</span>
          </div>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed mb-5">{cat.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {cat.items.map((item) => (
            <span key={item} className="text-xs bg-gray-50 text-gray-600 px-2.5 py-1 rounded-full border border-gray-200">{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductsPage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const tabColors = ["all", "amber", "blue", "green", "purple", "rose"];

  const filtered = CATEGORIES.filter((c) => {
    const matchSearch = !search ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      c.items.some((i) => i.toLowerCase().includes(search.toLowerCase()));
    const matchTab = activeTab === "all" || c.pillClass.includes(activeTab);
    return matchSearch && matchTab;
  });

  useEffect(() => {
    initReveal();
    document.title = "Products | Dharamdas Trading Company";
    const hash = window.location.hash.slice(1);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
    }
  }, []);

  return (
    <div className="page-fade pt-16">
      {/* Page header */}
      <div className="bg-white border-b border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6">
            <Link href="/" className="hover:text-[#E87C1E] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-600">Products</span>
          </nav>
          <div className="section-tag">All Products</div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2 mb-4 leading-tight">
            Our <span className="grad-text">Product Range</span>
          </h1>
          <p className="text-gray-500 max-w-xl">
            12 categories, 500+ products — everything for sofa manufacturing, from structural hardware to finishing accessories.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Search + filter bar */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-10">
          <div className="relative flex-1 max-w-md">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products…"
              className="inp pl-9"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X size={14}/>
              </button>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            {tabColors.map((t) => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`cat-tab capitalize ${activeTab===t ? "active" : ""}`}>
                {t === "all" ? "All Categories" : t}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <p className="text-sm text-gray-400 mb-6">{filtered.length} {filtered.length === 1 ? "category" : "categories"}</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-bold text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-500 text-sm">Try a different search term or clear your filter.</p>
            <button onClick={() => { setSearch(""); setActiveTab("all"); }}
              className="btn-primary text-sm mt-4">
              Clear Filters
            </button>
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
