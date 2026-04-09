import { ChevronLeft, ChevronRight, Download, Mail, Phone } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SectionHeading } from "../components/SectionHeading";
import { BRAND, CATALOGUE_FILE, CATALOGUE_PAGES } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import { useReveal } from "../hooks/useReveal";

const PAGE_GRID_SIZE = 6;

export function CataloguePage() {
  const gridBodyRef = useRef<HTMLDivElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [gridPage, setGridPage] = useState(0);

  usePageTitle("Catalogue | Dharamdas Trading Company");
  useReveal();

  const selectedPage = CATALOGUE_PAGES[selectedIndex];
  const totalGridPages = Math.max(1, Math.ceil(CATALOGUE_PAGES.length / PAGE_GRID_SIZE));

  useEffect(() => {
    setGridPage(Math.floor(selectedIndex / PAGE_GRID_SIZE));
  }, [selectedIndex]);

  const visiblePages = useMemo(
    () =>
      CATALOGUE_PAGES.slice(
        gridPage * PAGE_GRID_SIZE,
        gridPage * PAGE_GRID_SIZE + PAGE_GRID_SIZE,
      ),
    [gridPage],
  );

  const goToIndex = (index: number) => {
    setSelectedIndex(Math.max(0, Math.min(CATALOGUE_PAGES.length - 1, index)));
  };

  const goToGridPage = (index: number) => {
    const resolvedPage = Math.max(0, Math.min(totalGridPages - 1, index));
    const previousScrollY = window.scrollY;

    setGridPage(resolvedPage);
    setSelectedIndex(resolvedPage * PAGE_GRID_SIZE);

    if (gridBodyRef.current) {
      gridBodyRef.current.scrollTop = 0;
    }

    window.requestAnimationFrame(() => {
      if (Math.abs(window.scrollY - previousScrollY) > 1) {
        window.scrollTo(0, previousScrollY);
      }
    });
  };

  return (
    <div className="page-top catalogue-page">
      <section className="section-gap !pb-8">
        <div className="container-wide">
          <Breadcrumbs current="Catalogue" />
          <div className="mt-8">
            <SectionHeading
              eyebrow="Catalogue"
              title="Browse the printed range from cover to contact details."
              description={`Review recliners, trims, tools, legs, and workshop supplies from the ${BRAND.name} brochure before you download or enquire.`}
            />
          </div>
        </div>
      </section>

      <section className="section-gap !pt-0 !pb-16">
        <div className="container-wide catalogue-shell catalogue-shell--balanced">
          <aside className="catalogue-preview" data-reveal>
            <div className="catalogue-preview__sticky surface-card">
              <div className="catalogue-preview__head">
                <div>
                  <p className="eyebrow">Focus spread</p>
                  <h2>{selectedPage.title}</h2>
                  <p>{selectedPage.section}</p>
                </div>
                <span className="chip">Page {selectedPage.id}</span>
              </div>

              <img
                src={selectedPage.image}
                alt={`${selectedPage.title} catalogue page`}
                className="catalogue-preview__image"
                loading="eager"
              />

              <div className="catalogue-preview__actions">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => goToIndex(selectedIndex - 1)}
                  disabled={selectedIndex === 0}
                >
                  <ChevronLeft size={15} />
                  Previous
                </button>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => goToIndex(selectedIndex + 1)}
                  disabled={selectedIndex === CATALOGUE_PAGES.length - 1}
                >
                  Next
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="catalogue-preview__quick-links">
                <a href={CATALOGUE_FILE} className="button button-primary">
                  <Download size={15} />
                  Download brochure
                </a>
                <a href={BRAND.phoneHref} className="button button-secondary">
                  <Phone size={15} />
                  Call for stock check
                </a>
                <a href={BRAND.emailHref} className="button button-secondary">
                  <Mail size={15} />
                  Email enquiry
                </a>
              </div>
            </div>
          </aside>

          <div className="catalogue-grid-panel surface-card" data-reveal="right">
            <div className="catalogue-grid-panel__head">
              <div>
                <p className="eyebrow">Browse spreads</p>
                <h2>{CATALOGUE_PAGES.length} pages in the product catalogue</h2>
              </div>
              <span className="catalogue-grid-panel__index">
                {String(gridPage + 1).padStart(2, "0")} / {String(totalGridPages).padStart(2, "0")}
              </span>
            </div>

            <div ref={gridBodyRef} className="catalogue-grid-panel__body">
              <div className="catalogue-grid">
                {visiblePages.map((page) => {
                  const pageIndex = CATALOGUE_PAGES.findIndex((entry) => entry.id === page.id);
                  const active = pageIndex === selectedIndex;

                  return (
                    <button
                      key={page.id}
                      type="button"
                      className={`catalogue-grid__card${active ? " is-active" : ""}`}
                      onClick={() => setSelectedIndex(pageIndex)}
                    >
                      <img src={page.image} alt={page.title} className="catalogue-grid__image" loading="lazy" />
                      <div className="catalogue-grid__body">
                        <span>Page {page.id}</span>
                        <strong>{page.title}</strong>
                        <p>{page.section}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pagination-row pagination-row--with-nav catalogue-grid-panel__pagination">
              <button
                type="button"
                className="pagination-row__button pagination-row__button--arrow"
                onClick={(event) => {
                  event.currentTarget.blur();
                  goToGridPage(gridPage - 1);
                }}
                aria-label="Previous catalogue page group"
                disabled={gridPage === 0}
              >
                <ChevronLeft size={16} />
              </button>

              {Array.from({ length: totalGridPages }).map((_, index) => (
                <button
                  key={`catalogue-grid-page-${index}`}
                  type="button"
                  className={`pagination-row__button${index === gridPage ? " is-active" : ""}`}
                  onClick={(event) => {
                    event.currentTarget.blur();
                    goToGridPage(index);
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </button>
              ))}

              <button
                type="button"
                className="pagination-row__button pagination-row__button--arrow"
                onClick={(event) => {
                  event.currentTarget.blur();
                  goToGridPage(gridPage + 1);
                }}
                aria-label="Next catalogue page group"
                disabled={gridPage === totalGridPages - 1}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

