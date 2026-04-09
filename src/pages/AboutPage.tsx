import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { AnimatedCount } from "../components/AnimatedCount";
import { BrandMarquee } from "../components/BrandMarquee";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SectionHeading } from "../components/SectionHeading";
import { BRAND, BRANDS, SPECIALIZATIONS, STATS } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import { useReveal } from "../hooks/useReveal";

export function AboutPage() {
  usePageTitle("About | Dharamdas Trading Company");
  useReveal();

  return (
    <div className="page-top about-page">
      <section className="section-gap !pb-8">
        <div className="container-wide">
          <Breadcrumbs current="About" />
          <div className="mt-8 grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
            <div>
              <SectionHeading
                eyebrow="About DTC"
                title="A long-running Bengaluru source for sofa hardware and upholstery supplies."
                description={`${BRAND.name} serves workshops, furniture makers, and repeat buyers with stocked ranges, brand-backed products, and direct support.`}
              />

              <div className="flex flex-wrap gap-3" data-reveal>
                <Link href="/products" className="button button-primary">
                  Explore products
                  <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="button button-secondary">
                  Contact the team
                </Link>
              </div>
            </div>

            <div className="stats-grid" data-reveal="right">
              {STATS.map((stat) => (
                <article key={stat.label} className="hero-stat-card">
                  <strong><AnimatedCount value={stat.value} /></strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Business model"
            title="Three supply roles that shape the business."
            description={`These strengths define how ${BRAND.name} manages working inventory, stocked brands, and day-to-day service for repeat buyers.`}
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {SPECIALIZATIONS.map((specialization, index) => (
              <article
                key={specialization.title}
                className="value-card value-card--light"
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <p className="value-card__kicker">Supply role</p>
                <h3>{specialization.title}</h3>
                <p className="value-card__summary">{specialization.summary}</p>
                <ul>
                  {specialization.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap about-stocked-section">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Stocked brands"
            title="Trusted names already familiar to furniture workshops."
            description={`The ${BRAND.name} range covers everyday upholstery materials alongside specialist hardware, fittings, and support products.`}
          />

          <div className="about-stocked-section__marquee" data-reveal>
            <BrandMarquee
              items={BRANDS}
              durationSeconds={20}
              itemClassName="about-brand-marquee__item"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
