import { Mail, MapPin, Phone } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "wouter";
import { BRAND, BRANDS, STORES } from "../data/site";
import { ui } from "../lib/ui";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-8 max-[780px]:mt-0" style={{ backgroundColor: "#0f172a", color: "#ffffff" }}>
      <div className={`${ui.containerWide} py-16 max-[780px]:py-12`}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.87fr))] max-[1100px]:grid-cols-1 max-[1100px]:gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-display text-[1rem] font-bold text-white"
                style={{ backgroundColor: "#c8922a" }}
              >
                DT
              </div>
              <p className="m-0 font-display text-[1.2rem]" style={{ color: "#ffffff" }}>{BRAND.name}</p>
            </div>
            <p className="m-0 mt-5 text-[0.92rem] leading-[1.8]" style={{ color: "rgba(255,255,255,0.65)" }}>
              {BRAND.intro}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {BRANDS.slice(0, 6).map((brand) => (
                <span
                  key={brand}
                  className="inline-flex items-center rounded-md px-3 py-[0.35rem] text-[0.72rem] font-medium"
                  style={{
                    border: "1px solid rgba(255,255,255,0.15)",
                    backgroundColor: "rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.65)",
                  }}
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h3 className="m-0 text-[0.7rem] font-bold uppercase tracking-[0.15em]" style={{ color: "rgba(255,255,255,0.5)" }}>
              Navigate
            </h3>
            <div className="mt-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex w-fit py-[0.45rem] text-[0.92rem] font-medium transition-colors duration-150"
                  style={{ color: "rgba(255,255,255,0.72)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#ffffff")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.72)")}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Stores */}
          <div>
            <h3 className="m-0 text-[0.7rem] font-bold uppercase tracking-[0.15em]" style={{ color: "rgba(255,255,255,0.5)" }}>
              Stores
            </h3>
            <div className="mt-4 grid gap-5">
              {STORES.map((store) => (
                <article key={store.name}>
                  <strong className="block text-[0.88rem] font-semibold" style={{ color: "#ffffff" }}>
                    {store.name}
                  </strong>
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-[0.85rem] leading-[1.7] transition-colors duration-150"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#ffffff")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)")}
                  >
                    <p className="m-0">{store.address}</p>
                    <p className="m-0">{store.city}</p>
                  </a>
                </article>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="m-0 text-[0.7rem] font-bold uppercase tracking-[0.15em]" style={{ color: "rgba(255,255,255,0.5)" }}>
              Contact
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-3 text-[0.92rem] font-medium transition-colors duration-150"
                style={{ color: "rgba(255,255,255,0.72)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#ffffff")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.72)")}
              >
                <Phone size={15} className="shrink-0" style={{ color: "#c8922a" } as CSSProperties} />
                {BRAND.phone}
              </a>
              <a
                href={BRAND.emailHref}
                className="inline-flex items-center gap-3 text-[0.92rem] font-medium transition-colors duration-150"
                style={{ color: "rgba(255,255,255,0.72)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#ffffff")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.72)")}
              >
                <Mail size={15} className="shrink-0" style={{ color: "#c8922a" } as CSSProperties} />
                {BRAND.email}
              </a>
              <div className="inline-flex items-center gap-3 text-[0.92rem] font-medium" style={{ color: "rgba(255,255,255,0.72)" }}>
                <MapPin size={15} className="shrink-0" style={{ color: "#c8922a" } as CSSProperties} />
                {BRAND.city}
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-12 flex items-center justify-between gap-4 pt-6 text-[0.82rem] max-[780px]:flex-col max-[780px]:items-start"
          style={{ borderTop: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.45)" }}
        >
          <p className="m-0">© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p className="m-0">Sofa hardware, trims, and workshop materials | Bengaluru.</p>
        </div>
      </div>
    </footer>
  );
}
