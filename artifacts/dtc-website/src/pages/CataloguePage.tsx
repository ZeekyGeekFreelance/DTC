import { useEffect, useState } from "react";
import { initReveal } from "@/lib/scroll";
import { Link } from "wouter";
import { BookOpen, Grid, List, ChevronLeft, ChevronRight } from "lucide-react";
import { CATALOGUE_PAGES } from "@/lib/data";

export function CataloguePage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    initReveal();
    document.title = "Catalogue | Dharamdas Trading Company";
  }, []);

  const colors = [
    "#E87C1E","#2563EB","#7C3AED","#16A34A","#E11D48","#0891B2",
    "#E87C1E","#7C3AED","#2563EB","#16A34A","#E11D48","#0891B2",
    "#E87C1E","#7C3AED","#2563EB","#16A34A","#E11D48","#0891B2","#E87C1E","#2563EB",
  ];

  return (
    <div className="page-fade pt-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6">
            <Link href="/" className="hover:text-[#E87C1E] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-600">Catalogue</span>
          </nav>
          <div className="section-tag">Product Catalogue</div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2 mb-4 leading-tight">
            DTC <span className="grad-text">Catalogue</span>
          </h1>
          <p className="text-gray-500 max-w-xl mb-6">
            All 20 pages of our comprehensive product catalogue — from recliner mechanisms to premium foam.
          </p>
          <div className="flex items-center gap-3">
            <button onClick={() => setView("grid")}
              className={`w-9 h-9 rounded-lg flex items-center justify-center border transition ${view==="grid" ? "bg-[#E87C1E] text-white border-[#E87C1E]" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}>
              <Grid size={16}/>
            </button>
            <button onClick={() => setView("list")}
              className={`w-9 h-9 rounded-lg flex items-center justify-center border transition ${view==="list" ? "bg-[#E87C1E] text-white border-[#E87C1E]" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}>
              <List size={16}/>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {view === "grid" ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {CATALOGUE_PAGES.map((pg, i) => (
              <button key={pg.pg} onClick={() => setSelected(i)}
                className={`fade-up d${Math.min((i%8)+1,8)} text-left group card-lift bg-white rounded-2xl border shadow-sm overflow-hidden transition ${selected===i ? "border-[#E87C1E] ring-2 ring-[#E87C1E]/20" : "border-gray-100"}`}>
                {/* Visual */}
                <div className="aspect-[3/4] relative overflow-hidden" style={{ background: `${colors[i]}10` }}>
                  <div className="absolute inset-0 grid-bg opacity-40"/>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-6xl font-extrabold" style={{ color: `${colors[i]}30` }}>{pg.pg}</div>
                    <div className="text-xs font-semibold mt-2 px-3 text-center" style={{ color: colors[i] }}>{pg.title}</div>
                  </div>
                  <div className="absolute bottom-2 right-2">
                    <div className="w-7 h-7 rounded-lg bg-white shadow flex items-center justify-center">
                      <BookOpen size={13} style={{ color: colors[i] }}/>
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <div className="text-[10px] font-bold tracking-wider uppercase mb-0.5" style={{ color: colors[i] }}>Page {pg.pg}</div>
                  <div className="text-xs font-bold text-gray-900 leading-tight">{pg.title}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">{pg.cat}</div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {CATALOGUE_PAGES.map((pg, i) => (
              <button key={pg.pg} onClick={() => setSelected(i)}
                className={`fade-up w-full text-left flex items-center gap-5 p-4 rounded-xl border transition hover:border-orange-200 hover:bg-orange-50/50 ${selected===i ? "border-[#E87C1E] bg-orange-50" : "border-gray-100 bg-white"}`}>
                <div className="w-12 h-16 rounded-lg flex-shrink-0 flex items-center justify-center text-2xl font-extrabold" style={{ background: `${colors[i]}15`, color: `${colors[i]}60` }}>
                  {pg.pg}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-gray-900">{pg.title}</div>
                  <div className="text-sm text-gray-400">{pg.cat}</div>
                </div>
                <div className="text-xs font-semibold" style={{ color: colors[i] }}>Page {pg.pg}</div>
              </button>
            ))}
          </div>
        )}

        {/* Preview panel */}
        {selected !== null && (
          <div className="mt-10 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-sm font-semibold" style={{ color: colors[selected] }}>Page {CATALOGUE_PAGES[selected].pg}</div>
                <h2 className="text-2xl font-extrabold text-gray-900">{CATALOGUE_PAGES[selected].title}</h2>
                <p className="text-gray-400 text-sm">{CATALOGUE_PAGES[selected].cat}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setSelected(Math.max(0, selected-1))} disabled={selected===0}
                  className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 transition">
                  <ChevronLeft size={16}/>
                </button>
                <button onClick={() => setSelected(Math.min(CATALOGUE_PAGES.length-1, selected+1))} disabled={selected===CATALOGUE_PAGES.length-1}
                  className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 transition">
                  <ChevronRight size={16}/>
                </button>
                <button onClick={() => setSelected(null)}
                  className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition text-gray-400 font-bold text-sm">
                  ✕
                </button>
              </div>
            </div>
            {/* Placeholder visual */}
            <div className="w-full aspect-[16/6] rounded-2xl flex items-center justify-center relative overflow-hidden" style={{ background: `${colors[selected]}08` }}>
              <div className="absolute inset-0 grid-bg opacity-30"/>
              <div className="text-center relative z-10">
                <div className="text-8xl font-extrabold" style={{ color: `${colors[selected]}20` }}>{CATALOGUE_PAGES[selected].pg}</div>
                <div className="text-gray-400 text-sm mt-2 font-medium">Catalogue Page Preview</div>
                <p className="text-gray-300 text-xs mt-1">Contact us to receive the full catalogue</p>
              </div>
            </div>
            <div className="mt-6 flex gap-4">
              <Link href="/contact" className="btn-primary text-sm">Request Full Catalogue</Link>
              <a href="tel:+919900000278" className="btn-outline text-sm">Call to Order</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
