import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRevealOnScroll } from "@/hooks/useIntersectionObserver";

const categories = [
  {
    id: 1,
    title: "Recliners",
    subtitle: "Recliner Mechanisms",
    description: "Complete recliner frames, push-back mechanisms, cup holders, wall hugger systems, and all hardware components for modern recliner sofas.",
    items: ["Push-back frames", "Manual recliner mechanisms", "Wall hugger systems", "Cup holders", "Headrest brackets", "Footrest assemblies"],
    gradient: "from-[hsl(30,40%,12%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(43,74%,60%)",
  },
  {
    id: 2,
    title: "Recliner Accessories",
    subtitle: "Power & Motion Systems",
    description: "Advanced power recliner accessories including motors, control units, USB ports, wireless remotes, and electronic control panels.",
    items: ["Electric motors", "Hand controls", "USB/wireless chargers", "Control boxes", "Power supply units", "Remote controls"],
    gradient: "from-[hsl(220,30%,12%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(200,60%,55%)",
  },
  {
    id: 3,
    title: "Chairs & Frames",
    subtitle: "Structural Components",
    description: "Swivel bases, chair frames, sofa frames, ottoman frames, rotation mechanisms and decorative structural elements.",
    items: ["Swivel base plates", "Chair frames", "Sofa frames", "Ottoman bases", "Rotation discs", "Frame connectors"],
    gradient: "from-[hsl(270,20%,12%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(270,60%,65%)",
  },
  {
    id: 4,
    title: "Fancy Legs",
    subtitle: "Sofa & Furniture Legs",
    description: "An extensive collection of decorative sofa legs in various heights (5-7 inch), styles, and finishes including chrome, gold, and matte options.",
    items: ["Chrome sofa legs", "Gold finish legs", "Matte black legs", "Corner legs", "Adjustable legs", "Bun feet"],
    gradient: "from-[hsl(43,30%,12%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(43,74%,60%)",
  },
  {
    id: 5,
    title: "Sofa Legs",
    subtitle: "Premium Metal Legs",
    description: "Premium polished and brushed metal sofa legs in multiple sizes and designs, from classic to contemporary styles.",
    items: ["6-inch polished legs", "Y-shape legs", "X-cross legs", "Tapered legs", "Hairpin legs", "Sled legs"],
    gradient: "from-[hsl(180,20%,10%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(180,50%,55%)",
  },
  {
    id: 6,
    title: "Accessories",
    subtitle: "Sofa Hardware",
    description: "Decorative handles, knobs, rosettes, tacks, buttons, and all ornamental accessories for premium upholstered furniture.",
    items: ["Decorative handles", "Metal rosettes", "Tufting buttons", "Corner guards", "Tacks & studs", "Lion head knockers"],
    gradient: "from-[hsl(0,20%,12%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(0,60%,60%)",
  },
  {
    id: 7,
    title: "Fancy Items",
    subtitle: "Trim & Piping",
    description: "Decorative piping, trim, corner pieces, and welt cord in various materials and finishes for premium furniture making.",
    items: ["Decorative piping", "Corner pieces", "Welt cord", "Trim strips", "Gimp braid", "Decorative nails"],
    gradient: "from-[hsl(60,20%,10%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(60,60%,50%)",
  },
  {
    id: 8,
    title: "Staple Pins & Springs",
    subtitle: "Structural Support",
    description: "Comprehensive range of staple pins (80/100 series, N19, N24), zig zag springs, pocket springs, and C hog rings.",
    items: ["80 series staples", "100 series staples", "23/8 series", "Zig zag springs", "Pocket springs", "C hog rings"],
    gradient: "from-[hsl(150,20%,10%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(150,50%,50%)",
  },
  {
    id: 9,
    title: "Tools",
    subtitle: "Professional Equipment",
    description: "Professional upholstery tools including pneumatic staplers, manual tackers, needles, and specialized furniture-making equipment.",
    items: ["Pneumatic staplers", "Manual tackers", "Upholstery needles", "Regulator tools", "Tack hammers", "Web stretchers"],
    gradient: "from-[hsl(200,20%,10%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(200,60%,55%)",
  },
  {
    id: 10,
    title: "Elastic & Fabric",
    subtitle: "Upholstery Materials",
    description: "Elastic webbing, seat ribbons, Polygrip, Innfix adhesives, and quality fabrics for professional upholstery work.",
    items: ["Elastic webbing", "SR ribbon", "Polygrip adhesive", "Innfix glue", "Seat ribbons", "Foam adhesive"],
    gradient: "from-[hsl(330,20%,10%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(330,50%,60%)",
  },
  {
    id: 11,
    title: "Threads & Accessories",
    subtitle: "Sewing Supplies",
    description: "Full range of upholstery threads in all colors — Madura Coats, Vardhman A&E, Nylon threads in Ticket 10, 20, 30, 40.",
    items: ["Madura coats threads", "Vardhman A&E", "Nylon tkt 10-40", "Bonded nylon", "Wax-coated thread", "Thread bobbins"],
    gradient: "from-[hsl(270,20%,10%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(270,50%,65%)",
  },
  {
    id: 12,
    title: "Zip & Runners",
    subtitle: "Closures & Hardware",
    description: "Industrial zips, runners, hook-and-eye fasteners, and all closure hardware for sofa cushion covers and upholstery.",
    items: ["Industrial zippers", "Zip runners", "Hook & eye tape", "Needle & thread", "Pliers", "Roller pins"],
    gradient: "from-[hsl(30,30%,10%)] to-[hsl(30,20%,8%)]",
    accent: "hsl(30,60%,55%)",
  },
];

const iconMap: Record<number, JSX.Element> = {
  1: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M4 17h16M4 17v-7a2 2 0 012-2h12a2 2 0 012 2v7M4 17l-2 4h20l-2-4M12 8V4M9 8V5M15 8V5"/></svg>,
  2: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>,
  3: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8V6a5 5 0 0110 0v2"/></svg>,
  4: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M12 3v18M8 8l4-5 4 5M6 21h12"/></svg>,
  5: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 21l9-9 9 9M4 14V9a2 2 0 012-2h12a2 2 0 012 2v5"/></svg>,
  6: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="12" cy="8" r="5"/><path d="M12 13v8M9 18h6"/></svg>,
  7: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>,
  8: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 3"/></svg>,
  9: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>,
  10: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M2 20h20M4 20V9h16v11M7 9V5a5 5 0 0110 0v4"/></svg>,
  11: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4" r="1.5"/><circle cx="12" cy="20" r="1.5"/><circle cx="4" cy="12" r="1.5"/><circle cx="20" cy="12" r="1.5"/></svg>,
  12: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M7 7h10v10H7zM12 2v5M12 17v5M2 12h5M17 12h5"/></svg>,
};

export function Categories() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  useRevealOnScroll();

  return (
    <section id="categories" className="py-24 md:py-36 bg-[hsl(30,15%,5%)] relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-3 pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(43,74%,30%) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold font-sans text-xs tracking-[0.3em] uppercase">What We Offer</span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(36,30%,92%)] mb-4">
            Our Product <span className="gradient-text">Categories</span>
          </h2>
          <p className="text-[hsl(36,20%,55%)] max-w-xl mx-auto font-sans text-sm leading-relaxed">
            A complete catalogue of sofa hardware and accessories — from structural frames to decorative finishes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              className={`reveal stagger-${(i % 6) + 1}`}
              onHoverStart={() => setHoveredId(cat.id)}
              onHoverEnd={() => setHoveredId(null)}
            >
              <div className="category-card card-hover bg-[hsl(30,15%,9%)] border border-[hsl(30,15%,16%)] rounded-xl p-6 cursor-pointer h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="p-3 rounded-lg"
                    style={{ background: `${cat.accent}15`, color: cat.accent }}
                  >
                    {iconMap[cat.id] || iconMap[1]}
                  </div>
                  <span className="text-xs text-[hsl(36,20%,40%)] font-sans">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-[hsl(36,30%,90%)] mb-1">{cat.title}</h3>
                <p className="text-xs font-sans tracking-wider uppercase mb-3" style={{ color: cat.accent }}>
                  {cat.subtitle}
                </p>
                <p className="text-[hsl(36,20%,52%)] text-xs leading-relaxed font-sans mb-4 flex-1">
                  {cat.description}
                </p>

                <AnimatePresence>
                  {hoveredId === cat.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[hsl(30,15%,18%)] pt-4 mt-1">
                        <ul className="space-y-1.5">
                          {cat.items.map((item) => (
                            <li key={item} className="flex items-center gap-2 text-xs text-[hsl(36,20%,48%)] font-sans">
                              <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: cat.accent }} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
