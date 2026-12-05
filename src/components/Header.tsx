import { ArrowRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useSiteContent } from "../cms/SiteContentProvider";
import { ui } from "../lib/ui";

const isOn = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

export function Header() {
  const { content } = useSiteContent();
  const { brand, copy } = content;
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const [overDarkHero, setOverDarkHero] = useState(() => location === "/");

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    if (location !== "/") {
      setOverDarkHero(false);
      return;
    }
    const update = () => {
      const hero = document.querySelector<HTMLElement>(".l26-story");
      if (!hero) {
        setOverDarkHero(false);
        return;
      }
      const rect = hero.getBoundingClientRect();
      setOverDarkHero(rect.bottom > 72);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [location]);

  useEffect(() => {
    if (!open) return;
    const scrollY = window.scrollY;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyWidth = document.body.style.width;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.width = prevBodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  return (
    <>
      <header className={`hdr ${overDarkHero && !open ? "hdr--hero" : ""}`.trim()}>
        <div className={`${ui.containerWide} hdr-in`}>
          <Link href="/" className="flex items-center gap-3">
            {brand.logoUrl ? (
              <img
                src={brand.logoUrl}
                alt={brand.name}
                className="h-10 w-auto max-w-[7rem] object-contain mix-blend-multiply"
              />
            ) : (
              <span className="logo-mark">DT</span>
            )}
            <span className="leading-none">
              <b className="block text-[1.02rem] tracking-[0.04em]">DTC</b>
              <small className="mt-0.5 block text-[0.56rem] uppercase tracking-[0.15em] text-[var(--text-faint)] sm:text-[0.6rem]">
                {brand.name}
              </small>
            </span>
          </Link>

          <nav className="nav max-[900px]:hidden" aria-label="Main navigation">
            {copy.headerNavItems.map((n) => (
              <Link key={n.href} href={n.href} className={isOn(location, n.href) ? "on" : ""}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="pill-group">
              <a href={brand.phoneHref} className="pill-secondary max-[1080px]:hidden">
                <Phone size={13} /> {brand.phone}
              </a>
              <Link href="/contact" className="pill-primary">
                {copy.headerCtaLabel}
              </Link>
            </div>
            <button
              type="button"
              className="hamb rounded-full p-2 focus:outline-none"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Curved-edge mobile navigation sheet over full-screen dimmed backdrop */}
      {open && (
        <div
          className="nav-backdrop fixed inset-0 z-[80] bg-[rgba(18,30,19,0.5)] backdrop-blur-xs min-[901px]:hidden"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="nav-panel overflow-hidden rounded-b-[2rem] border-b border-[var(--border)] bg-[var(--cream)] shadow-[0_24px_56px_rgba(18,30,19,0.28)]"
          >
            {/* Sheet Header */}
            <div className="flex min-h-[4.5rem] items-center justify-between border-b border-[var(--border)] px-5">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
                {brand.logoUrl ? (
                  <img
                    src={brand.logoUrl}
                    alt={brand.name}
                    className="h-10 w-auto max-w-[7rem] object-contain mix-blend-multiply"
                  />
                ) : (
                  <span className="logo-mark">DT</span>
                )}
                <span className="leading-none">
                  <b className="block text-[1.02rem] tracking-[0.04em] text-[var(--forest-deep)]">DTC</b>
                  <small className="mt-0.5 block text-[0.56rem] uppercase tracking-[0.15em] text-[var(--text-faint)]">
                    {brand.name}
                  </small>
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--forest-deep)] focus:outline-none"
              >
                <X size={18} />
              </button>
            </div>

            {/* Links */}
            <nav className="divide-y divide-[var(--border)] px-6 py-2">
              {copy.headerNavItems.map((n, idx) => {
                const active = isOn(location, n.href);
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-3.5 text-[1rem] transition-colors ${
                      active
                        ? "font-semibold text-[var(--forest-deep)]"
                        : "font-medium text-[var(--text-soft)] hover:text-[var(--forest-deep)]"
                    }`}
                  >
                    <span className="flex items-center gap-3.5">
                      <span className="font-mono text-[0.72rem] font-semibold text-[var(--accent-dark)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{n.label}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      {active && <span className="h-2 w-2 rounded-full bg-[var(--gold)]" />}
                      <ArrowRight size={15} className={active ? "text-[var(--forest-deep)]" : "text-[var(--text-faint)]"} />
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Curved Bottom Trade Action Bar */}
            <div className="border-t border-[var(--border)] bg-[var(--surface)] px-6 pb-6 pt-4">
              <div className="mb-3.5 flex items-center justify-between text-[0.84rem]">
                <a href={brand.phoneHref} className="inline-flex items-center gap-2 font-semibold text-[var(--forest-deep)]">
                  <Phone size={14} className="text-[var(--accent-dark)]" /> {brand.phone}
                </a>
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--forest)]"
                >
                  <MessageCircle size={14} className="text-[var(--accent-dark)]" /> WhatsApp
                </a>
              </div>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn-gold w-full justify-center"
              >
                {copy.headerCtaLabel} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
