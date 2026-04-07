import { useState, useEffect } from "react";
import { initReveal } from "@/lib/scroll";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { PHONE, EMAIL, STORES } from "@/lib/data";

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => initReveal(), []);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AMessage: ${form.message}`;
    window.location.href = `mailto:${EMAIL}?subject=Enquiry from ${form.name}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="section-tag fade-up justify-center">Contact Us</div>
          <h2 className="fade-up d1 text-4xl md:text-5xl font-extrabold text-gray-900">
            Get in <span className="grad-text">Touch</span>
          </h2>
          <p className="fade-up d2 text-gray-500 mt-4 max-w-xl mx-auto">
            Visit us at either of our Bengaluru stores or send an enquiry and we'll get back to you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Stores */}
          <div className="space-y-5 fade-left">
            {STORES.map((s) => (
              <div key={s.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-start gap-4">
                  <div className="icon-box flex-shrink-0" style={{ background: "#FFF3E0" }}>
                    <MapPin size={20} style={{ color: "#E87C1E" }}/>
                  </div>
                  <div>
                    <span className="pill pill-amber mb-2">{s.type}</span>
                    <h3 className="font-extrabold text-gray-900 text-lg mb-1">{s.name}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-3">{s.address}<br/>{s.city}</p>
                    <a href={s.mapUrl} target="_blank" rel="noopener noreferrer"
                       className="text-sm font-semibold text-[#E87C1E] hover:underline flex items-center gap-1">
                      Open in Maps →
                    </a>
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-wrap gap-5">
              <a href={`tel:${PHONE.replace(/\s/g,"")}`} className="flex items-center gap-3 group">
                <div className="icon-box" style={{ background: "#EFF6FF" }}>
                  <Phone size={18} style={{ color: "#2563EB" }}/>
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Call Us</div>
                  <div className="text-sm font-bold text-gray-900 group-hover:text-[#E87C1E] transition-colors">{PHONE}</div>
                </div>
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 group">
                <div className="icon-box" style={{ background: "#F0FDF4" }}>
                  <Mail size={18} style={{ color: "#16A34A" }}/>
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Email</div>
                  <div className="text-sm font-bold text-gray-900 group-hover:text-[#E87C1E] transition-colors">{EMAIL}</div>
                </div>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="fade-right">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              <h3 className="font-extrabold text-gray-900 text-xl mb-6">Send an Enquiry</h3>
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 gap-3">
                  <CheckCircle size={48} className="text-green-500"/>
                  <p className="font-bold text-gray-900">Enquiry Sent!</p>
                  <p className="text-sm text-gray-500">We'll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Full Name *</label>
                      <input name="name" value={form.name} onChange={handle} required placeholder="Your name" className="inp"/>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Phone</label>
                      <input name="phone" value={form.phone} onChange={handle} placeholder="+91 XXXXX XXXXX" className="inp"/>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Email</label>
                    <input name="email" value={form.email} onChange={handle} type="email" placeholder="your@email.com" className="inp"/>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Message *</label>
                    <textarea name="message" value={form.message} onChange={handle} required placeholder="Tell us what you need…" rows={4} className="inp resize-none"/>
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center text-sm py-3">
                    <Send size={15}/>Send Enquiry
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
