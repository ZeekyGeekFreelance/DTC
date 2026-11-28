import { useEffect, useState } from "react";

export function useReveal() {
  useEffect(() => {
    const observed = new Set<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: "0px 0px 80px 0px",
      },
    );

    // Also observe stagger containers — auto-delay their [data-reveal] children
    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const container = entry.target as HTMLElement;
            const children = container.querySelectorAll<HTMLElement>("[data-reveal]");
            children.forEach((child, i) => {
              const base = Number(container.dataset.revealStagger ?? 65);
              child.style.transitionDelay = `${i * base}ms`;
              child.classList.add("is-visible");
            });
            staggerObserver.unobserve(container);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 80px 0px" },
    );

    const observeElement = (element: HTMLElement) => {
      if (observed.has(element) || element.classList.contains("is-visible")) return;
      observed.add(element);
      observer.observe(element);
    };

    const collectRevealNodes = (root: ParentNode) => {
      if (root instanceof HTMLElement) {
        if (root.matches("[data-reveal]")) observeElement(root);
        if (root.matches("[data-reveal-stagger]")) staggerObserver.observe(root);
      }
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach(observeElement);
      root.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((el) => {
        staggerObserver.observe(el);
      });
    };

    collectRevealNodes(document);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) collectRevealNodes(node);
        });
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
      staggerObserver.disconnect();
    };
  }, []);
}

/**
 * Drives global `--scroll-p` (0..1) and `--scroll-y` (px) CSS variables on :root
 * via requestAnimationFrame for smooth cross-browser parallax and scroll-linked motion.
 */
export function useScrollProgress() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    if (reduced) {
      root.style.setProperty("--scroll-p", "0");
      root.style.setProperty("--scroll-y", "0");
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, y / max));
      root.style.setProperty("--scroll-p", progress.toFixed(4));
      root.style.setProperty("--scroll-y", `${y.toFixed(1)}px`);
      root.style.setProperty("--hero-p", Math.min(1, y / Math.max(1, window.innerHeight)).toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);
}

/**
 * Tracks whether the user has scrolled past `threshold` px (for header pill morph).
 */
export function useScrolledPast(threshold = 90) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return past;
}

/**
 * Highlights the `.spotlight-row` element closest to the center band of the viewport.
 */
export function useScrollCenterSpotlight(count: number) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (count <= 0) return;
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const rows = Array.from(document.querySelectorAll<HTMLElement>("[data-spotlight-index]"));
      if (rows.length === 0) return;
      const targetY = window.innerHeight * 0.48;
      let bestIdx = 0;
      let bestDist = Infinity;

      for (const row of rows) {
        const rect = row.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = Number(row.dataset.spotlightIndex ?? 0);
        }
      }
      setActiveIndex(bestIdx);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [count]);

  return [activeIndex, setActiveIndex] as const;
}
