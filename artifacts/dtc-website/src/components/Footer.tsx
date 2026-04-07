import { Link } from "wouter";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { PHONE, EMAIL, STORES, BRANDS } from "@/lib/data";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* Top band */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl grad-bg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-extrabold text-sm">DT</span>
              </div>
              <div>
                <div className="text-white font-bold text-[15px] leading-none">Dharamdas</div>
                <div className="text-[10px] text-[#E87C1E] font-semibold tracking-widest uppercase">Trading Co.</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Bengaluru's trusted source for sofa hardware, recliner components, fancy legs, springs, tools and foam since decades.
            </p>
            <div className="flex gap-3 mt-5">
              {["Fb", "In", "Wh"].map((s) => (
                <div key={s} className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center cursor-pointer transition-colors text-xs font-bold text-gray-400 hover:text-white">{s}</div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-sm text-gray-500 hover:text-[#E87C1E] transition-colors flex items-center gap-2 group">
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity"/>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Stores</h4>
            <div className="space-y-4">
              {STORES.map((s) => (
                <div key={s.name}>
                  <div className="text-xs text-[#E87C1E] font-semibold mb-1">{s.name}</div>
                  <p className="text-xs text-gray-500 leading-relaxed">{s.address}, {s.city}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${PHONE.replace(/\s/g,"")}`} className="flex items-center gap-2.5 text-sm text-gray-500 hover:text-[#E87C1E] transition-colors">
                  <Phone size={14}/>{PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-2.5 text-sm text-gray-500 hover:text-[#E87C1E] transition-colors">
                  <Mail size={14}/>{EMAIL}
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <Link href="/contact" className="btn-primary text-xs py-2.5 px-5">
                Send Enquiry
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-gray-600">© {new Date().getFullYear()} Dharamdas Trading Company. All rights reserved.</p>
        <p className="text-xs text-gray-700">Dharamdas Fancy Centre · VV Puram & Ullal Main Road, Bengaluru</p>
      </div>
    </footer>
  );
}
