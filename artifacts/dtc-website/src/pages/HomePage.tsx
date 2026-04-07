import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { initReveal } from "@/lib/scroll";
import { ArrowRight, ChevronLeft, ChevronRight, Star, Package, Zap, Truck } from "lucide-react";
import { CATEGORIES, BESTSELLER_IDS, FEATURED_IDS, BRANDS, STATS } from "@/lib/data";
import { Hero } from "@/components/Hero";

function CategoryCarousel({ title, tag, ids }: { title: string; tag: string; ids: string[] }) {
  const cats = CATEGORIES.filter((c) => ids.includes(c.id));
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const visible = 3;
  const max = Math.max(0, cats.length - visible);

  const scroll = (dir: number) => {
    const ni = Math.max(0, Math.min(max, idx + dir));
    setIdx(ni);
    if (ref.current) {
      const card = ref.current.querySelector(".cat-card") as HTMLElement;
      const w = card ? card.offsetWidth + 20 : 320;
      ref.current.scrollTo({ left: ni * w, behavior: "smooth" });
    }
  };

  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="section-tag fade-up">{tag}</div>
          <h2 className="fade-up d1 text-3xl font-extrabold text-gray-900">{title}</h2>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => scroll(-1)} disabled={idx===0}
            className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 transition">
            <ChevronLeft size={18}/>
          </button>
          <button onClick={() => scroll(1)} disabled={idx>=max}
            className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 transition">
            <ChevronRight size={18}/>
          </button>
          <Link href="/products" className="hidden sm:inline-flex btn-outline text-xs py-2 px-4">
            See All <ArrowRight size={13}/>
          </Link>
        </div>
      </div>

      <div ref={ref} className="flex gap-5 overflow-x-hidden">
        {cats.map((cat, i) => (
          <Link key={cat.id} href={`/products#${cat.slug}`}
            className="cat-card flex-shrink-0 w-72 md:w-80 block group">
            <div className="card-lift bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-full">
              <div className="h-1.5 w-full" style={{ background: cat.color }}/>
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    {cat.badge && <span className={`pill ${cat.pillClass} mb-2 inline-flex`}>{cat.badge}</span>}
                    <h3 className="font-extrabold text-gray-900 text-lg leading-tight">{cat.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{cat.subtitle}</p>
                  </div>
                  <div className="icon-box" style={{ background: cat.bgColor }}>
                    <span className="text-base" style={{ color: cat.color }}>{cat.icon}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{cat.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cat.items.slice(0,3).map((item) => (
                    <span key={item} className="text-[11px] bg-gray-50 text-gray-600 px-2 py-0.5 rounded-full border border-gray-200">{item}</span>
                  ))}
                  {cat.items.length > 3 && (
                    <span className="text-[11px] bg-orange-50 text-[#E87C1E] px-2 py-0.5 rounded-full border border-orange-200">+{cat.items.length-3}</span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold text-[#E87C1E] group-hover:gap-2 transition-all">
                  View products <ArrowRight size={14}/>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function WhyDTC() {
  const points = [
    { icon: Package, title: "500+ Products", desc: "Every sofa hardware component you could need, from mechanisms to foam.", color: "#E87C1E", bg: "#FFF3E0" },
    { icon: Star, title: "Top Brands", desc: "Authorized dealer for Century Foam, KAYMO, Madura Coats, and more.", color: "#7C3AED", bg: "#F5F3FF" },
    { icon: Truck, title: "Manufacturer Too", desc: "We manufacture staple pins, springs, and hog rings in-house for reliability.", color: "#16A34A", bg: "#F0FDF4" },
    { icon: Zap, title: "30+ Years", desc: "Decades of trust with Bengaluru's furniture manufacturers and upholsterers.", color: "#2563EB", bg: "#EFF6FF" },
  ];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="section-tag fade-up justify-center">Why Choose Us</div>
          <h2 className="fade-up d1 text-4xl font-extrabold text-gray-900">
            The Preferred Partner for<br/><span className="grad-text">Furniture Manufacturers</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {points.map((p, i) => (
            <div key={p.title} className={`fade-up d${i+1} bg-white border border-gray-100 rounded-2xl p-6 shadow-sm card-lift text-center`}>
              <div className="icon-box mx-auto mb-4" style={{ background: p.bg, width: 52, height: 52, borderRadius: 14 }}>
                <p.icon size={24} style={{ color: p.color }}/>
              </div>
              <h3 className="font-extrabold text-gray-900 mb-2">{p.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandsSection() {
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="section-tag fade-up justify-center">Brands We Carry</div>
          <p className="text-gray-400 text-sm fade-up d1">Authorized stockist and dealer for India's leading brands</p>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
          {BRANDS.map((b, i) => (
            <div key={b} className={`fade-up d${Math.min(i+1,8)} bg-white border border-gray-100 rounded-xl px-4 py-3 text-center shadow-sm card-lift`}>
              <div className="text-sm font-bold text-gray-700">{b}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #E87C1E, #F5A623 60%, #E87C1E)" }}/>
      <div className="absolute inset-0 grid-bg opacity-20"/>
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          Ready to Stock Up?
        </h2>
        <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
          Visit us at VV Puram or Ullal Main Road, or send an enquiry and we'll help you find exactly what you need.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-[#E87C1E] font-bold text-sm px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition hover:-translate-y-0.5">
            Send Enquiry <ArrowRight size={15}/>
          </Link>
          <a href="tel:+919900000278" className="inline-flex items-center gap-2 bg-white/20 text-white font-semibold text-sm px-6 py-3 rounded-xl border border-white/40 hover:bg-white/30 transition">
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  useEffect(() => {
    initReveal();
    document.title = "Dharamdas Trading Company | Sofa Hardware Specialists | Bengaluru";
  }, []);

  return (
    <div className="page-fade">
      <Hero />

      {/* Carousels section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <CategoryCarousel title="Featured Products" tag="Top Picks" ids={FEATURED_IDS} />
          <CategoryCarousel title="Best Sellers" tag="Most Popular" ids={BESTSELLER_IDS} />
        </div>
      </section>

      <WhyDTC />
      <BrandsSection />
      <CTABanner />
    </div>
  );
}
