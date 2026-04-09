import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

type BrandMarqueeProps = {
  items: string[];
  className?: string;
  itemClassName?: string;
  durationSeconds?: number;
};

export function BrandMarquee({
  items,
  className = "",
  itemClassName = "",
  durationSeconds,
}: BrandMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);
  const [loopDistance, setLoopDistance] = useState(0);
  const [repeatCount, setRepeatCount] = useState(2);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mediaQuery.matches);

    update();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", update);
      return () => mediaQuery.removeEventListener("change", update);
    }

    mediaQuery.addListener(update);
    return () => mediaQuery.removeListener(update);
  }, []);

  useLayoutEffect(() => {
    if (reduceMotion) {
      return;
    }

    const containerElement = containerRef.current;
    const sequenceElement = sequenceRef.current;

    if (!containerElement || !sequenceElement) {
      return;
    }

    const updateMetrics = () => {
      const sequenceStyle = getComputedStyle(sequenceElement);
      const gap = Number.parseFloat(sequenceStyle.columnGap || sequenceStyle.gap || "0") || 0;
      const sequenceWidth = sequenceElement.getBoundingClientRect().width;
      const containerWidth = containerElement.getBoundingClientRect().width;
      const nextLoopDistance = sequenceWidth + gap;

      if (nextLoopDistance <= 0) {
        setLoopDistance(0);
        setRepeatCount(2);
        return;
      }

      setLoopDistance(nextLoopDistance);
      setRepeatCount(Math.max(2, Math.ceil((containerWidth + gap) / nextLoopDistance) + 1));
    };

    updateMetrics();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateMetrics);
      return () => window.removeEventListener("resize", updateMetrics);
    }

    const observer = new ResizeObserver(updateMetrics);
    observer.observe(containerElement);
    observer.observe(sequenceElement);

    return () => observer.disconnect();
  }, [items.length, itemClassName, reduceMotion]);

  if (!items.length) {
    return null;
  }

  if (reduceMotion) {
    return (
      <div className={`flex w-full flex-wrap gap-[0.64rem] overflow-hidden ${className}`.trim()}>
        {items.map((item) => (
          <span key={item} className={`${itemClassName}`.trim()}>
            {item}
          </span>
        ))}
      </div>
    );
  }

  const duration = durationSeconds ?? Math.max(18, items.length * 3.8);
  const sequences = Array.from({ length: repeatCount }, (_, index) => index);

  return (
    <div ref={containerRef} className={`w-full overflow-hidden ${className}`.trim()}>
      <div
        className={`flex w-max items-center gap-[0.72rem]${loopDistance > 0 ? " brand-marquee-track" : ""}`}
        style={
          loopDistance > 0
            ? ({
                animationDuration: `${duration}s`,
                ["--brand-marquee-distance" as string]: `${loopDistance}px`,
              } as CSSProperties)
            : undefined
        }
      >
        {sequences.map((copyIndex) => (
          <div
            key={`brand-sequence-${copyIndex}`}
            ref={copyIndex === 0 ? sequenceRef : undefined}
            aria-hidden={copyIndex > 0}
            className="flex shrink-0 items-center gap-[0.72rem]"
          >
            {items.map((item) => (
              <span key={`${item}-${copyIndex}`} className={`${itemClassName}`.trim()}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
