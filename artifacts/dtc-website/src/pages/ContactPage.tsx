import { useState, useEffect } from "react";
import { initReveal } from "@/lib/scroll";
import { Link } from "wouter";
import { Phone, Mail, MapPin, Send, CheckCircle, Clock, MessageCircle } from "lucide-react";
import { PHONE, EMAIL, STORES } from "@/lib/data";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", category: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    initReveal();
    document.title = "Contact | Dharamdas Trading Company";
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
    <div className="page-fade pt-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6">
            <Link href="/" className="hover:text-[#E87C1E]">Home</Link>
            <span>/</span>
            <span className="text-gray-600">Contact</span>
          </nav>
          <div className="section-tag fade-up">Get in Touch</div>
          <h1 className="fade-up d1 text-4xl md:text-5xl font-extrabold text-gray-900 mt-2 mb-4 leading-tight">
            Let's <span className="grad-text">Talk</span>
          </h1>
          <p className="fade-up d2 text-gray-500 max-w-xl">
            Visit either of our Bengaluru stores, call us, or drop an enquiry below and we'll get back to you promptly.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: info */}
          <div className="lg:col-span-2 space-y-5">
            {/* Quick contact */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h3 className="font-extrabold text-gray-900 text-lg">Quick Contact</h3>
              <a href={`tel:${PHONE.replace(/\s/g,"")}`} className="flex items-center gap-4 group">
                <div className="icon-box" style={{ background: "#FFF3E0" }}>
                  <Phone size={20} style={{ color: "#E87C1E" }}/>
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-0.5">Phone</div>
                  <div className="font-bold text-gray-900 group-hover:text-[#E87C1E] transition-colors text-sm">{PHONE}</div>
                </div>
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 group">
                <div className="icon-box" style={{ background: "#EFF6FF" }}>
                  <Mail size={20} style={{ color: "#2563EB" }}/>
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-0.5">Email</div>
                  <div className="font-bold text-gray-900 group-hover:text-[#E87C1E] transition-colors text-sm">{EMAIL}</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="icon-box" style={{ background: "#F0FDF4" }}>
                  <Clock size={20} style={{ color: "#16A34A" }}/>
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-0.5">Hours</div>
                  <div className="font-bold text-gray-900 text-sm">Mon–Sat: 9am–8pm</div>
                  <div className="text-xs text-gray-400">Sunday: 10am–5pm</div>
                </div>
              </div>
            </div>

            {/* Stores */}
            {STORES.map((s) => (
              <div key={s.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <span className="pill pill-amber mb-3">{s.type}</span>
                <h3 className="font-extrabold text-gray-900 text-base mb-1">{s.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{s.address}<br/>{s.city}</p>
                <a href={s.mapUrl} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-2 text-sm font-semibold text-[#E87C1E] hover:underline">
                  <MapPin size={14}/>View on Google Maps
                </a>
              </div>
            ))}

            {/* WhatsApp */}
            <a href={`https://wa.me/919900000278?text=Hello%2C%20I%20have%20an%20enquiry%20about%20your%20products.`}
               target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-3 bg-green-500 hover:bg-green-600 transition text-white rounded-2xl p-5">
              <MessageCircle size={22}/>
              <div>
                <div className="font-bold text-sm">Chat on WhatsApp</div>
                <div className="text-xs text-green-100">Quick response guaranteed</div>
              </div>
            </a>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3 fade-right">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              <h3 className="font-extrabold text-gray-900 text-xl mb-2">Send an Enquiry</h3>
              <p className="text-sm text-gray-400 mb-8">We'll respond within 24 hours.</p>

              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                    <CheckCircle size={36} className="text-green-500"/>
                  </div>
                  <div>
                    <p className="font-extrabold text-gray-900 text-center text-lg">Enquiry Sent!</p>
                    <p className="text-sm text-gray-500 text-center mt-1">Your email client should open. We'll be in touch shortly.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Full Name *</label>
                      <input name="name" value={form.name} onChange={handle} required placeholder="Your full name" className="inp"/>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Phone Number</label>
                      <input name="phone" value={form.phone} onChange={handle} placeholder="+91 XXXXX XXXXX" className="inp"/>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Email Address</label>
                      <input name="email" value={form.email} onChange={handle} type="email" placeholder="your@email.com" className="inp"/>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Product Category</label>
                      <select name="category" value={form.category} onChange={handle} className="inp">
                        <option value="">Select a category…</option>
                        <option>Recliners</option>
                        <option>Recliner Accessories</option>
                        <option>Chairs & Frames</option>
                        <option>Fancy Legs</option>
                        <option>Sofa Legs</option>
                        <option>Accessories</option>
                        <option>Fancy Items</option>
                        <option>Springs & Staples</option>
                        <option>Tools</option>
                        <option>Elastic & Fabric</option>
                        <option>Threads</option>
                        <option>Zip & Runners</option>
                        <option>General Enquiry</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Message *</label>
                    <textarea name="message" value={form.message} onChange={handle} required
                      placeholder="Tell us what you need — quantities, specifications, delivery requirements…"
                      rows={5} className="inp resize-none"/>
                  </div>
                  <button type="submit" disabled={loading}
                    className="btn-primary w-full justify-center text-sm py-3.5">
                    {loading ? "Sending…" : <><Send size={15}/>Send Enquiry</>}
                  </button>
                  <p className="text-xs text-gray-400 text-center">
                    By submitting you agree to be contacted regarding your enquiry.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
