import { Mail, MapPin, Phone } from "lucide-react";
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
    <footer className={`${ui.surfaceDark} mt-8 py-8 max-[780px]:mt-0`}>
      <div className={`${ui.containerWide}`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_repeat(3,minmax(0,0.75fr))] max-[1100px]:grid-cols-1">
          <div>
            <p className="m-0 text-[0.8rem] font-extrabold uppercase tracking-[0.18em] text-[rgba(255,255,255,0.58)]">
              Dharamdas Fancy Centre
            </p>
            <h2 className="m-0 mt-3 font-display text-[clamp(2.2rem,3vw,3.4rem)]">
              {BRAND.name}
            </h2>
            <p className="m-0 mt-4 leading-8 text-[rgba(255,242,230,0.76)]">{BRAND.intro}</p>
            <div className="mt-5 flex flex-wrap gap-[0.7rem]">
              {BRANDS.slice(0, 6).map((brand) => (
                <span
                  key={brand}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-[0.82rem] py-[0.48rem] text-[0.74rem] font-bold tracking-[0.04em] text-[rgba(255,255,255,0.74)]"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="m-0 font-display text-[1.55rem]">Navigate</h3>
            <div className="mt-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex w-fit transform-gpu items-start gap-[0.55rem] py-[0.48rem] text-[0.92rem] font-bold text-[rgba(255,242,230,0.76)] [will-change:transform] transition-[color,transform] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:translate-x-[4px] hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="m-0 font-display text-[1.55rem]">Stores</h3>
            <div className="mt-4 grid gap-4">
              {STORES.map((store) => (
                <article key={store.name}>
                  <strong className="mb-1 block text-[rgba(255,242,230,0.76)]">• {store.name}</strong>
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block transform-gpu text-[rgba(255,242,230,0.76)] [will-change:transform] transition-[color,transform] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:translate-x-[4px] hover:text-white"
                  >
                    <p className="m-0">{store.address}</p>
                    <p className="m-0 mt-1">{store.city}</p>
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="m-0 font-display text-[1.55rem]">Contact</h3>
            <div className="mt-4 flex flex-col gap-[0.55rem]">
              <a
                href={BRAND.phoneHref}
                className="inline-flex transform-gpu items-start gap-[0.55rem] text-[0.92rem] font-bold text-[rgba(255,242,230,0.76)] [will-change:transform] transition-[color,transform] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:translate-x-[4px] hover:text-white"
              >
                <Phone size={16} />
                <span>{BRAND.phone}</span>
              </a>
              <a
                href={BRAND.emailHref}
                className="inline-flex transform-gpu items-start gap-[0.55rem] text-[0.92rem] font-bold text-[rgba(255,242,230,0.76)] [will-change:transform] transition-[color,transform] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:translate-x-[4px] hover:text-white"
              >
                <Mail size={16} />
                <span>{BRAND.email}</span>
              </a>
              <div className="inline-flex items-start gap-[0.55rem] text-[0.92rem] font-bold text-[rgba(255,242,230,0.76)]">
                <MapPin size={16} />
                <span>{BRAND.city}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-[0.86rem] text-[rgba(255,242,230,0.58)] max-[780px]:flex-col max-[780px]:items-start">
          <p>Copyright {new Date().getFullYear()} {BRAND.name}</p>
          <p>Stocked sofa hardware, trims, and workshop materials from Bengaluru.</p>
        </div>
      </div>
    </footer>
  );
}
