import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { PHONE } from "@/lib/data";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-white/96 backdrop-blur-lg shadow-sm border-b border-gray-100" : "bg-white/80 backdrop-blur-sm"
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg grad-bg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <span className="text-white font-extrabold text-sm tracking-tight">DT</span>
          </div>
          <div className="leading-tight">
            <div className="font-bold text-gray-900 text-[15px] leading-none">Dharamdas</div>
            <div className="text-[10px] text-[#E87C1E] font-semibold tracking-widest uppercase leading-tight">Trading Co.</div>
          </div>
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {NAV.map((n) => {
            const active = n.href === "/" ? location === "/" : location.startsWith(n.href);
            return (
              <li key={n.href}>
                <Link href={n.href} className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors block ${
                  active ? "text-[#E87C1E] bg-orange-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}>{n.label}</Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a href={`tel:${PHONE.replace(/\s/g,"")}`} className="hidden lg:flex items-center gap-2 text-sm font-semibold text-[#E87C1E] hover:text-orange-700 transition-colors">
            <Phone size={15}/>{PHONE}
          </a>
          <Link href="/contact" className="hidden md:inline-flex btn-primary text-xs py-2 px-4">Get Quote</Link>
          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition" onClick={()=>setOpen(!open)}>
            {open ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-lg">
          <ul className="px-4 py-3 space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  location===n.href ? "bg-orange-50 text-[#E87C1E]" : "text-gray-600 hover:bg-gray-50"
                }`}>{n.label}</Link>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/contact" className="btn-primary w-full justify-center text-sm">Get Quote</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
