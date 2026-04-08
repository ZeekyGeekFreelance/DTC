import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";
import { BRAND, BRANDS, STORES } from "../data/site";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="footer-shell surface-dark">
      <div className="container-wide footer-shell__inner">
        <div className="footer-grid">
          <div className="footer-lead">
            <p className="footer-kicker">Dharamdas Fancy Centre</p>
            <h2>{BRAND.name}</h2>
            <p>{BRAND.intro}</p>
            <div className="footer-brand-list">
              {BRANDS.slice(0, 6).map((brand) => (
                <span key={brand} className="chip footer-chip">
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3>Navigate</h3>
            <div className="footer-link-list">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3>Stores</h3>
            <div className="footer-store-list">
              {STORES.map((store) => (
                <article key={store.name}>
                  <strong>{store.name}</strong>
                  <a href={store.mapsUrl} target="_blank" rel="noreferrer">
                    <p>{store.address}</p>
                    <p>{store.city}</p>
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3>Contact</h3>
            <div className="footer-contact-list">
              <a href={BRAND.phoneHref}>
                <Phone size={16} />
                <span>{BRAND.phone}</span>
              </a>
              <a href={BRAND.emailHref}>
                <Mail size={16} />
                <span>{BRAND.email}</span>
              </a>
              <div>
                <MapPin size={16} />
                <span>{BRAND.city}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright {new Date().getFullYear()} {BRAND.name}</p>
          <p>Stocked sofa hardware, trims, and workshop materials from Bengaluru.</p>
        </div>
      </div>
    </footer>
  );
}
