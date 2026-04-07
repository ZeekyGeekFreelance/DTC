import { useState } from "react";
import { motion } from "framer-motion";
import { useRevealOnScroll } from "@/hooks/useIntersectionObserver";

const locations = [
  {
    name: "VV Puram Store",
    address: "No.128/2, Dr ANK Rao Road,\nVV Puram, Bengaluru - 560004",
    type: "Main Store",
    mapUrl: "https://maps.google.com/?q=VV+Puram+Bengaluru",
  },
  {
    name: "Ullal Main Road",
    address: "No 85, Venkateshappa Gangamma Complex,\nUllal Main Road, Jnanajyothi Nagar,\nNext to KFC, Below SBI Bank,\nBengaluru - 560056",
    type: "Warehouse & Sales",
    mapUrl: "https://maps.google.com/?q=Ullal+Main+Road+Bengaluru",
  },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  useRevealOnScroll();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:ramdharamdas@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-36 bg-[hsl(30,15%,5%)] relative overflow-hidden">
      <div
        className="absolute bottom-0 left-0 right-0 h-96 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 40% at 50% 100%, hsl(43,40%,15%) 0%, transparent 70%)",
          opacity: 0.4,
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold font-sans text-xs tracking-[0.3em] uppercase">Get In Touch</span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(36,30%,92%)] mb-4">
            Visit Us or <span className="gradient-text">Reach Out</span>
          </h2>
          <p className="text-[hsl(36,20%,55%)] max-w-xl mx-auto font-sans text-sm leading-relaxed">
            Two convenient locations in Bengaluru. Come visit our stores or drop us a message.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="space-y-6 mb-10">
              {locations.map((loc, i) => (
                <div key={loc.name} className={`reveal stagger-${i + 1}`}>
                  <div className="bg-[hsl(30,15%,9%)] border border-[hsl(30,15%,16%)] rounded-xl p-6 card-hover">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-gold/10 rounded-lg flex-shrink-0 mt-1">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="hsl(43,74%,60%)">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                        </svg>
                      </div>
                      <div>
                        <div className="text-gold text-xs font-sans tracking-wider uppercase mb-1">{loc.type}</div>
                        <h4 className="font-serif text-base font-bold text-[hsl(36,30%,90%)] mb-2">{loc.name}</h4>
                        <p className="text-[hsl(36,20%,55%)] text-sm font-sans leading-relaxed whitespace-pre-line">{loc.address}</p>
                        <a
                          href={loc.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 mt-3 text-gold text-xs hover:text-[hsl(43,74%,75%)] transition-colors font-sans"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M21 3L3 10.53v.98l6.84 2.65L12.48 21h.98L21 3z"/>
                          </svg>
                          Get Directions
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal stagger-3">
              <div className="space-y-4">
                <a href="tel:+919900000278" className="flex items-center gap-4 p-4 bg-[hsl(30,15%,9%)] border border-[hsl(30,15%,16%)] rounded-lg hover:border-gold/30 transition-all group">
                  <div className="p-2.5 bg-gold/10 rounded-lg">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="hsl(43,74%,60%)">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[hsl(36,20%,45%)] text-[10px] font-sans tracking-wider uppercase">Phone</div>
                    <div className="text-[hsl(36,30%,85%)] font-sans text-sm group-hover:text-gold transition-colors">+91 99000 00278</div>
                  </div>
                </a>
                <a href="mailto:ramdharamdas@gmail.com" className="flex items-center gap-4 p-4 bg-[hsl(30,15%,9%)] border border-[hsl(30,15%,16%)] rounded-lg hover:border-gold/30 transition-all group">
                  <div className="p-2.5 bg-gold/10 rounded-lg">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="hsl(43,74%,60%)">
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[hsl(36,20%,45%)] text-[10px] font-sans tracking-wider uppercase">Email</div>
                    <div className="text-[hsl(36,30%,85%)] font-sans text-sm group-hover:text-gold transition-colors">ramdharamdas@gmail.com</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <div className="bg-[hsl(30,15%,9%)] border border-[hsl(30,15%,16%)] rounded-xl p-8">
              <h3 className="font-serif text-xl font-bold text-[hsl(36,30%,90%)] mb-6">Send an Inquiry</h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-4">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="hsl(43,74%,60%)">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <h4 className="font-serif text-lg text-gold mb-2">Message Prepared!</h4>
                  <p className="text-[hsl(36,20%,55%)] text-sm font-sans">Your email client should have opened. We'll get back to you soon.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-gold text-xs font-sans hover:text-[hsl(43,74%,75%)] transition-colors"
                  >
                    Send another inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[hsl(36,20%,50%)] text-xs font-sans tracking-wider uppercase mb-2">Name</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="contact-input"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[hsl(36,20%,50%)] text-xs font-sans tracking-wider uppercase mb-2">Phone</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="contact-input"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[hsl(36,20%,50%)] text-xs font-sans tracking-wider uppercase mb-2">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="contact-input"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-[hsl(36,20%,50%)] text-xs font-sans tracking-wider uppercase mb-2">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="contact-input resize-none"
                      rows={5}
                      placeholder="Tell us what you're looking for..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gold text-[hsl(30,20%,8%)] font-sans font-semibold text-sm tracking-wider uppercase hover:bg-[hsl(43,74%,70%)] transition-all duration-300 hover:shadow-[0_0_24px_hsl(43,74%,60%,0.3)]"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
