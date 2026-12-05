import { ArrowDown, ArrowRight } from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { useSiteContent } from "../cms/SiteContentProvider";
import { getChapterMidProgress, resolveChapterIndex, STORY_CHAPTERS } from "./storyConfig";
import "./landing.css";

const SofaScene = lazy(() => import("./SofaScene").then((m) => ({ default: m.SofaScene })));

declare global {
  interface Window {
    p5?: unknown;
    VANTA?: {
      TOPOLOGY?: (opts: Record<string, unknown>) => { destroy?: () => void };
    };
  }
}

// Chapter thresholds live in ./storyConfig.ts

export function LandingHero() {
  const { content } = useSiteContent();
  const { brand } = content;
  const sectionRef = useRef<HTMLElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  const vantaRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [failed, setFailed] = useState(false);
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const pinned = !reduced && !failed;

  useEffect(() => {
    let cancelled = false;
    let vantaEffect: { destroy?: () => void } | undefined;

    const loadScript = (src: string) =>
      new Promise<void>((resolve, reject) => {
        const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
        if (existing) {
          if (existing.dataset.loaded === "1") {
            resolve();
            return;
          }
          existing.addEventListener("load", () => resolve(), { once: true });
          existing.addEventListener("error", () => reject(), { once: true });
          return;
        }
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        s.onload = () => {
          s.dataset.loaded = "1";
          resolve();
        };
        s.onerror = () => reject();
        document.head.appendChild(s);
      });

    const initVanta = async () => {
      try {
        if (!window.p5) {
          await loadScript("https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.1.9/p5.min.js");
        }
        if (!window.VANTA?.TOPOLOGY) {
          await loadScript("https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.topology.min.js");
        }
        if (!cancelled && vantaRef.current && window.VANTA?.TOPOLOGY) {
          vantaEffect = window.VANTA.TOPOLOGY({
            el: vantaRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0x5c7a48,
            backgroundColor: 0x112214,
          });
        }
      } catch {
        // Fallback to dark #09090b background if CDN fails
      }
    };

    initVanta();
    return () => {
      cancelled = true;
      vantaEffect?.destroy?.();
    };
  }, []);

  useEffect(() => {
    if (!pinned) return;
    let scrollRaf = 0;
    const updateScroll = () => {
      scrollRaf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      progress.current = p;
      const c = resolveChapterIndex(p);
      setChapter((prev) => (prev === c ? prev : c));
    };
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned]);

  const goto = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const mid = getChapterMidProgress(i);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + total * mid, behavior: "smooth" });
  };

  const skipHero = () => {
    const el = sectionRef.current;
    if (!el) return;
    const next = el.nextElementSibling as HTMLElement | null;
    if (next) {
      const top = next.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      window.scrollTo({ top: el.offsetTop + el.offsetHeight, behavior: "smooth" });
    }
  };

  const panel = (i: number, side: "l" | "r" | "c") => `l26-panel s-${side} ${chapter === i ? "on" : ""}`;

  return (
    <section ref={sectionRef} className={`l26 l26-story dot-grid-cream ${pinned ? "" : "is-static"}`}>
      <div ref={stickRef} className="l26-stick">
        <div ref={vantaRef} className="l26-unicorn" aria-hidden="true" />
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
            <button type="button" className={`l26-skip ${chapter > 0 ? "on" : ""}`} onClick={skipHero}>
              Skip <ArrowDown size={13} />
            </button>
            <nav className="l26-railnav" aria-label="Story chapters">
              {STORY_CHAPTERS.map((ch, i) => (
                <button key={ch.id} type="button" className={chapter === i ? "on" : ""} onClick={() => goto(i)} aria-label={ch.navLabel}>
                  <span>{ch.navLabel}</span>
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
