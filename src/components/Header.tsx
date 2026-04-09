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
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? "border-b border-[color:var(--border)] bg-[rgba(248,241,231,0.82)] shadow-[0_10px_34px_rgba(30,19,9,0.06)] backdrop-blur-[18px]"
            : ""
        }`.trim()}
      >
        <div className={`${ui.containerWide} flex min-h-[5.75rem] items-center justify-between gap-6`}>
          <Link href="/" className="flex min-w-0 items-center gap-[0.95rem]">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--surface-dark)] font-display text-[1.2rem] text-white">
              DT
            </div>
            <div>
              <p className="m-0 truncate whitespace-nowrap font-display text-[1.2rem]">
                {BRAND.name}
              </p>
              <p className="m-0 mt-[0.2rem] truncate whitespace-nowrap text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-[color:var(--accent)]">
                {BRAND.supportLabel}
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-[0.45rem] max-[780px]:hidden">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(location, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-[0.72rem] text-[0.92rem] font-bold transition-[background-color,color,transform] duration-200 ${
                    active
                      ? "bg-[rgba(191,98,44,0.1)] text-[color:var(--accent)]"
                      : "text-[color:var(--text-soft)] hover:-translate-y-px hover:bg-[rgba(191,98,44,0.1)] hover:text-[color:var(--accent)]"
                  }`.trim()}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-2 text-[0.88rem] font-bold text-[color:var(--text-soft)] max-[780px]:hidden"
            >
              <Phone size={14} />
              {BRAND.phone}
            </a>
            <Link
              href="/contact"
              className={`${ui.buttonBase} ${ui.buttonPrimary} hidden md:inline-flex max-[780px]:hidden`}
            >
              Get a quote
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-[color:var(--border)] bg-white/80 max-[780px]:inline-flex"
              onClick={() => setMenuOpen((current) => !current)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          className="fixed inset-0 z-40 bg-[rgba(18,12,8,0.34)]"
          onClick={() => setMenuOpen(false)}
        >
          <div
            ref={menuPanelRef}
            className={`${ui.surfaceCard} absolute inset-x-4 top-[5.7rem] p-4`}
            onClick={(event) => event.stopPropagation()}
          >
            <nav className="flex flex-col items-stretch gap-[0.35rem]">
              {NAV_ITEMS.map((item) => {
                const active = isActivePath(location, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-2xl px-4 py-[0.95rem] font-bold transition-colors ${
                      active
                        ? "bg-[rgba(191,98,44,0.08)] text-[color:var(--accent)]"
                        : "hover:bg-[rgba(191,98,44,0.06)]"
                    }`.trim()}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <Link href="/contact" className={`${ui.buttonBase} ${ui.buttonPrimary} mt-4 w-full justify-center`}>
              Get a quote
            </Link>
            <a
              href={BRAND.phoneHref}
              className={`${ui.buttonBase} ${ui.buttonSecondary} mt-4 w-full justify-center`}
            >
              <Phone size={15} />
              {BRAND.phone}
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}

