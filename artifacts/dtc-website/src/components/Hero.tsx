import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { value: "30+", label: "Years of Excellence" },
  { value: "500+", label: "Products" },
  { value: "2", label: "Store Locations" },
  { value: "1000+", label: "Happy Clients" },
];

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 10,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY;
        bgRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div ref={bgRef} className="absolute inset-0 -top-20 -bottom-20" style={{ willChange: "transform" }}>
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 50% 40%, hsl(43,30%,12%) 0%, hsl(30,15%,5%) 60%, hsl(30,15%,3%) 100%)
            `,
          }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `
              radial-gradient(circle 600px at ${50 + mousePos.x}% ${40 + mousePos.y}%, hsl(43,60%,25%) 0%, transparent 70%)
            `,
            transition: "background 0.3s ease",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(hsl(43,74%,60%,0.03) 1px, transparent 1px),
              linear-gradient(90deg, hsl(43,74%,60%,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[hsl(30,15%,6%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold font-sans text-xs tracking-[0.3em] uppercase">Est. Bengaluru, India</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl lg:text-8xl font-bold leading-[1.05] mb-6"
          >
            <span className="text-[hsl(36,30%,92%)]">Dharamdas</span>
            <br />
            <span className="gradient-text">Trading</span>
            <br />
            <span className="text-[hsl(36,30%,92%)]">Company</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[hsl(36,20%,60%)] text-lg sm:text-xl max-w-xl mb-2 font-sans leading-relaxed"
          >
            Your One-Stop Shop for Sofa Hardware, Accessories & Foam
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[hsl(36,20%,45%)] text-sm max-w-lg mb-12 font-sans"
          >
            Dharamdas Fancy Centre — Premium sofa components, recliner mechanisms, legs, springs, tools & more for furniture manufacturers across India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#categories"
              onClick={(e) => { e.preventDefault(); document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" }); }}
              className="px-8 py-3.5 bg-gold text-[hsl(30,20%,8%)] font-sans text-sm font-semibold tracking-wider uppercase hover:bg-[hsl(43,74%,70%)] transition-all duration-300 hover:shadow-[0_0_30px_hsl(43,74%,60%,0.4)]"
            >
              Explore Products
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="px-8 py-3.5 border border-[hsl(43,74%,60%,0.5)] text-gold font-sans text-sm tracking-wider uppercase hover:border-gold hover:bg-[hsl(43,74%,60%,0.05)] transition-all duration-300"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <div className="separator-line mb-12" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 + i * 0.1 }}
              className="text-center"
            >
              <div className="font-serif text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-[hsl(36,20%,50%)] text-xs tracking-wider uppercase font-sans">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-0.5 h-10 bg-gradient-to-b from-transparent via-gold to-transparent animate-pulse" />
        <span className="text-[hsl(36,20%,40%)] text-[10px] tracking-[0.3em] uppercase font-sans">Scroll</span>
      </motion.div>
    </section>
  );
}
