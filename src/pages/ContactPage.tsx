import { CheckCircle, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CustomSelect, type SelectOption } from "../components/CustomSelect";
import { SectionHeading } from "../components/SectionHeading";
import { BRAND, CATEGORIES, STORES } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import { useReveal } from "../hooks/useReveal";

type EnquiryFormState = {
  name: string;
  phone: string;
  email: string;
  category: string;
  message: string;
};

const initialFormState: EnquiryFormState = {
  name: "",
  phone: "",
  email: "",
  category: "",
  message: "",
};

export function ContactPage() {
  const [form, setForm] = useState<EnquiryFormState>(initialFormState);
  const [sent, setSent] = useState(false);

  usePageTitle("Contact | Dharamdas Trading Company");
  useReveal();

  const categoryOptions = useMemo<SelectOption[]>(
    () => [
      { id: "", label: "General enquiry" },
      ...CATEGORIES.map((category) => ({ id: category.title, label: category.title })),
    ],
    [],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const whatsappMessage = [
      `Hello, I want to enquire about ${form.category || "your products"}.`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone || "-"}`,
      `Email: ${form.email || "-"}`,
      `Category: ${form.category || "General enquiry"}`,
      `Requirement: ${form.message}`,
    ].join("\n");

    window.open(
      `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };

  return (
    <div className="page-top contact-page">
      <section className="section-gap !pb-8">
        <div className="container-wide">
          <Breadcrumbs current="Contact" />
          <div className="mt-8">
            <SectionHeading
              eyebrow="Contact Dharamdas Trading Company"
              title="Speak with the team for stock checks, product guidance, and store visits."
              description="Reach Dharamdas Trading Company by phone, WhatsApp, email, or an enquiry message with the product range you need."
            />
          </div>
        </div>
      </section>

      <section className="section-gap !pt-0 !pb-16">
        <div className="container-wide grid gap-8 xl:grid-cols-[0.86fr_1.14fr] contact-layout">
          <div className="contact-sidebar">
            <div className="surface-card contact-quick-card" data-reveal>
              <p className="eyebrow">Quick contact</p>
              <div className="contact-quick-list">
                <a href={BRAND.phoneHref}>
                  <Phone size={18} />
                  <div>
                    <span>Phone</span>
                    <strong>{BRAND.phone}</strong>
                  </div>
                </a>
                <a href={BRAND.emailHref}>
                  <Mail size={18} />
                  <div>
                    <span>Email</span>
                    <strong>{BRAND.email}</strong>
                  </div>
                </a>
                <div>
                  <Clock size={18} />
                  <div className="contact-hours">
                    <span>Business hours</span>
                    <strong>Monday to Saturday: 9am to 8pm</strong>
                    <strong>Sunday: 10am to 5pm</strong>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="surface-card whatsapp-card"
              data-reveal
            >
              <div className="whatsapp-card__icon">
                <MessageCircle size={22} />
              </div>
              <div>
                <strong>WhatsApp enquiries</strong>
                <p>Best for quick checks on Dharamdas Trading Company stock availability, brand preference, and product photos.</p>
              </div>
            </a>

            <div className="contact-store-stack">
              {STORES.map((store, index) => (
                <article
                  key={store.name}
                  className="store-card contact-store-card"
                  data-reveal
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <span className="chip">{store.type}</span>
                  <h2>{store.name}</h2>
                  <p className="store-card__address">
                    <span>{store.address}</span>
                    <span>{store.city}</span>
                  </p>
                  <a href={store.mapsUrl} target="_blank" rel="noreferrer">
                    <MapPin size={15} />
                    Open in Maps
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div className="surface-card contact-form-card" data-reveal="right">
            <div className="contact-form-card__header">
              <p className="eyebrow">WhatsApp enquiry</p>
              <h2 className="font-display mt-4 text-3xl md:text-4xl">Send an enquiry</h2>
              <p className="mt-3 text-[color:var(--text-soft)]">
                Share the product range, quantity, and any sizing or finish notes. We will prepare the WhatsApp message with your details automatically.
              </p>
            </div>

            {sent ? (
              <div className="empty-state mt-8">
                <CheckCircle size={34} className="mx-auto text-[color:var(--sage)]" />
                <h2>WhatsApp message ready</h2>
                <p>
                  If WhatsApp did not open, you can still message the team directly at {" "}
                  <a href={BRAND.whatsappHref} className="text-[color:var(--accent)] font-semibold">
                    {BRAND.phone}
                  </a>.
                </p>
              </div>
            ) : (
              <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">Full name *</span>
                    <input
                      className="field"
                      value={form.name}
                      onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                      placeholder="Your name"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">Phone</span>
                    <input
                      className="field"
                      value={form.phone}
                      onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </label>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">Email</span>
                    <input
                      className="field"
                      type="email"
                      value={form.email}
                      onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                      placeholder="name@example.com"
                    />
                  </label>

                  <div>
                    <CustomSelect
                      label="Category"
                      options={categoryOptions}
                      value={form.category}
                      onChange={(value) => setForm((current) => ({ ...current, category: value }))}
                    />
                  </div>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold">Message *</span>
                  <textarea
                    className="field contact-form-card__message"
                    value={form.message}
                    onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                    placeholder="Tell us the range, quantity, finish, delivery location, or any workshop requirement."
                    required
                  />
                </label>

                <button type="submit" className="button button-primary w-full">
                  <Send size={16} />
                  Send WhatsApp enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
