import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { BRAND } from "../data/site";
import { ui } from "../lib/ui";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function isActivePath(currentPath: string, href: string) {
  return href === "/" ? currentPath === "/" : currentPath.startsWith(href);
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuPanelRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (menuPanelRef.current?.contains(target) || menuButtonRef.current?.contains(target)) return;
      setMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{ backgroundColor: "#0f172a" }}
        className={`fixed inset-x-0 top-0 z-50 transition-[box-shadow] duration-200 ${
          scrolled ? "shadow-[0_2px_20px_rgba(0,0,0,0.4)]" : ""
        }`.trim()}
      >
        <div className={`${ui.containerWide} flex min-h-[5rem] items-center justify-between gap-6`}>
          {/* Logo */}
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-display text-[1rem] font-bold text-white"
              style={{ backgroundColor: "#c8922a" }}
            >
              DT
            </div>
            <div className="min-w-0">
              <p className="m-0 truncate whitespace-nowrap font-display text-[1.15rem] leading-tight" style={{ color: "#ffffff" }}>
                {BRAND.name}
              </p>
              <p className="m-0 truncate whitespace-nowrap text-[0.65rem] font-semibold uppercase tracking-[0.18em]" style={{ color: "rgba(255,255,255,0.55)" }}>
                {BRAND.supportLabel}
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="flex items-center gap-1 max-[780px]:hidden">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(location, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-[0.9rem] py-[0.6rem] text-[0.88rem] font-semibold transition-[background-color,color] duration-150"
                  style={{
                    color: active ? "#ffffff" : "rgba(255,255,255,0.75)",
                    backgroundColor: active ? "rgba(255,255,255,0.12)" : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#ffffff";
                    (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActivePath(location, item.href)) {
                      (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.75)";
                      (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                    }
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-2 text-[0.85rem] font-medium transition-colors duration-150 max-[780px]:hidden"
              style={{ color: "rgba(255,255,255,0.75)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#ffffff")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.75)")}
            >
              <Phone size={14} />
              {BRAND.phone}
            </a>
            <Link
              href="/contact"
              className={`${ui.buttonBase} ${ui.buttonPrimary} max-[780px]:hidden`}
            >
              Get a quote
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="hidden h-10 w-10 items-center justify-center rounded-lg max-[780px]:inline-flex"
              style={{ border: "1px solid rgba(255,255,255,0.25)", color: "#ffffff" }}
              onClick={() => setMenuOpen((current) => !current)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen ? (
        <div
          className="fixed inset-0 z-40"
          style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
          onClick={() => setMenuOpen(false)}
        >
          <div
            ref={menuPanelRef}
            className="absolute inset-x-4 top-[5rem] rounded-xl p-4"
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e5e7eb",
              boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <nav className="flex flex-col items-stretch gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isActivePath(location, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg px-4 py-[0.85rem] text-[0.95rem] font-semibold transition-colors"
                    style={{
                      backgroundColor: active ? "#fef3c7" : "transparent",
                      color: active ? "#a0721e" : "#111827",
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-3 grid gap-2">
              <Link href="/contact" className={`${ui.buttonBase} ${ui.buttonPrimary} w-full justify-center`}>
                Get a quote
              </Link>
              <a
                href={BRAND.phoneHref}
                className={`${ui.buttonBase} ${ui.buttonSecondary} w-full justify-center`}
              >
                <Phone size={15} />
                {BRAND.phone}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
