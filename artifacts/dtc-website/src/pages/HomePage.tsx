import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CATEGORIES, FEATURED_IDS, BESTSELLER_IDS, BRANDS, SPECIALIZATIONS, STATS } from "@/lib/data";
import { Hero } from "@/components/Hero";

function initReveal() {
  const els = document.querySelectorAll(".reveal,.reveal-x,.reveal-r");
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/* ─── Scrollable category carousel ─── */
function Carousel({ ids, label, title }: { ids: string[]; label: string; title: string }) {
  const cats = CATEGORIES.filter((c) => ids.includes(c.id));
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  return (
    <div className="mb-20">
      <div className="flex items-end justify-between mb-8 px-6 max-w-7xl mx-auto">
        <div>
          <div className="section-label reveal">{label}</div>
          <h2 className="display-md reveal d1">{title}</h2>
        </div>
        <div className="flex items-center gap-2 reveal d1">
          <button onClick={() => scroll(-1)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition hover:scale-105"
            style={{ border: "1.5px solid var(--cream-200)", color: "var(--dark-700)" }}>
            <ChevronLeft size={18}/>
          </button>
          <button onClick={() => scroll(1)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition hover:scale-105"
            style={{ border: "1.5px solid var(--cream-200)", color: "var(--dark-700)" }}>
            <ChevronRight size={18}/>
          </button>
          <Link href="/products" className="btn btn-ghost btn-sm ml-2">
            See all <ArrowUpRight size={13}/>
          </Link>
        </div>
      </div>

      <div ref={ref} className="flex gap-5 overflow-x-auto pb-2 px-6 max-w-7xl mx-auto" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
        {cats.map((cat, i) => (
          <Link key={cat.id} href={`/products#${cat.slug}`}
            className={`reveal d${Math.min(i+1,6)} flex-shrink-0 w-72 block group`}>
            <div className="rounded-[24px] overflow-hidden card-hover h-full"
              style={{ background: cat.bgColor, border: "1px solid rgba(0,0,0,0.04)" }}>
              {/* Color header */}
              <div className="h-36 relative flex items-end p-5"
                style={{ background: `linear-gradient(135deg, ${cat.bgColor}, ${cat.color}22)` }}>
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl absolute top-5 left-5"
                  style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(8px)" }}>
                  {cat.icon}
                </div>
                {cat.badge && (
                  <span className="absolute top-5 right-5 tag"
                    style={{ background: "rgba(255,255,255,0.85)", color: cat.color, fontSize: 10, fontWeight: 700, backdropFilter: "blur(8px)" }}>
                    {cat.badge}
                  </span>
                )}
              </div>

              <div className="p-5" style={{ background: "#fff" }}>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 18, fontWeight: 700, color: "var(--dark-800)", marginBottom: 2 }}>{cat.title}</h3>
                <p style={{ fontSize: 11.5, color: "var(--cream-500)", marginBottom: 10, fontWeight: 500 }}>{cat.subtitle}</p>
                <p style={{ fontSize: 12.5, lineHeight: 1.65, color: "var(--cream-500)", marginBottom: 14 }} className="line-clamp-2">{cat.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.slice(0, 3).map((item) => (
                    <span key={item} className="tag tag-cream" style={{ fontSize: 10.5 }}>{item}</span>
                  ))}
                  {cat.items.length > 3 && (
                    <span className="tag" style={{ fontSize: 10.5, background: cat.bgColor, color: cat.color }}>+{cat.items.length - 3}</span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 mt-4 transition-all group-hover:gap-3"
                  style={{ fontSize: 12.5, fontWeight: 700, color: cat.color }}>
                  View products <ArrowRight size={13}/>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ─── Why DTC section ─── */
function WhyDTC() {
  return (
    <section style={{ background: "var(--dark-800)" }} className="py-28 relative overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-20"/>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="section-label reveal" style={{ color: "var(--terra-400)" }}>
              Why Choose DTC
            </div>
            <h2 className="display-lg reveal d1 mb-6" style={{ color: "var(--cream-50)" }}>
              Manufacturer.<br/>Stockist.<br/><em style={{ fontStyle: "italic", color: "var(--terra-400)" }}>Dealer.</em>
            </h2>
            <p className="reveal d2 mb-10" style={{ fontSize: 15, lineHeight: 1.8, color: "var(--cream-400)", maxWidth: 420 }}>
              We don't just sell — we manufacture staple pins, springs, and hog rings in-house, and are authorised stockists for India's leading brands.
            </p>
            <div className="flex flex-wrap gap-3 reveal d3">
              <Link href="/about" className="btn btn-terra">About Us <ArrowRight size={15}/></Link>
              <Link href="/products" className="btn btn-ghost-white">Our Products</Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {SPECIALIZATIONS.map((s, i) => (
              <div key={s.label}
                className={`reveal d${i+2} rounded-[20px] p-6 flex items-start gap-5`}
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="text-3xl flex-shrink-0">{s.icon}</div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-heading)", color: "var(--cream-100)", fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{s.label}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <li key={item} className="tag"
                        style={{ background: "rgba(255,255,255,0.07)", color: "var(--cream-300)", fontSize: 11 }}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Brands grid ─── */
function BrandsSection() {
  return (
    <section className="py-20" style={{ background: "var(--cream-100)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="section-label reveal justify-center">Brands We Carry</div>
          <h2 className="display-md reveal d1">Trusted Names Only</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {BRANDS.map((b, i) => (
            <div key={b}
              className={`reveal d${Math.min(i+1,6)} rounded-2xl p-5 text-center card-hover cursor-default`}
              style={{ background: "#fff", border: "1px solid var(--cream-200)" }}>
              <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, color: "var(--dark-700)", fontSize: 14 }}>{b}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA banner ─── */
function CTABanner() {
  return (
    <section className="py-20 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, var(--terra-600) 0%, var(--terra-400) 100%)" }}>
      <div className="dot-grid absolute inset-0 opacity-20"/>
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="display-lg reveal mb-4" style={{ color: "#fff" }}>
          Ready to stock up?
        </h2>
        <p className="reveal d1 mb-8" style={{ fontSize: 15, color: "rgba(255,255,255,0.8)", maxWidth: 480, margin: "0 auto 32px" }}>
          Visit us at VV Puram or Ullal Main Road, Bengaluru — or send an enquiry and we'll get back to you within 24 hours.
        </p>
        <div className="flex flex-wrap justify-center gap-4 reveal d2">
          <Link href="/contact"
            className="btn inline-flex items-center gap-2"
            style={{ background: "#fff", color: "var(--terra-500)", padding: "14px 30px", borderRadius: 100, fontWeight: 700, boxShadow: "0 8px 32px rgba(0,0,0,0.15)" }}>
            Send Enquiry <ArrowRight size={16}/>
          </Link>
          <a href="tel:+919900000278" className="btn btn-ghost-white">
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  useEffect(() => {
    document.title = "Dharamdas Trading Company | Sofa Hardware | Bengaluru";
    return initReveal();
  }, []);

  return (
    <div className="page-enter">
      <Hero />

      {/* Carousels */}
      <section className="py-24" style={{ background: "var(--cream-50)" }}>
        <Carousel label="Top Picks" title="Featured Products" ids={FEATURED_IDS} />
        <Carousel label="Most Popular" title="Best Sellers" ids={BESTSELLER_IDS} />
      </section>

      <WhyDTC />
      <BrandsSection />
      <CTABanner />
    </div>
  );
}
