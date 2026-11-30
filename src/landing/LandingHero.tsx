import { ArrowDown, ArrowRight } from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { useSiteContent } from "../cms/SiteContentProvider";
import { AmbientBackdrop } from "./AmbientBackdrop";
import "./landing.css";

const SofaScene = lazy(() => import("./SofaScene").then((m) => ({ default: m.SofaScene })));

// scroll-progress boundaries for each chapter of the story
const CH = [0, 0.1, 0.22, 0.33, 0.44, 0.55, 0.66, 0.77, 0.88, 1.001];
const NAMES = [
  "Intro",
  "Take apart",
  "01 · Seat & foam",
  "02 · Back & zips",
  "03 · Springs",
  "04 · Frame",
  "05 · Legs",
  "06 · Studs & trims",
  "Same day",
];

export function LandingHero() {
  const { content } = useSiteContent();
  const { brand } = content;
  const sectionRef = useRef<HTMLElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [failed, setFailed] = useState(false);
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const pinned = !reduced && !failed;

  useEffect(() => {
    if (!pinned) return;
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      progress.current = p;
      let c = 0;
      for (let i = 0; i < CH.length - 1; i++) if (p >= CH[i]) c = i;
      setChapter((prev) => (prev === c ? prev : c));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned]);

  const goto = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const mid = i === 0 ? 0.02 : (CH[i] + Math.min(CH[i + 1], 1)) / 2;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + total * mid, behavior: "smooth" });
  };

  const panel = (i: number, side: "l" | "r" | "c") => `l26-panel s-${side} ${chapter === i ? "on" : ""}`;

  return (
    <section ref={sectionRef} className={`l26 l26-story dot-grid-cream ${pinned ? "" : "is-static"}`}>
      <div ref={stickRef} className="l26-stick">
        <AmbientBackdrop progressRef={progress} />
        {!failed && (
          <Suspense fallback={null}>
            <SofaScene
              progressRef={progress}
              chapter={chapter}
              cssTarget={stickRef}
              reduced={reduced}
              onFail={() => setFailed(true)}
            />
          </Suspense>
        )}
        {failed && (
          <div className="l26-fallback">
            <img src="/parts/hero-recliner.jpg" alt="" decoding="async" />
          </div>
        )}
        <div className="l26-prog" aria-hidden="true" />

        {/* 00 — intro */}
        <div className={panel(0, "l")}>
          <h1 className="l26-h1">
            Parts that <br />
            build <em>lasting</em> <br />
            furniture.
          </h1>
          <p className="l26-lead">
            Recliner mechanisms, legs, springs, staples and trims for sofa makers and upholsterers. In stock at{" "}
            {brand.name}, Bengaluru.
          </p>
          <div className="l26-cta">
            <div className="pill-group">
              <Link href="/products" className="pill-primary">
                Show products <ArrowRight size={14} />
              </Link>
              <a href={brand.whatsappHref} target="_blank" rel="noreferrer" className="pill-secondary">
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* 01 — explode */}
        <div className={panel(1, "l")}>
          <p className="l26-eyebrow">Exploded view</p>
          <h2 className="l26-h2">
            Six layers. <em>All in stock.</em>
          </h2>
          <p className="l26-lead">Tap any callout or scroll through each part.</p>
        </div>

        {/* 02 — 01 Seat & foam */}
        <div className={panel(2, "l")}>
          <p className="l26-eyebrow">01 / Seat &amp; foam</p>
          <h2 className="l26-h2">
            Seat &amp; <em>upholstery.</em>
          </h2>
          <p className="l26-lead">
            Elastic webbing, cambric base cloth, seat ribbon and bonding adhesives for daily workshop use.
          </p>
          <Link href="/products#elastic-fabric" className="l26-link">
            Shop seat &amp; foam <ArrowRight size={14} />
          </Link>
        </div>

        {/* 03 — 02 Back & zips */}
        <div className={panel(3, "r")}>
          <p className="l26-eyebrow">02 / Back &amp; zips</p>
          <h2 className="l26-h2">
            Zips, runners <em>&amp; thread.</em>
          </h2>
          <p className="l26-lead">
            Continuous zip tape, heavy-duty runners, hook-and-eye tape and bonded nylon thread.
          </p>
          <Link href="/products#zip-runners" className="l26-link">
            Shop zips &amp; runners <ArrowRight size={14} />
          </Link>
        </div>

        {/* 04 — 03 Springs */}
        <div className={panel(4, "l")}>
          <p className="l26-eyebrow">03 / Springs</p>
          <h2 className="l26-h2">
            Springs &amp; <em>staples.</em>
          </h2>
          <p className="l26-lead">
            Zig-zag no-sag springs, pocket spring units, hog rings and industrial staples.
          </p>
          <Link href="/products#springs-staples" className="l26-link">
            Shop springs &amp; staples <ArrowRight size={14} />
          </Link>
        </div>

        {/* 05 — 04 Frame */}
        <div className={panel(5, "r")}>
          <p className="l26-eyebrow">04 / Frame</p>
          <h2 className="l26-h2">
            Frames &amp; <em>mechanisms.</em>
          </h2>
          <p className="l26-lead">
            Chair shell frames, swivel base plates, rotation discs and recliner hardware.
          </p>
          <Link href="/products#chairs-frames" className="l26-link">
            Shop frames &amp; mechanisms <ArrowRight size={14} />
          </Link>
        </div>

        {/* 06 — 05 Legs */}
        <div className={panel(6, "l")}>
          <p className="l26-eyebrow">05 / Legs</p>
          <h2 className="l26-h2">
            Sofa &amp; <em>fancy legs.</em>
          </h2>
          <p className="l26-lead">
            Tapered, hairpin, cabriole and brass-tipped legs in gold, matte black, antique brass and chrome.
          </p>
          <Link href="/products#fancy-legs" className="l26-link">
            Shop legs <ArrowRight size={14} />
          </Link>
        </div>

        {/* 07 — 06 Studs & trims */}
        <div className={panel(7, "r")}>
          <p className="l26-eyebrow">06 / Studs &amp; trims</p>
          <h2 className="l26-h2">
            Studs, nails <em>&amp; trims.</em>
          </h2>
          <p className="l26-lead">
            Decorative nails, piping, welt cord, gimp braid and tufting buttons by the box or roll.
          </p>
          <Link href="/products#fancy-items" className="l26-link">
            Shop studs &amp; trims <ArrowRight size={14} />
          </Link>
        </div>

        {/* 08 — finale */}
        <div className={panel(8, "c")}>
          <p className="l26-eyebrow">VV Puram &amp; Ullal · Bengaluru</p>
          <h2 className="l26-h2">
            Right part. <em>Same day.</em>
          </h2>
          <p className="l26-lead">Walk in at VV Puram or Ullal Main Road, or send a photo on WhatsApp.</p>
          <div className="l26-cta c">
            <div className="pill-group">
              <Link href="/products" className="pill-primary">
                Show products <ArrowRight size={14} />
              </Link>
              <a href={brand.whatsappHref} target="_blank" rel="noreferrer" className="pill-secondary">
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {pinned && (
          <>
            <div className={`l26-cue ${chapter === 0 ? "on" : ""}`} aria-hidden="true">
              <ArrowDown size={14} /> Scroll
            </div>
            <nav className="l26-railnav" aria-label="Story chapters">
              {NAMES.map((n, i) => (
                <button key={n} type="button" className={chapter === i ? "on" : ""} onClick={() => goto(i)} aria-label={n}>
                  <span>{n}</span>
                  <i />
                </button>
              ))}
            </nav>
          </>
        )}
      </div>
    </section>
  );
}
