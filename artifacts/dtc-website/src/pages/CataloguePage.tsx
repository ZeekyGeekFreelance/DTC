import { useEffect, useState } from "react";
import { Link } from "wouter";
import { BookOpen, Grid2X2, AlignJustify, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { CATALOGUE_PAGES } from "@/lib/data";

const COLORS = [
  "#C4622D","#2563EB","#7C3AED","#16A34A","#E11D48","#0891B2",
  "#C4622D","#7C3AED","#2563EB","#16A34A","#E11D48","#0891B2",
  "#C4622D","#7C3AED","#2563EB","#16A34A","#E11D48","#0891B2","#C4622D","#2563EB",
];

function initReveal() {
  const els = document.querySelectorAll(".reveal,.reveal-x,.reveal-r");
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

export function CataloguePage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Catalogue | Dharamdas Trading Company";
    return initReveal();
  }, []);

  return (
    <div className="page-enter pt-[68px]">
      {/* Header */}
      <div style={{ background: "var(--cream-100)", borderBottom: "1px solid var(--cream-200)" }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="flex items-center gap-2 mb-5" style={{ fontSize: 12, color: "var(--cream-400)" }}>
            <Link href="/" className="hover:text-[var(--terra-500)] transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: "var(--dark-700)" }}>Catalogue</span>
          </nav>
          <div className="section-label reveal">Product Catalogue</div>
          <h1 className="display-lg reveal d1 mb-3">DTC Catalogue</h1>
          <p className="reveal d2 mb-6" style={{ fontSize: 15, color: "var(--cream-500)", maxWidth: 480 }}>
            All 20 pages of our comprehensive catalogue — browse categories and enquire directly.
          </p>
          <div className="flex items-center gap-2 reveal d3">
            <button onClick={() => setView("grid")}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition"
              style={{ background: view === "grid" ? "var(--terra-500)" : "var(--cream-200)", color: view === "grid" ? "#fff" : "var(--dark-700)" }}>
              <Grid2X2 size={15}/>
            </button>
            <button onClick={() => setView("list")}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition"
              style={{ background: view === "list" ? "var(--terra-500)" : "var(--cream-200)", color: view === "list" ? "#fff" : "var(--dark-700)" }}>
              <AlignJustify size={15}/>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {view === "grid" ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {CATALOGUE_PAGES.map((pg, i) => (
              <button key={pg.pg} onClick={() => setSelected(selected === i ? null : i)}
                className={`reveal d${Math.min((i % 6) + 1, 6)} text-left card-hover rounded-[20px] overflow-hidden border transition`}
                style={{ borderColor: selected === i ? "var(--terra-500)" : "var(--cream-200)", background: "#fff" }}>
                {/* Visual */}
                <div className="aspect-[3/4] flex items-center justify-center relative"
                  style={{ background: `${COLORS[i]}0D` }}>
                  <div className="dot-grid absolute inset-0 opacity-50"/>
                  <div className="relative text-center">
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: 52, fontWeight: 900, color: `${COLORS[i]}25`, lineHeight: 1 }}>{pg.pg}</div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: COLORS[i], marginTop: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>{pg.cat}</div>
                  </div>
                  <div className="absolute bottom-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
                    <BookOpen size={13} style={{ color: COLORS[i] }}/>
                  </div>
                </div>
                <div className="p-4">
                  <div style={{ fontSize: 10, fontWeight: 700, color: COLORS[i], letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3 }}>Page {pg.pg}</div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: 13, fontWeight: 700, color: "var(--dark-800)" }}>{pg.title}</div>
                  <div style={{ fontSize: 11, color: "var(--cream-400)", marginTop: 2 }}>{pg.cat}</div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2 max-w-3xl">
            {CATALOGUE_PAGES.map((pg, i) => (
              <button key={pg.pg} onClick={() => setSelected(selected === i ? null : i)}
                className="w-full text-left flex items-center gap-4 rounded-2xl border transition hover:shadow-sm"
                style={{
                  padding: "14px 20px",
                  borderColor: selected === i ? "var(--terra-500)" : "var(--cream-200)",
                  background: selected === i ? "#FBF0E8" : "#fff",
                }}>
                <div className="w-10 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${COLORS[i]}12` }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 18, color: `${COLORS[i]}70` }}>{pg.pg}</span>
                </div>
                <div className="flex-1 text-left">
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 14, color: "var(--dark-800)" }}>{pg.title}</div>
                  <div style={{ fontSize: 12, color: "var(--cream-400)" }}>{pg.cat}</div>
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, color: COLORS[i], textTransform: "uppercase", letterSpacing: "0.08em" }}>Pg {pg.pg}</div>
              </button>
            ))}
          </div>
        )}

        {/* Detail panel */}
        {selected !== null && (
          <div className="mt-10 rounded-[24px] border overflow-hidden"
            style={{ borderColor: "var(--cream-200)", background: "#fff" }}>
            <div className="flex items-center justify-between p-8 border-b" style={{ borderColor: "var(--cream-100)" }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: COLORS[selected], letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>Page {CATALOGUE_PAGES[selected].pg}</div>
                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 28, fontWeight: 700, color: "var(--dark-800)" }}>{CATALOGUE_PAGES[selected].title}</h2>
                <p style={{ fontSize: 13, color: "var(--cream-400)", marginTop: 3 }}>{CATALOGUE_PAGES[selected].cat}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setSelected(Math.max(0, selected - 1))} disabled={selected === 0}
                  className="w-9 h-9 rounded-xl flex items-center justify-center disabled:opacity-30 transition"
                  style={{ border: "1.5px solid var(--cream-200)" }}>
                  <ChevronLeft size={16}/>
                </button>
                <button onClick={() => setSelected(Math.min(CATALOGUE_PAGES.length - 1, selected + 1))} disabled={selected === CATALOGUE_PAGES.length - 1}
                  className="w-9 h-9 rounded-xl flex items-center justify-center disabled:opacity-30 transition"
                  style={{ border: "1.5px solid var(--cream-200)" }}>
                  <ChevronRight size={16}/>
                </button>
                <button onClick={() => setSelected(null)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition"
                  style={{ border: "1.5px solid var(--cream-200)", color: "var(--cream-400)", fontSize: 14, fontWeight: 600 }}>
                  ✕
                </button>
              </div>
            </div>
            <div className="p-8">
              <div className="w-full rounded-[18px] aspect-[21/6] flex items-center justify-center relative overflow-hidden"
                style={{ background: `${COLORS[selected]}08` }}>
                <div className="dot-grid absolute inset-0 opacity-40"/>
                <div className="text-center relative z-10">
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(60px,12vw,100px)", fontWeight: 900, color: `${COLORS[selected]}18`, lineHeight: 1 }}>
                    {CATALOGUE_PAGES[selected].pg}
                  </div>
                  <p style={{ fontSize: 13, color: "var(--cream-400)", marginTop: 8 }}>Contact us to receive the complete printed catalogue</p>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Link href="/contact" className="btn btn-terra">Request Catalogue <ArrowRight size={15}/></Link>
                <a href="tel:+919900000278" className="btn btn-ghost">Call to Order</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
