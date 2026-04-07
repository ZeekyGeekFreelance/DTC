const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#categories" },
  { label: "Catalogue", href: "#catalogue" },
  { label: "Contact", href: "#contact" },
];

const products = [
  "Recliners & Mechanisms",
  "Chairs & Frames",
  "Fancy Legs",
  "Sofa Legs",
  "Accessories",
  "Tools & Equipment",
  "Springs & Staples",
  "Threads & Fabric",
];

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[hsl(30,20%,4%)] border-t border-[hsl(30,15%,12%)]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center">
                <span className="font-serif text-sm font-bold text-gold tracking-wider">DTC</span>
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-[hsl(36,30%,90%)]">Dharamdas Trading</p>
                <p className="text-gold text-xs font-sans tracking-wider">Company</p>
              </div>
            </div>
            <p className="text-[hsl(36,20%,50%)] text-sm font-sans leading-relaxed mb-6 max-w-sm">
              Dharamdas Fancy Centre — Bengaluru's one-stop shop for all sofa hardware, accessories, foam, and furniture manufacturing supplies.
            </p>
            <div className="text-[hsl(36,20%,40%)] text-xs font-sans space-y-1">
              <p>Est. Bengaluru, Karnataka, India</p>
              <p>Century Foam Dealers | Sofa Hardware Specialists</p>
            </div>
          </div>

          <div>
            <h4 className="font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-[hsl(36,20%,50%)] hover:text-gold text-sm font-sans transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-6">Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product}>
                  <button
                    onClick={() => handleNavClick("#categories")}
                    className="text-[hsl(36,20%,50%)] hover:text-gold text-xs font-sans transition-colors text-left"
                  >
                    {product}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="separator-line my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[hsl(36,20%,35%)] text-xs font-sans">
            © 2024 Dharamdas Trading Company. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="tel:+919900000278" className="text-[hsl(36,20%,40%)] hover:text-gold text-xs font-sans transition-colors">
              +91 99000 00278
            </a>
            <a href="mailto:ramdharamdas@gmail.com" className="text-[hsl(36,20%,40%)] hover:text-gold text-xs font-sans transition-colors">
              ramdharamdas@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
