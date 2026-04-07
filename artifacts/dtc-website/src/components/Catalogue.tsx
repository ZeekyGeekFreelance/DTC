import { useEffect } from "react";
import { Link } from "wouter";
import { initReveal } from "@/lib/scroll";
import { ArrowRight, BookOpen } from "lucide-react";
import { CATALOGUE_PAGES } from "@/lib/data";

export function Catalogue() {
  const preview = CATALOGUE_PAGES.slice(0, 6);
  useEffect(() => initReveal(), []);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="section-tag fade-up">Catalogue</div>
            <h2 className="fade-up d1 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Browse Our <span className="grad-text">Catalogue</span>
            </h2>
            <p className="fade-up d2 text-gray-500 mt-3 max-w-lg">
              20 pages of curated products. From recliner mechanisms to premium legs — find exactly what you need.
            </p>
          </div>
          <Link href="/catalogue" className="fade-up d2 btn-primary text-sm self-start md:self-auto">
            Full Catalogue <ArrowRight size={15}/>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {preview.map((pg, i) => (
            <Link key={pg.pg} href="/catalogue" className={`fade-up d${Math.min(i+1,6)} block group`}>
              <div className="card-lift bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Placeholder visual */}
                <div className="h-36 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 grid-bg opacity-40"/>
                  <div className="text-center relative z-10">
                    <div className="text-5xl font-extrabold text-gray-200 leading-none">{pg.pg}</div>
                    <div className="text-xs text-gray-400 font-medium mt-1">{pg.cat}</div>
                  </div>
                  <div className="absolute bottom-3 right-3 w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center">
                    <BookOpen size={13} className="text-[#E87C1E]"/>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-[10px] text-[#E87C1E] font-bold uppercase tracking-wider mb-1">Page {pg.pg}</div>
                  <div className="font-bold text-gray-900 text-sm">{pg.title}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{pg.cat}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
