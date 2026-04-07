import { useEffect } from "react";
import { Link } from "wouter";
import { initReveal } from "@/lib/scroll";
import { ArrowRight, ChevronRight } from "lucide-react";
import { CATEGORIES, FEATURED_IDS } from "@/lib/data";

export function Categories() {
  const featured = CATEGORIES.filter((c) => FEATURED_IDS.includes(c.id));
  useEffect(() => initReveal(), []);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="section-tag fade-up">Product Categories</div>
            <h2 className="fade-up d1 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Featured <span className="grad-text">Products</span>
            </h2>
          </div>
          <Link href="/products" className="fade-up d2 btn-outline text-sm self-start md:self-auto">
            View All 12 Categories <ArrowRight size={15}/>
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((cat, i) => (
            <Link key={cat.id} href={`/products#${cat.slug}`} className={`fade-up d${Math.min(i+1,8)} group block`}>
              <div className="card-lift bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-full">
                {/* Color band */}
                <div className="h-1.5 w-full" style={{ background: cat.color }}/>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      {cat.badge && (
                        <span className={`pill ${cat.pillClass} mb-2 inline-flex`}>{cat.badge}</span>
                      )}
                      <h3 className="font-extrabold text-gray-900 text-xl leading-tight">{cat.title}</h3>
                      <p className="text-sm text-gray-400 mt-0.5">{cat.subtitle}</p>
                    </div>
                    <div className="icon-box" style={{ background: cat.bgColor }}>
                      <span className="text-lg" style={{ color: cat.color }}>{cat.icon}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-2">{cat.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {cat.items.slice(0,4).map((item) => (
                      <span key={item} className="text-[11px] bg-gray-50 text-gray-600 px-2.5 py-1 rounded-full border border-gray-200">{item}</span>
                    ))}
                    {cat.items.length > 4 && (
                      <span className="text-[11px] bg-orange-50 text-[#E87C1E] px-2.5 py-1 rounded-full border border-orange-200">+{cat.items.length-4} more</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#E87C1E] group-hover:gap-3 transition-all">
                    View products <ChevronRight size={15}/>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
