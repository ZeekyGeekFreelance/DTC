import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { BRAND } from "../data/site";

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

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (menuPanelRef.current?.contains(target) || menuButtonRef.current?.contains(target)) {
        return;
      }

      setMenuOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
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
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container-wide site-header__inner">
          <Link href="/" className="site-header__brand">
            <div className="site-header__brand-mark">DT</div>
            <div>
              <p className="site-header__brand-name">{BRAND.name}</p>
              <p className="site-header__brand-sub">{BRAND.supportLabel}</p>
            </div>
          </Link>

          <nav className="site-header__nav">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(location, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`site-header__nav-link${active ? " is-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="site-header__actions">
            <a href={BRAND.phoneHref} className="site-header__phone">
              <Phone size={14} />
              {BRAND.phone}
            </a>
            <Link href="/contact" className="button button-primary hidden md:inline-flex site-header__quote">
              Get a quote
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="site-header__menu"
              onClick={() => setMenuOpen((current) => !current)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="mobile-nav" onClick={() => setMenuOpen(false)}>
          <div
            ref={menuPanelRef}
            className="mobile-nav__panel surface-card"
            onClick={(event) => event.stopPropagation()}
          >
            <nav className="mobile-nav__list">
              {NAV_ITEMS.map((item) => {
                const active = isActivePath(location, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`mobile-nav__link${active ? " is-active" : ""}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <Link href="/contact" className="button button-primary w-full justify-center mt-4">
              Get a quote
            </Link>
            <a href={BRAND.phoneHref} className="button button-secondary w-full justify-center mt-4">
              <Phone size={15} />
              {BRAND.phone}
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}

