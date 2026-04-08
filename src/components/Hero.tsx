import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { BRAND, HERO_MEDIA, STATS } from "../data/site";
import { AnimatedCount } from "./AnimatedCount";

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = HERO_MEDIA[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_MEDIA.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setActiveIndex((index + HERO_MEDIA.length) % HERO_MEDIA.length);
  };

  return (
    <section className="page-top hero-section">
      <div className="container-wide">
        <div className="hero-shell">
          <div className="hero-copy">
            <span className="chip hero-copy__chip" data-reveal>
              Bengaluru supplier for upholstery workshops
            </span>

            <p className="eyebrow mt-7" data-reveal style={{ transitionDelay: "70ms" }}>
              Sofa hardware specialists
            </p>

            <h1 className="hero-title" data-reveal style={{ transitionDelay: "140ms" }}>
              Recliner hardware, sofa legs, trims, and workshop essentials in one place.
            </h1>

            <p className="hero-description" data-reveal style={{ transitionDelay: "220ms" }}>
              {BRAND.name} supplies moving mechanisms, fittings, tools, fasteners,
              threads, and support materials for daily workshop buying and project enquiries.
            </p>

            <div className="hero-actions" data-reveal style={{ transitionDelay: "300ms" }}>
              <Link href="/products" className="button button-primary">
                Explore products
                <ArrowRight size={16} />
              </Link>
              <Link href="/catalogue" className="button button-secondary">
                View catalogue
                <BookOpen size={16} />
              </Link>
            </div>

            <div className="hero-stats" data-reveal style={{ transitionDelay: "380ms" }}>
              {STATS.map((stat) => (
                <article key={stat.label} className="hero-stat-card">
                  <strong><AnimatedCount value={stat.value} /></strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-showcase" data-reveal="right">
            <div className="hero-showcase__frame">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="hero-showcase__image"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <div className="hero-showcase__overlay" />

              <div className="hero-showcase__topbar">
                <span className="chip hero-showcase__chip">{activeItem.eyebrow}</span>
                <span className="hero-showcase__count">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(HERO_MEDIA.length).padStart(2, "0")}
                </span>
              </div>

              <div className="hero-showcase__content">
                <h2>{activeItem.title}</h2>
                <p>{activeItem.description}</p>
              </div>

              <div className="hero-showcase__controls">
                <button
                  type="button"
                  className="hero-showcase__nav"
                  aria-label="Previous hero slide"
                  onClick={() => goTo(activeIndex - 1)}
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="hero-showcase__dots">
                  {HERO_MEDIA.map((item, index) => (
                    <button
                      key={item.title}
                      type="button"
                      className={`hero-showcase__dot${index === activeIndex ? " is-active" : ""}`}
                      onClick={() => goTo(index)}
                      aria-label={`Show ${item.title}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="hero-showcase__nav"
                  aria-label="Next hero slide"
                  onClick={() => goTo(activeIndex + 1)}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="hero-showcase__rail">
              {HERO_MEDIA.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  className={`hero-showcase__rail-item${index === activeIndex ? " is-active" : ""}`}
                  onClick={() => goTo(index)}
                >
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                  <div>
                    <span>{item.eyebrow}</span>
                    <strong>{item.title}</strong>
                  </div>
                </button>
              ))}
            </div>

            <div className="hero-contact-grid">
              <a href={BRAND.phoneHref} className="hero-contact-card">
                <div className="hero-contact-card__eyebrow">
                  <Phone size={18} />
                  <span>Direct call</span>
                </div>
                <div>
                  <strong>{BRAND.phone}</strong>
                </div>
              </a>
              <Link href="/contact" className="hero-contact-card">
                <div className="hero-contact-card__eyebrow">
                  <MapPin size={18} />
                  <span>Visit us</span>
                </div>
                <div>
                  <strong>VV Puram and Ullal Road</strong>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
