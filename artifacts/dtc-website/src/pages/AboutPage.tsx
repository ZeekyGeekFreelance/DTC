import { useEffect } from "react";
import { initReveal } from "@/lib/scroll";
import { Link } from "wouter";
import { ArrowRight, Package, Award, MapPin, Users, Wrench, Factory, Store } from "lucide-react";
import { STORES, STATS, SPECIALIZATIONS, BRANDS } from "@/lib/data";

export function AboutPage() {
  useEffect(() => {
    initReveal();
    document.title = "About | Dharamdas Trading Company";
  }, []);

  return (
    <div className="page-fade pt-16">
      {/* Hero */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6">
              <Link href="/" className="hover:text-[#E87C1E]">Home</Link>
              <span>/</span>
              <span className="text-gray-600">About</span>
            </nav>
            <div className="section-tag fade-up">Our Story</div>
            <h1 className="fade-up d1 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mt-2 mb-6">
              30+ Years of Supplying<br/><span className="grad-text">Sofa Hardware</span>
            </h1>
            <p className="fade-up d2 text-gray-500 leading-relaxed mb-4">
              Dharamdas Trading Company — also known as Dharamdas Fancy Centre — was founded in Bengaluru with a simple mission: to be the complete one-stop shop for every sofa hardware need.
            </p>
            <p className="fade-up d3 text-gray-500 leading-relaxed mb-8">
              From humble beginnings, we've grown into one of Bengaluru's most trusted suppliers, stocking 500+ products across 12 categories at two conveniently located stores. We serve furniture manufacturers, upholsterers, carpenters, and interior designers across India.
            </p>
            <div className="fade-up d4 flex gap-4">
              <Link href="/products" className="btn-primary text-sm">Explore Products <ArrowRight size={15}/></Link>
              <Link href="/contact" className="btn-outline text-sm">Contact Us</Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 fade-right">
            {STATS.map((s, i) => (
              <div key={s.label} className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
                <div className="stat-num grad-text">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Specializations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="section-tag fade-up justify-center">What We Do</div>
            <h2 className="fade-up d1 text-3xl font-extrabold text-gray-900">Manufacturer · Stockist · Dealer</h2>
            <p className="fade-up d2 text-gray-500 mt-3 max-w-lg mx-auto">
              We don't just sell — we manufacture staple pins and springs in-house, and are authorized stockists for leading brands.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SPECIALIZATIONS.map((s, i) => (
              <div key={s.label} className={`fade-up d${i+2} bg-white rounded-2xl p-8 border border-gray-100 shadow-sm`}>
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-4">{s.label}</h3>
                <ul className="space-y-2.5">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-500">
                      <span className="text-[#E87C1E] flex-shrink-0 mt-0.5">•</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="section-tag fade-up justify-center">Brands We Stock</div>
            <h2 className="fade-up d1 text-3xl font-extrabold text-gray-900">Trusted Names, Every Time</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {BRANDS.map((b, i) => (
              <div key={b} className={`fade-up d${Math.min(i+1,8)} bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-center card-lift`}>
                <div className="font-bold text-gray-700 text-sm">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="section-tag fade-up justify-center">Find Us</div>
            <h2 className="fade-up d1 text-3xl font-extrabold text-gray-900">Two Locations in Bengaluru</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {STORES.map((s, i) => (
              <div key={s.name} className={`fade-up d${i+2} bg-white rounded-2xl border border-gray-100 shadow-sm p-7`}>
                <span className="pill pill-amber mb-3">{s.type}</span>
                <h3 className="font-extrabold text-gray-900 text-xl mb-2">{s.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.address}<br/>{s.city}</p>
                <a href={s.mapUrl} target="_blank" rel="noopener noreferrer"
                   className="btn-outline text-sm py-2.5 inline-flex">
                  Open in Maps <ArrowRight size={14}/>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
