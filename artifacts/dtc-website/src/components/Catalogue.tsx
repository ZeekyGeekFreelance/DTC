import { useRevealOnScroll } from "@/hooks/useIntersectionObserver";
import { motion } from "framer-motion";

const cataloguePages = [
  { page: "01", title: "Cover", category: "Brand Identity", bg: "#0d0a07" },
  { page: "02", title: "Recliners", category: "Mechanisms & Frames", bg: "#0d0c0a" },
  { page: "03", title: "Recliners & Accessories", category: "Advanced Components", bg: "#0a0d0d" },
  { page: "04", title: "Recliner Accessories", category: "Power & Controls", bg: "#0d0a0d" },
  { page: "05", title: "Chairs & Frames", category: "Structural Systems", bg: "#0a0a0d" },
  { page: "06", title: "Chairs & Frames", category: "Leg Bases & Swivels", bg: "#0d0a09" },
  { page: "07", title: "Accessories", category: "Decorative Hardware", bg: "#0d0d0a" },
  { page: "08", title: "Fancy Items", category: "Trim & Piping", bg: "#0a0d0a" },
  { page: "09", title: "Fancy Legs", category: "Decorative Legs Set 1", bg: "#0d0b08" },
  { page: "10", title: "Fancy Legs", category: "Decorative Legs Set 2", bg: "#080d0d" },
  { page: "11", title: "Fancy Legs", category: "Corner & Specialty Legs", bg: "#0d0a0d" },
  { page: "12", title: "Accessories", category: "Springs & Rings", bg: "#0a0d0b" },
  { page: "13", title: "Tools", category: "Upholstery Equipment", bg: "#0d0d0a" },
  { page: "14", title: "Staple Pins & Springs", category: "Fasteners & Springs", bg: "#0a0a0d" },
  { page: "15", title: "Zip & Runners", category: "Closures & Fasteners", bg: "#0d0b0a" },
  { page: "16", title: "Elastic & SR / Fabric", category: "Materials & Adhesives", bg: "#0d0a0b" },
  { page: "17", title: "Threads & Accessories", category: "Sewing Supplies", bg: "#0a0d0d" },
  { page: "18", title: "Accessories", category: "Electronic Systems", bg: "#0b0a0d" },
  { page: "19", title: "Sofa Legs", category: "Premium Metal Legs", bg: "#0d0c08" },
  { page: "20", title: "Contact", category: "Company Information", bg: "#0d0a07" },
];

const colors = [
  "hsl(43,74%,60%)",
  "hsl(200,60%,55%)",
  "hsl(270,60%,65%)",
  "hsl(150,50%,50%)",
  "hsl(0,60%,60%)",
  "hsl(30,60%,55%)",
  "hsl(60,60%,50%)",
  "hsl(330,50%,60%)",
  "hsl(180,50%,55%)",
  "hsl(43,74%,60%)",
];

export function Catalogue() {
  useRevealOnScroll();

  return (
    <section id="catalogue" className="py-24 md:py-36 bg-[hsl(30,15%,6%)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold font-sans text-xs tracking-[0.3em] uppercase">DTC Catalogue 2024</span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(36,30%,92%)] mb-4">
            Product <span className="gradient-text">Catalogue</span>
          </h2>
          <p className="text-[hsl(36,20%,55%)] max-w-xl mx-auto font-sans text-sm leading-relaxed">
            Browse through our comprehensive catalogue spanning 20 pages of sofa hardware, accessories, and components.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {cataloguePages.map((page, i) => (
            <motion.div
              key={page.page}
              className={`reveal stagger-${(i % 6) + 1}`}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className="rounded-lg overflow-hidden border border-[hsl(30,15%,18%)] cursor-pointer group"
                style={{ background: page.bg }}
              >
                <div
                  className="aspect-[3/4] relative flex flex-col items-center justify-center p-4"
                  style={{
                    background: `radial-gradient(circle at 50% 30%, ${colors[i % colors.length]}10 0%, transparent 70%)`,
                  }}
                >
                  <div
                    className="absolute top-3 right-3 w-7 h-7 rounded-full border flex items-center justify-center"
                    style={{ borderColor: `${colors[i % colors.length]}40` }}
                  >
                    <span className="text-[9px] font-sans font-semibold" style={{ color: colors[i % colors.length] }}>
                      {page.page}
                    </span>
                  </div>
                  <div
                    className="w-12 h-0.5 mb-4 group-hover:w-20 transition-all duration-500"
                    style={{ background: `linear-gradient(90deg, transparent, ${colors[i % colors.length]}, transparent)` }}
                  />
                  <div className="text-center">
                    <div className="font-serif text-sm font-bold text-[hsl(36,30%,85%)] mb-1 leading-tight group-hover:text-white transition-colors">
                      {page.title}
                    </div>
                    <div
                      className="text-[9px] font-sans tracking-wider uppercase"
                      style={{ color: `${colors[i % colors.length]}` }}
                    >
                      {page.category}
                    </div>
                  </div>
                  <div
                    className="w-12 h-0.5 mt-4 group-hover:w-20 transition-all duration-500"
                    style={{ background: `linear-gradient(90deg, transparent, ${colors[i % colors.length]}, transparent)` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 reveal text-center">
          <p className="text-[hsl(36,20%,45%)] text-sm font-sans mb-6">
            Need a physical copy of our catalogue or a custom quote?
          </p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="inline-flex items-center gap-3 px-8 py-3.5 border border-gold text-gold hover:bg-gold hover:text-[hsl(30,20%,8%)] transition-all duration-300 font-sans text-sm tracking-wider uppercase"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            Request Full Catalogue
          </a>
        </div>
      </div>
    </section>
  );
}
