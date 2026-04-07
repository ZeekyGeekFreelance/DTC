import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { ArrowRight, Sparkles, ChevronDown, Package, Zap, Star } from "lucide-react";
import { STATS, BRANDS } from "@/lib/data";

export function Hero() {
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Dharamdas Trading Company | Sofa Hardware & Accessories | Bengaluru";
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-16">
      {/* Gradient background */}
      <div className="absolute inset-0 hero-grad" />
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Floating accent blobs */}
      <div className="absolute top-24 right-12 w-64 h-64 rounded-full bg-orange-100/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-32 left-8 w-48 h-48 rounded-full bg-amber-100/50 blur-3xl pointer-events-none" />

      {/* Top announcement bar */}
      <div className="relative z-10 bg-white/60 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block"/>
            Open — VV Puram & Ullal Main Road, Bengaluru
          </div>
          <a href="tel:+919900000278" className="text-xs font-semibold text-[#E87C1E] hover:underline hidden sm:block">
            +91 99000 00278
          </a>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-16 max-w-6xl mx-auto w-full">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-xs font-semibold text-[#E87C1E] fade-up in">
          <Sparkles size={12}/>
          Bengaluru's One-Stop Sofa Hardware Supplier
        </div>

        {/* Main heading */}
        <h1 className="fade-up in d1 text-5xl md:text-7xl font-extrabold text-gray-900 leading-[1.05] tracking-tight mb-6 max-w-4xl">
          Everything Your{" "}
          <span className="grad-text">Sofa</span>{" "}
          Needs, Under One Roof
        </h1>

        <p className="fade-up in d2 text-lg text-gray-500 max-w-2xl leading-relaxed mb-10">
          From recliner mechanisms to fancy legs, staple pins to premium foam — Dharamdas Trading Company supplies 500+ products to furniture manufacturers across India.
        </p>

        {/* CTAs */}
        <div className="fade-up in d3 flex flex-wrap items-center justify-center gap-4 mb-16">
          <Link href="/products" className="btn-primary text-sm py-3 px-6">
            Explore Products <ArrowRight size={16}/>
          </Link>
          <Link href="/catalogue" className="btn-outline text-sm py-3 px-6">
            View Catalogue
          </Link>
          <Link href="/contact" className="btn-outline text-sm py-3 px-6">
            Get a Quote
          </Link>
        </div>

        {/* Stats row */}
        <div className="fade-up in d4 grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-3xl">
          {STATS.map((s) => (
            <div key={s.label} className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-white shadow-sm">
              <div className="stat-num grad-text">{s.value}</div>
              <div className="text-xs text-gray-500 mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature pills row */}
      <div className="relative z-10 border-t border-gray-100 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-center gap-3">
          {[
            { icon: Package, label: "500+ Products Stocked" },
            { icon: Zap, label: "Recliner Mechanisms" },
            { icon: Star, label: "Century Foam Dealer" },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-600 shadow-sm">
              <f.icon size={13} className="text-[#E87C1E]"/>
              {f.label}
            </div>
          ))}
        </div>
      </div>

      {/* Brand ticker */}
      <div className="relative z-10 bg-gray-950 py-3 overflow-hidden">
        <div ref={tickerRef} className="ticker-track">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span key={i} className="text-xs font-semibold text-gray-400 tracking-widest uppercase px-6 border-r border-gray-700 last:border-0">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
