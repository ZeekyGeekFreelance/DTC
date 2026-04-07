import { useEffect } from "react";
import { Link } from "wouter";
import { initReveal } from "@/lib/scroll";
import { ArrowRight, Award, MapPin, Package, Users } from "lucide-react";
import { SPECIALIZATIONS } from "@/lib/data";

const HIGHLIGHTS = [
  { icon: Package, label: "500+ Products", desc: "Comprehensive inventory covering every aspect of sofa and furniture manufacturing.", color: "#E87C1E", bg: "#FFF3E0" },
  { icon: Award, label: "Quality Assured", desc: "Stocking only trusted brands — Century Foam, Madura Coats, KAYMO, Vardhman A&E and more.", color: "#7C3AED", bg: "#F5F3FF" },
  { icon: MapPin, label: "2 Locations", desc: "Conveniently located at VV Puram and Ullal Main Road in Bengaluru.", color: "#16A34A", bg: "#F0FDF4" },
  { icon: Users, label: "30+ Years", desc: "Decades of experience serving furniture manufacturers and upholstery professionals.", color: "#2563EB", bg: "#EFF6FF" },
];

export function About() {
  useEffect(() => initReveal(), []);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="section-tag fade-up">About Us</div>
            <h2 className="fade-up d1 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              Bengaluru's Trusted<br/>
              <span className="grad-text">Sofa Hardware</span> Partner
            </h2>
            <p className="fade-up d2 text-gray-500 leading-relaxed mb-4">
              Dharamdas Trading Company — also known as Dharamdas Fancy Centre — is a Bengaluru-based manufacturer, stockist, and dealer of sofa hardware, accessories, and foam. With over 30 years in the industry, we've become the go-to supplier for furniture manufacturers, upholsterers, and interior designers across India.
            </p>
            <p className="fade-up d3 text-gray-500 leading-relaxed mb-8">
              Our 500+ product range covers everything from recliner mechanisms and fancy legs to staple pins, springs, threads, tools, and foam — all under one roof across our two Bengaluru stores.
            </p>
            <div className="fade-up d4 flex gap-4">
              <Link href="/products" className="btn-primary text-sm">
                Our Products <ArrowRight size={15}/>
              </Link>
              <Link href="/contact" className="btn-outline text-sm">
                Visit Us
              </Link>
            </div>
          </div>

          {/* Highlights grid */}
          <div className="grid grid-cols-2 gap-4">
            {HIGHLIGHTS.map((h, i) => (
              <div key={h.label} className={`fade-up d${i+2} p-5 rounded-2xl border border-gray-100 card-lift bg-white shadow-sm`}>
                <div className="icon-box mb-3" style={{ background: h.bg }}>
                  <h.icon size={22} style={{ color: h.color }}/>
                </div>
                <div className="font-bold text-gray-900 text-sm mb-1">{h.label}</div>
                <p className="text-xs text-gray-500 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Specializations */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
          <div className="section-tag fade-up mb-6">What We Do</div>
          <h3 className="fade-up d1 text-2xl font-extrabold text-gray-900 mb-10">
            Manufacturer · Stockist · Dealer
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {SPECIALIZATIONS.map((s, i) => (
              <div key={s.label} className={`fade-up d${i+2} bg-white rounded-2xl p-6 border border-gray-100 shadow-sm`}>
                <div className="text-3xl mb-3">{s.icon}</div>
                <h4 className="font-extrabold text-gray-900 text-lg mb-3">{s.label}</h4>
                <ul className="space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-500">
                      <span className="text-[#E87C1E] mt-0.5 flex-shrink-0">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
