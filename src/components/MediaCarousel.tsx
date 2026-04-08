import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type MediaCarouselProps = {
  images: string[];
  alt: string;
  aspect?: "portrait" | "landscape" | "square" | "wide";
  className?: string;
  autoPlay?: boolean;
  autoPlayMs?: number;
  showArrows?: boolean;
  showDots?: boolean;
  showCount?: boolean;
};

const aspectClassMap: Record<NonNullable<MediaCarouselProps["aspect"]>, string> = {
  portrait: "media-carousel--portrait",
  landscape: "media-carousel--landscape",
  square: "media-carousel--square",
  wide: "media-carousel--wide",
};

const SWIPE_THRESHOLD = 36;

export function MediaCarousel({
  images,
  alt,
  aspect = "landscape",
  className = "",
  autoPlay = false,
  autoPlayMs = 3600,
  showArrows = true,
  showDots = true,
  showCount = true,
}: MediaCarouselProps) {
  const safeImages = useMemo(
    () => (images.length ? images : ["/catalogue/page-000.jpg"]),
    [images],
  );
  const hasLoop = safeImages.length > 1;
  const extendedImages = useMemo(
    () =>
      hasLoop
        ? [safeImages[safeImages.length - 1], ...safeImages, safeImages[0]]
        : safeImages,
    [hasLoop, safeImages],
  );
  const [activeIndex, setActiveIndex] = useState(hasLoop ? 1 : 0);
  const [animateTrack, setAnimateTrack] = useState(true);
  const swipeStartX = useRef<number | null>(null);
  const swipeDeltaX = useRef(0);
  const visibleIndex = hasLoop
    ? (activeIndex - 1 + safeImages.length) % safeImages.length
    : activeIndex;

  useEffect(() => {
    setActiveIndex(hasLoop ? 1 : 0);
    setAnimateTrack(true);
  }, [hasLoop, safeImages]);

  useEffect(() => {
    if (animateTrack) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setAnimateTrack(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [animateTrack]);

  useEffect(() => {
    if (!autoPlay || !hasLoop) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => current + 1);
    }, autoPlayMs);

    return () => window.clearInterval(timer);
  }, [autoPlay, autoPlayMs, hasLoop]);

  const handleTransitionEnd = () => {
    if (!hasLoop) {
      return;
    }

    if (activeIndex === 0) {
      setAnimateTrack(false);
      setActiveIndex(safeImages.length);
      return;
    }

    if (activeIndex === safeImages.length + 1) {
      setAnimateTrack(false);
      setActiveIndex(1);
    }
  };

  const goTo = (index: number) => {
    if (!hasLoop) {
      setActiveIndex(0);
      return;
    }

    setActiveIndex(index + 1);
  };

  const beginSwipe = (clientX: number) => {
    swipeStartX.current = clientX;
    swipeDeltaX.current = 0;
  };

  const trackSwipe = (clientX: number) => {
    if (swipeStartX.current === null) {
      return;
    }

    swipeDeltaX.current = clientX - swipeStartX.current;
  };

  const finishSwipe = () => {
    if (swipeStartX.current === null) {
      return;
    }

    const delta = swipeDeltaX.current;
    swipeStartX.current = null;
    swipeDeltaX.current = 0;

    if (!hasLoop || Math.abs(delta) < SWIPE_THRESHOLD) {
      return;
    }

    setActiveIndex((current) => (delta < 0 ? current + 1 : current - 1));
  };

  return (
    <div
      className={`media-carousel ${aspectClassMap[aspect]} ${className}`.trim()}
      onTouchStart={(event) => beginSwipe(event.changedTouches[0].clientX)}
      onTouchMove={(event) => trackSwipe(event.changedTouches[0].clientX)}
      onTouchEnd={finishSwipe}
    >
      <div
        className="media-carousel__track"
        style={{
          transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
          transition: animateTrack ? undefined : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {extendedImages.map((image, index) => (
          <div key={`${image}-${index}`} className="media-carousel__slide">
            <img
              src={image}
              alt={`${alt} ${index + 1}`}
              className="media-carousel__image"
              loading={index <= 1 ? "eager" : "lazy"}
              draggable={false}
            />
          </div>
        ))}
      </div>

      <div className="media-carousel__gradient" />

      {showArrows && safeImages.length > 1 ? (
        <>
          <button
            type="button"
            className="media-carousel__nav media-carousel__nav--prev"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => setActiveIndex((current) => current - 1)}
            aria-label="Previous image"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="media-carousel__nav media-carousel__nav--next"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => setActiveIndex((current) => current + 1)}
            aria-label="Next image"
          >
            <ChevronRight size={18} />
          </button>
        </>
      ) : null}

      {(showDots || showCount) && safeImages.length > 1 ? (
        <div className="media-carousel__footer">
          {showDots ? (
            <div className="media-carousel__dots" aria-label="Carousel pages">
              {safeImages.map((_, index) => (
                <button
                  key={`dot-${index}`}
                  type="button"
                  className={`media-carousel__dot${index === visibleIndex ? " is-active" : ""}`}
                  aria-label={`Go to image ${index + 1}`}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
          ) : (
            <span />
          )}

          {showCount ? (
            <span className="media-carousel__count">
              {String(visibleIndex + 1).padStart(2, "0")} / {String(safeImages.length).padStart(2, "0")}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

