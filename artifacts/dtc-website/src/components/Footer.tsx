import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import { PHONE, EMAIL, STORES, BRANDS } from "@/lib/data";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer style={{ background: "var(--dark-800)", color: "var(--cream-200)" }}>
      {/* Top */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand */}
        <div className="md:col-span-4">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--terra-500)" }}>
              <span style={{ fontFamily: "var(--font-heading)", color: "#fff", fontSize: 14, fontWeight: 700 }}>DT</span>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-heading)", color: "var(--cream-50)", fontSize: 16, fontWeight: 700 }}>Dharamdas Trading Company</div>
              <div style={{ fontSize: 10, color: "var(--terra-400)", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>Dharamdas Fancy Centre</div>
            </div>
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.7, color: "var(--cream-400)", maxWidth: 300 }}>
            Bengaluru's trusted one-stop source for sofa hardware, recliner components, fancy legs, springs, tools and foam since decades.
          </p>
          <div className="flex gap-2 mt-6">
            {[
              { l: "FB", url: "#" },
              { l: "IG", url: "#" },
              { l: "WA", url: `https://wa.me/919900000278` },
            ].map((s) => (
              <a key={s.l} href={s.url} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
                style={{ background: "rgba(255,255,255,0.06)", color: "var(--cream-300)", fontSize: 11, fontWeight: 700 }}>
                {s.l}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="md:col-span-2">
          <h5 style={{ fontFamily: "var(--font-heading)", color: "var(--cream-100)", fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Navigation</h5>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((n) => (
              <li key={n.href}>
                <Link href={n.href} style={{ fontSize: 13, color: "var(--cream-400)" }}
                  className="hover:text-[#F7F3EE] transition-colors">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Stores */}
        <div className="md:col-span-3">
          <h5 style={{ fontFamily: "var(--font-heading)", color: "var(--cream-100)", fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Our Stores</h5>
          <div className="space-y-5">
            {STORES.map((s) => (
              <div key={s.name}>
                <div style={{ fontSize: 11, color: "var(--terra-400)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{s.name}</div>
                <p style={{ fontSize: 12.5, color: "var(--cream-400)", lineHeight: 1.6 }}>{s.address}<br/>{s.city}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h5 style={{ fontFamily: "var(--font-heading)", color: "var(--cream-100)", fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Contact</h5>
          <ul className="space-y-3 mb-6">
            <li>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#F7F3EE]"
                style={{ fontSize: 13, color: "var(--cream-400)" }}>
                <Phone size={13} style={{ color: "var(--terra-400)" }} />{PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#F7F3EE]"
                style={{ fontSize: 13, color: "var(--cream-400)" }}>
                <Mail size={13} style={{ color: "var(--terra-400)" }} />{EMAIL}
              </a>
            </li>
          </ul>
          <Link href="/contact" className="btn btn-terra btn-sm">Send Enquiry</Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p style={{ fontSize: 12, color: "var(--cream-500)" }}>© {new Date().getFullYear()} Dharamdas Trading Company. All rights reserved.</p>
          <p style={{ fontSize: 12, color: "var(--cream-500)" }}>VV Puram & Ullal Main Road, Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
