import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#categories", label: "Products" },
  { href: "#catalogue", label: "Catalogue" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0d0a07]/95 backdrop-blur-xl border-b border-[#2a2015]/60 shadow-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={() => handleNavClick("#home")} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-[hsl(43,74%,60%)] flex items-center justify-center group-hover:bg-[hsl(43,74%,60%)/10] transition-colors">
              <span className="font-serif text-xs font-bold text-gold tracking-wider">DTC</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-xs text-gold font-sans tracking-[0.2em] uppercase leading-none">Dharamdas</p>
              <p className="text-[10px] text-muted-foreground font-sans tracking-[0.15em] uppercase">Trading Company</p>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="nav-link text-sm text-[hsl(36,20%,70%)] hover:text-[hsl(43,74%,70%)] transition-colors tracking-wide font-sans uppercase text-[11px]"
              >
                {link.label}
              </button>
            ))}
          </div>

          <a
            href="tel:+919900000278"
            className="hidden md:flex items-center gap-2 px-4 py-2 border border-[hsl(43,74%,60%)] text-gold text-xs tracking-wider hover:bg-[hsl(43,74%,60%)] hover:text-[hsl(30,20%,8%)] transition-all duration-300 font-sans uppercase"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            Call Now
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="block w-6 h-0.5 bg-gold"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-0.5 bg-gold"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block w-6 h-0.5 bg-gold"
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#0d0a07]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => handleNavClick(link.href)}
                className="text-3xl font-serif text-[hsl(36,30%,85%)] hover:text-gold transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
            <motion.a
              href="tel:+919900000278"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-gold text-lg font-sans"
            >
              +91 99000 00278
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
