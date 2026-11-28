import { ArrowRight, MessageCircle, Wrench } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { useSiteContent } from "../cms/SiteContentProvider";
import { partPhoto } from "../lib/media";
import { ui } from "../lib/ui";

const HOTSPOTS = [
  {
    id: "pivot",
    x: 34,
    y: 48,
    label: "Push-back pivot",
    spec: "Heavy-gauge cold-rolled steel · smooth tension recline",
  },
  {
    id: "wall-hugger",
    x: 68,
    y: 56,
    label: "Wall-hugger arm",
    spec: "Zero-clearance linkage · ideal for compact living rooms",
  },
  {
    id: "motor",
    x: 52,
    y: 79,
    label: "Brass base & 24V motor",
    spec: "Tapered brass legs + quiet dual-actuator drive",
  },
];

export function Hero() {
  const { content } = useSiteContent();
  const { brand } = content;
  const photo = partPhoto("recliners");
  const [openSpot, setOpenSpot] = useState<string | null>(null);

  return (
    <section className="hero dot-grid-cream">
      <div className={`${ui.containerWide} hero-grid`}>
        <div className="hero-copy">
          <h1 className="hero-h hero-heading">
            Parts that <br />
            build <span className="text-[var(--accent-dark)]">lasting</span> <br />
            furniture.
          </h1>

          <p className="hero-body m-0 mt-5 max-w-[28rem] text-[1rem] leading-[1.75] text-[var(--text-soft)]">
            Recliner mechanisms, legs, springs, staples and trims for sofa makers and upholsterers. In stock at {brand.name}, Bengaluru.
          </p>

          <div className="hero-cta mt-8">
            <div className="pill-group">
              <Link href="/products" className="pill-primary">
                Show products <ArrowRight size={14} />
              </Link>
              <a href={brand.whatsappHref} target="_blank" rel="noreferrer" className="pill-secondary">
                Ask on WhatsApp
              </a>
            </div>
          </div>

          <span className="scroll-cue" aria-hidden="true" />
        </div>

        <div className="blob-wrap">
          <span className="orbit" aria-hidden="true" />
          <div className="blob" />

          <div className="bubble">
            <span className="bubble-ico">
              <Wrench size={15} />
            </span>
            <span>
              “Right part, same day.”
              <small>VV Puram &amp; Ullal Stock</small>
            </span>
          </div>

          {photo && <img className="hero-photo" src={photo} alt="Emerald velvet recliner with brushed brass mechanism" decoding="async" />}

          {HOTSPOTS.map((h) => {
            const isOpen = openSpot === h.id;
            const waUrl = `https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(`Hello, I want details on ${h.label}.`)}`;
            return (
              <button
                key={h.id}
                type="button"
                className={`hot ${isOpen ? "is-open" : ""}`}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                aria-label={h.label}
                aria-expanded={isOpen}
                onClick={() => setOpenSpot(isOpen ? null : h.id)}
              >
                +
                <div className="hot-popover" onClick={(e) => e.stopPropagation()}>
                  <strong className="block text-[0.76rem] font-bold uppercase tracking-[0.06em] text-[var(--forest)]">
                    {h.label}
                  </strong>
                  <span className="mt-1 block text-[0.72rem] font-normal leading-[1.45] text-[var(--text-soft)]">
                    {h.spec}
                  </span>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-[var(--forest)] underline decoration-[var(--gold)] underline-offset-2"
                  >
                    <MessageCircle size={12} /> Enquire part
                  </a>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
