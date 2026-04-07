import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SectionHeading } from "../components/SectionHeading";
import { BRANDS, SPECIALIZATIONS, STATS, STORES } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import { useReveal } from "../hooks/useReveal";

export function AboutPage() {
  usePageTitle("About | Dharamdas Trading Company");
  useReveal();

  return (
    <div className="page-top">
      <section className="section-gap !pb-8">
        <div className="container-wide">
          <Breadcrumbs current="About" />
          <div className="mt-8 grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
            <div>
              <SectionHeading
                eyebrow="About DTC"
                title="A long-running Bengaluru source for sofa hardware and upholstery supplies."
                description="The business serves workshops, furniture makers, and repeat buyers with stocked ranges, brand-backed products, and direct support."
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
                  <strong>{stat.value}</strong>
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
            description="These strengths define the working inventory, the stocked brands, and the service customers rely on every day."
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

      <section className="section-gap">
        <div className="container-wide grid gap-10 xl:grid-cols-[0.95fr_1.05fr] xl:items-start">
          <div>
            <SectionHeading
              eyebrow="Stocked brands"
              title="Trusted names already familiar to furniture workshops."
              description="The range covers everyday upholstery materials alongside specialist hardware, fittings, and support products."
            />
            <div className="brand-cloud" data-reveal>
              {BRANDS.map((brand) => (
                <span key={brand} className="chip brand-cloud__item">
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="store-grid">
            {STORES.map((store, index) => (
              <article
                key={store.name}
                className="store-card"
                data-reveal="right"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span className="chip">{store.type}</span>
                <h3>{store.name}</h3>
                <p className="store-card__address">
                  <span>{store.address}</span>
                  <span>{store.city}</span>
                </p>
                <a href={store.mapsUrl} target="_blank" rel="noreferrer">
                  Open in Maps
                  <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
