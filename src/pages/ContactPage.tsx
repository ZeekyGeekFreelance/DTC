import { CheckCircle, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { useSiteContent } from "../cms/SiteContentProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CustomSelect, type SelectOption } from "../components/CustomSelect";
import { usePageTitle } from "../hooks/usePageTitle";
import { ui } from "../lib/ui";

type EnquiryFormState = { name: string; phone: string; email: string; category: string; message: string };
const initialFormState: EnquiryFormState = { name: "", phone: "", email: "", category: "", message: "" };

export function ContactPage() {
  const { content } = useSiteContent();
  const { brand, stores, categories, copy } = content;

  const [form, setForm] = useState<EnquiryFormState>(initialFormState);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Partial<EnquiryFormState>>({});

  const validate = () => {
    const e: Partial<EnquiryFormState> = {};
    if (form.phone && !/^[+]?[0-9\s\-]{7,15}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  usePageTitle(`Contact | ${brand.name}`);

  const categoryOptions = useMemo<SelectOption[]>(
    () => [{ id: "", label: "General enquiry" }, ...categories.map((c) => ({ id: c.title, label: c.title }))],
    [categories],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    const msg = [
      `Hello, I want to enquire about ${form.category || "your products"}.`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone || "-"}`,
      `Email: ${form.email || "-"}`,
      `Category: ${form.category || "General enquiry"}`,
      `Requirement: ${form.message}`,
    ].join("\n");
    window.open(`https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <div className="pt-[5.8rem] pb-20">
      {/* Compact Editorial Header */}
      <section className="border-b border-[var(--border)] pb-6 pt-3">
        <div className={ui.containerWide}>
          <Breadcrumbs current="Contact" />
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="m-0 text-[clamp(1.7rem,2.8vw,2.35rem)] font-semibold tracking-tight text-[var(--forest-deep)]">
                {copy.contact.heroTitle}
              </h1>
              <p className="m-0 mt-2 max-w-[40rem] text-[0.92rem] leading-[1.65] text-[var(--text-soft)]">
                {copy.contact.heroDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Column Balanced Contact Layout */}
      <section className="pt-8">
        <div className={`${ui.containerWide} grid items-start gap-8 lg:grid-cols-[0.92fr_1.08fr]`}>
          {/* LEFT: Unified Forest Green Direct Contact & Bengaluru Counters Card */}
          <div className="surface-fluted rounded-2xl border border-[rgba(47,90,50,0.2)] bg-[var(--forest-deep)] p-7 text-[var(--cream)] shadow-[0_18px_40px_rgba(36,74,39,0.16)] md:p-8">
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">
              {copy.contact.quickContactEyebrow}
            </span>
            <h2 className="m-0 mt-2 text-[1.45rem] font-semibold text-[var(--cream)]">
              Direct Workshop Support
            </h2>

            <div className="mt-6 grid gap-5 border-b border-white/15 pb-7">
              <a href={brand.phoneHref} className="flex items-start gap-3.5 text-[var(--cream)] hover:text-[var(--gold)] transition-colors">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-[var(--gold)]">
                  <Phone size={16} />
                </span>
                <div>
                  <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/60">Phone</span>
                  <strong className="text-[0.96rem]">{brand.phone}</strong>
                </div>
              </a>

              <a href={brand.emailHref} className="flex items-start gap-3.5 text-[var(--cream)] hover:text-[var(--gold)] transition-colors">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-[var(--gold)]">
                  <Mail size={16} />
                </span>
                <div>
                  <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/60">Email</span>
                  <strong className="text-[0.96rem]">{brand.email}</strong>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-[var(--gold)]">
                  <Clock size={16} />
                </span>
                <div>
                  <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/60">Business hours</span>
                  <strong className="block text-[0.88rem] font-medium text-[var(--cream)]">{copy.contact.businessHoursWeekday}</strong>
                  <strong className="block text-[0.88rem] font-medium text-[rgba(255,251,230,0.78)]">{copy.contact.businessHoursSunday}</strong>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--forest-deep)] bg-[var(--gold)] px-5 py-2.5 text-[0.84rem] font-semibold text-[var(--forest-deep)] shadow-[0_0_0_3px_rgba(255,251,230,0.22)] transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle size={15} /> {copy.contact.whatsappTitle}
                </a>
              </div>
            </div>

            {/* Bengaluru Store Counters */}
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {stores.map((store) => (
                <article key={store.name} className="rounded-xl border border-white/15 bg-white/[0.05] p-4">
                  <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[var(--gold)]">
                    {store.type}
                  </span>
                  <h3 className="m-0 mt-1.5 text-[1.02rem] font-semibold text-[var(--cream)]">{store.name}</h3>
                  <p className="m-0 mt-1.5 text-[0.8rem] leading-[1.55] text-[rgba(255,251,230,0.78)]">
                    {store.address}, {store.city}
                  </p>
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[0.76rem] font-semibold text-[var(--gold)] hover:underline"
                  >
                    <MapPin size={13} /> Open in Maps
                  </a>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT: Clean White Enquiry Form Card */}
          <div className="rounded-2xl border border-[var(--border)] bg-white p-7 shadow-[0_8px_28px_rgba(36,74,39,0.05)] md:p-8">
            <div>
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]">
                {copy.contact.enquiryEyebrow}
              </span>
              <h2 className="m-0 mt-1.5 text-[1.55rem] font-semibold text-[var(--forest-deep)]">
                {copy.contact.enquiryTitle}
              </h2>
              <p className="m-0 mt-1.5 text-[0.88rem] text-[var(--text-soft)]">
                {copy.contact.enquiryDescription}
              </p>
            </div>

            {sent ? (
              <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                <CheckCircle size={32} className="mx-auto text-[var(--forest)]" />
                <h3 className="mt-3 text-[1.25rem] font-semibold text-[var(--forest-deep)]">
                  {copy.contact.enquirySentTitle}
                </h3>
                <p className="mx-auto mt-2 max-w-[30rem] text-[0.88rem] leading-[1.7] text-[var(--text-soft)]">
                  {copy.contact.enquirySentDescription}{" "}
                  <a href={brand.whatsappHref} className="font-semibold text-[var(--forest)] underline">
                    {brand.phone}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm(initialFormState);
                  }}
                  className={`${ui.buttonBase} ${ui.buttonSecondary} mt-5`}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[0.8rem] font-semibold text-[var(--forest-deep)]">Full name *</span>
                    <input
                      className={ui.field}
                      value={form.name}
                      onChange={(e) => {
                        setForm((c) => ({ ...c, name: e.target.value }));
                        setErrors((c) => ({ ...c, name: undefined }));
                      }}
                      onBlur={() => {
                        if (!form.name.trim()) setErrors((c) => ({ ...c, name: "Name is required" }));
                      }}
                      placeholder="Your name"
                      required
                    />
                    {errors.name && <span className="mt-1 block text-xs text-red-500">{errors.name}</span>}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[0.8rem] font-semibold text-[var(--forest-deep)]">Phone</span>
                    <input
                      className={ui.field}
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^0-9+]/g, "");
                        const max = raw.startsWith("+") ? 13 : 10;
                        setForm((c) => ({ ...c, phone: raw.slice(0, max) }));
                        setErrors((c) => ({ ...c, phone: undefined }));
                      }}
                      onBlur={() => {
                        if (form.phone && !/^(\+[0-9]{12}|[0-9]{10})$/.test(form.phone)) {
                          setErrors((c) => ({ ...c, phone: "Enter a valid phone number" }));
                        }
                      }}
                      placeholder="+91 XXXXX XXXXX"
                    />
                    {errors.phone && <span className="mt-1 block text-xs text-red-500">{errors.phone}</span>}
                  </label>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[0.8rem] font-semibold text-[var(--forest-deep)]">Email</span>
                    <input
                      className={ui.field}
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((c) => ({ ...c, email: e.target.value }));
                        setErrors((c) => ({ ...c, email: undefined }));
                      }}
                      onBlur={() => {
                        if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
                          setErrors((c) => ({ ...c, email: "Enter a valid email address" }));
                        }
                      }}
                      placeholder="name@example.com"
                    />
                    {errors.email && <span className="mt-1 block text-xs text-red-500">{errors.email}</span>}
                  </label>
                  <div>
                    <CustomSelect
                      label="Category"
                      options={categoryOptions}
                      value={form.category}
                      onChange={(v) => setForm((c) => ({ ...c, category: v }))}
                    />
                  </div>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-[0.8rem] font-semibold text-[var(--forest-deep)]">Message *</span>
                  <textarea
                    className={ui.fieldArea}
                    value={form.message}
                    onChange={(e) => {
                      setForm((c) => ({ ...c, message: e.target.value }));
                      setErrors((c) => ({ ...c, message: undefined }));
                    }}
                    onBlur={() => {
                      if (!form.message.trim()) setErrors((c) => ({ ...c, message: "Message is required" }));
                    }}
                    placeholder="Tell us the range, quantity, finish, delivery location, or any workshop requirement."
                    required
                  />
                  {errors.message && <span className="mt-1 block text-xs text-red-500">{errors.message}</span>}
                </label>

                <button type="submit" className={`${ui.buttonBase} ${ui.buttonPrimary} mt-2 w-full py-3`}>
                  <Send size={15} /> {copy.contact.enquirySubmitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
