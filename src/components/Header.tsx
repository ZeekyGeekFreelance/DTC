import { Menu, Phone, X } from "lucide-react";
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

  useEffect(() => setOpen(false), [location]);

  return (
    <header className="hdr">
      <div className={`${ui.containerWide} hdr-in`}>
        <Link href="/" className="flex items-center gap-3">
          <span className="logo-mark">DT</span>
          <span className="leading-none">
            <b className="block text-[1.02rem] tracking-[0.04em]">DTC</b>
            <small className="text-[0.6rem] uppercase tracking-[0.18em] text-[var(--text-faint)] max-[420px]:hidden">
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
            className="hamb"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="m-menu" aria-label="Mobile navigation">
          {copy.headerNavItems.map((n) => (
            <Link key={n.href} href={n.href} className={isOn(location, n.href) ? "on" : ""}>
              {n.label}
            </Link>
          ))}
          <a href={brand.phoneHref} className="flex items-center gap-2 py-2 text-[0.86rem] font-medium text-[var(--text-soft)]">
            <Phone size={14} /> {brand.phone}
          </a>
          <Link href="/contact" className="btn-gold mt-2 w-full justify-center">
            {copy.headerCtaLabel}
          </Link>
        </nav>
      )}
    </header>
  );
}
