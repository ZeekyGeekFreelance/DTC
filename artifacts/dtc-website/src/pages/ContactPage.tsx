import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Phone, Mail, MapPin, Send, CheckCircle, Clock, MessageCircle } from "lucide-react";
import { PHONE, EMAIL, STORES } from "@/lib/data";

function initReveal() {
  const els = document.querySelectorAll(".reveal,.reveal-x,.reveal-r");
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

const CATEGORIES_LIST = [
  "Recliners","Recliner Accessories","Chairs & Frames","Fancy Legs","Sofa Legs",
  "Accessories","Fancy Items","Springs & Staples","Tools","Elastic & Fabric",
  "Threads","Zip & Runners","General Enquiry",
];

export function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", category: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Contact | Dharamdas Trading Company";
    return initReveal();
  }, []);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const body = `Name: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AProduct Category: ${form.category}%0AMessage: ${form.message}`;
    window.location.href = `mailto:${EMAIL}?subject=Product Enquiry - ${form.category || "General"} from ${form.name}&body=${body}`;
    setTimeout(() => { setLoading(false); setSent(true); }, 800);
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <div className="page-enter pt-[68px]">
      {/* Header */}
      <div style={{ background: "var(--cream-100)", borderBottom: "1px solid var(--cream-200)" }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <nav className="flex items-center gap-2 mb-5" style={{ fontSize: 12, color: "var(--cream-400)" }}>
            <Link href="/" className="hover:text-[var(--terra-500)] transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: "var(--dark-700)" }}>Contact</span>
          </nav>
          <div className="section-label reveal">Get in Touch</div>
          <h1 className="display-lg reveal d1 mb-3">Let's <em style={{ fontStyle: "italic", color: "var(--terra-500)" }}>Talk</em></h1>
          <p className="reveal d2" style={{ fontSize: 15, color: "var(--cream-500)", maxWidth: 480 }}>
            Visit either of our Bengaluru stores, call us directly, or fill the form — we respond within 24 hours.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left info */}
          <div className="lg:col-span-2 space-y-4 reveal-x">
            {/* Quick contact */}
            <div className="rounded-[20px] p-6" style={{ background: "#fff", border: "1px solid var(--cream-200)" }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 16, fontWeight: 700, color: "var(--dark-800)", marginBottom: 16 }}>Quick Contact</h3>
              <div className="space-y-4">
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "#FBF0E8" }}>
                    <Phone size={16} style={{ color: "var(--terra-500)" }}/>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: "var(--cream-400)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Phone</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "var(--dark-800)" }} className="group-hover:text-[var(--terra-500)] transition-colors">{PHONE}</div>
                  </div>
                </a>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "#EDF1EA" }}>
                    <Mail size={16} style={{ color: "var(--sage-500)" }}/>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: "var(--cream-400)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Email</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "var(--dark-800)" }} className="group-hover:text-[var(--terra-500)] transition-colors">{EMAIL}</div>
                  </div>
                </a>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "var(--cream-100)" }}>
                    <Clock size={16} style={{ color: "var(--dark-700)" }}/>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: "var(--cream-400)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Hours</div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--dark-800)" }}>Mon–Sat: 9am–8pm</div>
                    <div style={{ fontSize: 12, color: "var(--cream-400)" }}>Sunday: 10am–5pm</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Store cards */}
            {STORES.map((s) => (
              <div key={s.name} className="rounded-[20px] p-6" style={{ background: "#fff", border: "1px solid var(--cream-200)" }}>
                <span className="tag tag-terra mb-3 inline-block">{s.type}</span>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 15, fontWeight: 700, color: "var(--dark-800)", marginBottom: 6 }}>{s.name}</h3>
                <p style={{ fontSize: 13, color: "var(--cream-500)", lineHeight: 1.65, marginBottom: 14 }}>{s.address}<br/>{s.city}</p>
                <a href={s.mapUrl} target="_blank" rel="noopener noreferrer"
                  style={{ fontSize: 12.5, fontWeight: 700, color: "var(--terra-500)", display: "flex", alignItems: "center", gap: 5 }}>
                  <MapPin size={13}/> View on Google Maps
                </a>
              </div>
            ))}

            {/* WhatsApp */}
            <a href={`https://wa.me/919900000278?text=Hello%2C+I+have+an+enquiry+about+your+sofa+hardware+products.`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-[20px] p-5 transition hover:shadow-md"
              style={{ background: "#25D366", color: "#fff" }}>
              <MessageCircle size={22}/>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>Chat on WhatsApp</div>
                <div style={{ fontSize: 11.5, opacity: 0.85 }}>Quick response guaranteed</div>
              </div>
            </a>
          </div>

          {/* Enquiry form */}
          <div className="lg:col-span-3 reveal-r">
            <div className="rounded-[24px] overflow-hidden" style={{ background: "#fff", border: "1px solid var(--cream-200)" }}>
              <div className="px-8 py-6" style={{ background: "var(--cream-100)", borderBottom: "1px solid var(--cream-200)" }}>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 20, fontWeight: 700, color: "var(--dark-800)" }}>Send an Enquiry</h3>
                <p style={{ fontSize: 13, color: "var(--cream-400)", marginTop: 4 }}>We'll respond within 24 hours.</p>
              </div>

              <div className="p-8">
                {sent ? (
                  <div className="flex flex-col items-center justify-center py-16 gap-5 text-center">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "#F0FDF4" }}>
                      <CheckCircle size={32} style={{ color: "#16A34A" }}/>
                    </div>
                    <div>
                      <p style={{ fontFamily: "var(--font-heading)", fontSize: 20, fontWeight: 700, color: "var(--dark-800)" }}>Enquiry Sent!</p>
                      <p style={{ fontSize: 13.5, color: "var(--cream-400)", marginTop: 6 }}>Your email client should open. We'll be in touch shortly.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 700, color: "var(--dark-700)", letterSpacing: "0.03em", display: "block", marginBottom: 8 }}>Full Name *</label>
                        <input name="name" value={form.name} onChange={handle} required placeholder="Your full name" className="field"/>
                      </div>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 700, color: "var(--dark-700)", letterSpacing: "0.03em", display: "block", marginBottom: 8 }}>Phone</label>
                        <input name="phone" value={form.phone} onChange={handle} placeholder="+91 XXXXX XXXXX" className="field"/>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 700, color: "var(--dark-700)", letterSpacing: "0.03em", display: "block", marginBottom: 8 }}>Email</label>
                        <input name="email" value={form.email} onChange={handle} type="email" placeholder="your@email.com" className="field"/>
                      </div>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 700, color: "var(--dark-700)", letterSpacing: "0.03em", display: "block", marginBottom: 8 }}>Product Category</label>
                        <select name="category" value={form.category} onChange={handle} className="field">
                          <option value="">Select category…</option>
                          {CATEGORIES_LIST.map((c) => <option key={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "var(--dark-700)", letterSpacing: "0.03em", display: "block", marginBottom: 8 }}>Message *</label>
                      <textarea name="message" value={form.message} onChange={handle} required rows={5}
                        placeholder="Tell us what you need — quantities, specs, delivery requirements…"
                        className="field" style={{ resize: "none" }}/>
                    </div>
                    <button type="submit" disabled={loading} className="btn btn-terra w-full justify-center">
                      {loading ? "Sending…" : <><Send size={15}/>Send Enquiry</>}
                    </button>
                    <p style={{ fontSize: 11, color: "var(--cream-400)", textAlign: "center" }}>
                      By submitting you agree to be contacted regarding your enquiry.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
