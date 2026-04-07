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
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [location]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(253,252,250,0.96)" : "rgba(253,252,250,0.70)",
          backdropFilter: "blur(20px)",
          borderBottom: scrolled ? "1px solid #EDE7DD" : "1px solid transparent",
          boxShadow: scrolled ? "0 1px 20px rgba(28,14,5,0.06)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105"
              style={{ background: "var(--dark-800)" }}
            >
              <span style={{ fontFamily: "var(--font-heading)", color: "var(--cream-50)", fontSize: 13, fontWeight: 700, letterSpacing: "0.05em" }}>DT</span>
            </div>
            <div style={{ lineHeight: 1.1 }}>
              <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 15, color: "var(--dark-800)", letterSpacing: "-0.01em" }}>Dharamdas</div>
              <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 9, color: "var(--terra-500)", letterSpacing: "0.18em", textTransform: "uppercase" }}>Trading Co.</div>
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {NAV.map((n) => {
              const active = n.href === "/" ? location === "/" : location.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 13.5,
                      fontWeight: 500,
                      padding: "8px 16px",
                      borderRadius: 100,
                      display: "block",
                      color: active ? "var(--terra-500)" : "var(--dark-700)",
                      background: active ? "#FBF0E8" : "transparent",
                      transition: "all 0.2s",
                      letterSpacing: "0.01em",
                    }}
                    className="hover:bg-[#F7F3EE]"
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="hidden lg:flex items-center gap-2 transition-colors"
              style={{ color: "var(--dark-700)", fontSize: 13, fontWeight: 600 }}
            >
              <Phone size={13} style={{ color: "var(--terra-500)" }} />
              {PHONE}
            </a>
            <Link href="/contact" className="hidden md:inline-flex btn btn-dark btn-sm">
              Get Quote
            </Link>
            <button
              className="md:hidden p-2 rounded-xl transition"
              style={{ color: "var(--dark-800)" }}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className="fixed inset-0 z-40 md:hidden pt-[68px]"
          style={{ background: "var(--cream-50)" }}
        >
          <ul className="px-5 py-4 space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="block px-5 py-3 rounded-2xl text-sm font-medium transition"
                  style={{
                    color: location === n.href ? "var(--terra-500)" : "var(--dark-800)",
                    background: location === n.href ? "#FBF0E8" : "transparent",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Link href="/contact" className="btn btn-dark w-full justify-center">Get Quote</Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}
