import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { STORES, STATS, SPECIALIZATIONS, BRANDS } from "@/lib/data";

function initReveal() {
  const els = document.querySelectorAll(".reveal,.reveal-x,.reveal-r");
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

export function AboutPage() {
  useEffect(() => {
    document.title = "About | Dharamdas Trading Company";
    return initReveal();
  }, []);

  return (
    <div className="page-enter pt-[68px]">
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "var(--cream-100)", borderBottom: "1px solid var(--cream-200)" }}>
        <div className="dot-grid absolute inset-0 opacity-50"/>
        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <nav className="flex items-center gap-2 mb-8" style={{ fontSize: 12, color: "var(--cream-400)" }}>
            <Link href="/" className="hover:text-[var(--terra-500)] transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: "var(--dark-700)" }}>About</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="section-label reveal">Our Story</div>
              <h1 className="display-xl reveal d1 mb-6">
                Three Decades of<br/>
                <em style={{ fontStyle: "italic", color: "var(--terra-500)" }}>Crafting</em> Trust
              </h1>
              <p className="reveal d2 mb-5" style={{ fontSize: 15, lineHeight: 1.8, color: "var(--cream-500)", maxWidth: 480 }}>
                Dharamdas Trading Company — also known as Dharamdas Fancy Centre — was founded in Bengaluru with a simple mission: to be the complete one-stop shop for every sofa hardware need.
              </p>
              <p className="reveal d3 mb-8" style={{ fontSize: 15, lineHeight: 1.8, color: "var(--cream-500)", maxWidth: 480 }}>
                Today, with 500+ products across 12 categories and two prime Bengaluru store locations, we serve furniture manufacturers, upholsterers, carpenters, and interior designers across India.
              </p>
              <div className="flex flex-wrap gap-3 reveal d4">
                <Link href="/products" className="btn btn-dark">Explore Products <ArrowRight size={15}/></Link>
                <Link href="/contact" className="btn btn-ghost">Contact Us</Link>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 reveal-r d1">
              {STATS.map((s, i) => (
                <div key={s.label} className="rounded-[20px] p-6 text-center"
                  style={{ background: i % 2 === 0 ? "#fff" : "var(--cream-200)", border: "1px solid var(--cream-200)" }}>
                  <div className="stat-hero grad-terra" style={{ color: "var(--terra-500)", fontFamily: "var(--font-heading)", fontWeight: 800 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "var(--cream-500)", marginTop: 6, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturer / Stockist / Dealer */}
      <section className="py-24" style={{ background: "var(--cream-50)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="section-label reveal justify-center">What We Do</div>
            <h2 className="display-lg reveal d1">Manufacturer · Stockist · Dealer</h2>
            <p className="reveal d2 mt-4" style={{ fontSize: 15, color: "var(--cream-400)", maxWidth: 480, margin: "16px auto 0" }}>
              We don't just sell — we manufacture key components in-house and are authorised stockists for India's leading brands.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SPECIALIZATIONS.map((s, i) => (
              <div key={s.label}
                className={`reveal d${i + 2} rounded-[24px] p-8 border card-hover`}
                style={{ background: "#fff", border: "1px solid var(--cream-200)" }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 22, fontWeight: 700, color: "var(--dark-800)", marginBottom: 16 }}>{s.label}</h3>
                <ul className="space-y-2.5">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2" style={{ fontSize: 13.5, color: "var(--cream-500)", lineHeight: 1.6 }}>
                      <span style={{ color: "var(--terra-500)", flexShrink: 0, marginTop: 2 }}>•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-20" style={{ background: "var(--dark-800)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="section-label reveal justify-center" style={{ color: "var(--terra-400)" }}>Brands We Stock</div>
            <h2 className="display-md reveal d1" style={{ color: "var(--cream-50)" }}>Trusted Names Only</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {BRANDS.map((b, i) => (
              <div key={b}
                className={`reveal d${Math.min(i + 1, 6)} rounded-2xl p-5 text-center card-hover`}
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, color: "var(--cream-200)", fontSize: 14 }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stores */}
      <section className="py-24" style={{ background: "var(--cream-100)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="section-label reveal justify-center">Find Us</div>
            <h2 className="display-lg reveal d1">Two Locations in Bengaluru</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {STORES.map((s, i) => (
              <div key={s.name}
                className={`reveal d${i + 2} rounded-[24px] p-8 card-hover border`}
                style={{ background: "#fff", border: "1px solid var(--cream-200)" }}>
                <span className="tag tag-terra mb-4 inline-block">{s.type}</span>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 22, fontWeight: 700, color: "var(--dark-800)", marginBottom: 8 }}>{s.name}</h3>
                <p style={{ fontSize: 13.5, color: "var(--cream-500)", lineHeight: 1.7, marginBottom: 20 }}>{s.address}<br/>{s.city}</p>
                <a href={s.mapUrl} target="_blank" rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm inline-flex">
                  Open in Maps <ArrowRight size={13}/>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
