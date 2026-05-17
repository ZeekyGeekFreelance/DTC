import { Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { useSiteContent } from "../cms/SiteContentProvider";
import { ui } from "../lib/ui";

function isActivePath(currentPath: string, href: string) {
  return href === "/" ? currentPath === "/" : currentPath.startsWith(href);
}

export function Header() {
  const { content } = useSiteContent();
  const { brand, copy } = content;
  const navItems = copy.headerNavItems;

  const [menuOpen, setMenuOpen] = useState(false);
  const [closing, setClosing] = useState(false);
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

  // Close on route change
  useEffect(() => { closeMenu(); }, [location]);

  function closeMenu() {
    if (!menuOpen) return;
    setClosing(true);
    setTimeout(() => {
      setMenuOpen(false);
      setClosing(false);
    }, 180);
  }

  function toggleMenu() {
    if (menuOpen) {
      closeMenu();
    } else {
      setMenuOpen(true);
      setClosing(false);
    }
  }

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (menuPanelRef.current?.contains(target) || menuButtonRef.current?.contains(target)) return;
      closeMenu();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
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
        className={`fixed inset-x-0 top-0 z-50 transition-[box-shadow] duration-300 ${
          scrolled ? "shadow-[0_2px_24px_rgba(0,0,0,0.45)]" : ""
        }`.trim()}
      >
        <div className={`${ui.containerWide} flex min-h-[5rem] items-center justify-between gap-3`}>

          {/* ── Logo ─────────────────────────────────────────────── */}
          <Link href="/" className="flex min-w-0 flex-1 items-center gap-3 max-[780px]:flex-none">
            {brand.logoUrl ? (
              <img
                src={brand.logoUrl}
                alt={brand.name}
                className="h-10 w-auto max-w-[9rem] shrink-0 object-contain"
              />
            ) : (
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-display text-[1rem] font-bold text-white"
                style={{ backgroundColor: "#c8922a" }}
              >
                DT
              </div>
            )}
            <div className="min-w-0">
              <p
                className="m-0 font-display leading-tight"
                style={{
                  color: "#ffffff",
                  fontSize: "clamp(0.98rem, 2.5vw, 1.15rem)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {brand.name}
              </p>
              <p
                className="m-0 text-[0.62rem] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "rgba(255,255,255,0.5)", whiteSpace: "nowrap" }}
              >
                {brand.supportLabel}
              </p>
            </div>
          </Link>

          {/* ── Desktop nav ───────────────────────────────────────── */}
          <nav className="flex items-center gap-0.5 max-[780px]:hidden">
            {navItems.map((item) => {
              const active = isActivePath(location, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-[0.85rem] py-[0.55rem] text-[0.85rem] font-medium transition-[background-color,color] duration-150"
                  style={{
                    color: active ? "#ffffff" : "rgba(255,255,255,0.72)",
                    backgroundColor: active ? "rgba(255,255,255,0.11)" : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#ffffff";
                    (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.11)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActivePath(location, item.href)) {
                      (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.72)";
                      (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                    }
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* ── Desktop right ─────────────────────────────────────── */}
          <div className="flex shrink-0 items-center gap-3 max-[780px]:hidden">
            <a
              href={brand.phoneHref}
              className="flex items-center gap-2 text-[0.82rem] font-medium transition-colors duration-150"
              style={{ color: "rgba(255,255,255,0.72)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#ffffff")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.72)")}
            >
              <Phone size={13} />
              {brand.phone}
            </a>
            <Link href="/contact" className={`${ui.buttonBase} ${ui.buttonPrimary}`}>
              {copy.headerCtaLabel}
            </Link>
          </div>

          {/* ── Hamburger ─────────────────────────────────────────── */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={`hidden h-10 w-10 shrink-0 flex-col items-center justify-center gap-0 rounded-lg max-[780px]:flex ${menuOpen ? "hamburger-open" : ""}`}
            style={{ border: "1px solid rgba(255,255,255,0.2)" }}
            onClick={toggleMenu}
          >
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>
        </div>
      </header>

      {/* ── Mobile menu ───────────────────────────────────────────── */}
      {menuOpen && (
        <div
          className={`nav-backdrop fixed inset-0 z-40 ${closing ? "closing" : ""}`}
          style={{ backgroundColor: "rgba(0,0,0,0.52)" }}
          onClick={closeMenu}
        >
          <div
            ref={menuPanelRef}
            className={`nav-panel absolute inset-x-3 top-[5.25rem] overflow-hidden rounded-2xl ${closing ? "closing" : ""}`}
            style={{
              backgroundColor: "#ffffff",
              boxShadow: "0 4px 6px rgba(0,0,0,0.07), 0 20px 48px rgba(0,0,0,0.18)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Nav links */}
            <nav className="p-2">
              {navItems.map((item, i) => {
                const active = isActivePath(location, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="nav-item-animated flex items-center justify-between rounded-xl px-4 py-3 text-[0.95rem] font-semibold transition-colors duration-100"
                    style={{
                      animationDelay: `${i * 40}ms`,
                      backgroundColor: active ? "#fef3c7" : "transparent",
                      color: active ? "#a0721e" : "#111827",
                    }}
                    onMouseEnter={(e) => {
                      if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = "#f9fafb";
                    }}
                    onMouseLeave={(e) => {
                      if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                    }}
                  >
                    {item.label}
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: "#c8922a" }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Divider */}
            <div style={{ height: "1px", backgroundColor: "#f3f4f6", margin: "0 1rem" }} />

            {/* CTAs */}
            <div className="grid gap-2 p-3">
              <Link
                href="/contact"
                className={`${ui.buttonBase} ${ui.buttonPrimary} w-full justify-center`}
              >
                {copy.headerCtaLabel}
              </Link>
              <a
                href={brand.phoneHref}
                className={`${ui.buttonBase} ${ui.buttonSecondary} w-full justify-center`}
              >
                <Phone size={14} />
                {brand.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
