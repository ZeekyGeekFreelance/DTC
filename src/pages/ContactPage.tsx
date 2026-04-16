import { CheckCircle, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CustomSelect, type SelectOption } from "../components/CustomSelect";
import { SectionHeading } from "../components/SectionHeading";
import { BRAND, CATEGORIES, STORES } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import { useReveal } from "../hooks/useReveal";
import { ui } from "../lib/ui";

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
    <div className={`${ui.pageTop}`}>
      <section className={ui.sectionGapIntro}>
        <div className={ui.containerWide}>
          <Breadcrumbs current="Contact" />
          <div className="mt-8">
            <SectionHeading
              eyebrow="Contact Us"
              title="Speak with the team for stock checks, product guidance, and store visits."
              description="Reach Dharamdas Trading Company by Phone, WhatsApp, Email, or an enquiry message with the product range you need."
            />
          </div>
        </div>
      </section>

      <section className={ui.sectionGapNoTopWideBottom}>
          <div className={`${ui.containerWide} grid items-start gap-10 max-[780px]:gap-[1.65rem] xl:grid-cols-[0.86fr_1.14fr]`}>
          <div className="flex flex-col gap-[1.35rem] max-[780px]:gap-[1.35rem]">
            <div className={`${ui.surfaceCard} p-[1.4rem]`} data-reveal>
              <p className="inline-flex items-center gap-3 text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-[color:var(--accent)] before:h-px before:w-[1.85rem] before:bg-current before:content-['']">
                Quick contact
              </p>
              <div className="mt-5 flex flex-col gap-[1rem] max-[780px]:gap-[1rem]">
                <a href={BRAND.phoneHref} className="flex items-start gap-[0.8rem]">
                  <Phone size={18} />
                  <div className="flex flex-col gap-[0.15rem]">
                    <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[color:var(--text-faint)]">
                      Phone
                    </span>
                    <strong>{BRAND.phone}</strong>
                  </div>
                </a>
                <a href={BRAND.emailHref} className="flex items-start gap-[0.8rem]">
                  <Mail size={18} />
                  <div className="flex flex-col gap-[0.15rem]">
                    <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[color:var(--text-faint)]">
                      Email
                    </span>
                    <strong>{BRAND.email}</strong>
                  </div>
                </a>
                <div className="flex items-start gap-[0.8rem]">
                  <Clock size={18} />
                  <div className="flex flex-col gap-[0.3rem]">
                    <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[color:var(--text-faint)]">
                      Business hours
                    </span>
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
              className={`${ui.surfaceCard} flex items-start gap-[0.8rem] bg-[linear-gradient(145deg,rgba(255,245,238,0.94),rgba(246,234,223,0.86))] p-[1.4rem]`}
              data-reveal
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--accent)] text-white max-[780px]:h-[2.8rem] max-[780px]:w-[2.8rem]">
                <MessageCircle size={22} />
              </div>
              <div className="flex flex-col gap-[0.15rem]">
                <strong>WhatsApp enquiries</strong>
                <p className="m-0 mt-[0.35rem] text-[color:var(--text-soft)] leading-[1.7]">
                   Quick checks for stock, brands, and product photos.
                </p>
              </div>
            </a>

            <div className="grid gap-[1.35rem] max-[780px]:gap-[1.3rem]">
              {STORES.map((store, index) => (
                <article
                  key={store.name}
                  className="flex min-h-[15.5rem] flex-col gap-[0.72rem] overflow-hidden rounded-[1.6rem] border border-[color:var(--border)] bg-white/80 p-[1.55rem] px-[1.65rem] shadow-[0_24px_70px_rgba(39,24,12,0.08)] transition-[transform,box-shadow,border-color,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.014] max-[780px]:min-h-0 max-[780px]:rounded-[1.5rem] max-[780px]:p-4 max-[560px]:rounded-[1.25rem] max-[560px]:p-[0.88rem] max-[380px]:p-[0.82rem]"
                  data-reveal
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <span className={ui.chip}>{store.type}</span>
                  <h2 className="m-0 mt-[0.15rem] font-display text-[clamp(1.5rem,2vw,1.9rem)] leading-[1.04]">
                    {store.name}
                  </h2>
                  <p className="mt-[0.2rem] grid gap-[0.5rem] text-[color:var(--text-soft)] leading-[1.78]">
                    <span>{store.address}</span>
                    <span>{store.city}</span>
                  </p>
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-start gap-[0.55rem] text-[0.92rem] font-bold text-[color:var(--accent)]"
                  >
                    <MapPin size={15} />
                    Open in Maps
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div className={`${ui.surfaceCard} self-start p-[1.5rem]`} data-reveal="right">
            <div className="max-w-[36rem]">
              <p className="inline-flex items-center gap-3 text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-[color:var(--accent)] before:h-px before:w-[1.85rem] before:bg-current before:content-['']">
                WhatsApp enquiry
              </p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl">Send an enquiry</h2>
              <p className="mt-3 text-[color:var(--text-soft)]">
                Share the product range, quantity, and any sizing or finish notes.
              </p>
            </div>

            {sent ? (
              <div className={`${ui.surfaceCard} mt-8 border text-center`}>
                <CheckCircle size={34} className="mx-auto text-[color:var(--sage)]" />
                <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)]">
                  WhatsApp message ready
                </h2>
                <p className="mx-auto mt-3 max-w-[38rem] leading-[1.8] text-[color:var(--text-soft)]">
                  If WhatsApp did not open, you can still message the team directly at{" "}
                  <a href={BRAND.whatsappHref} className="font-semibold text-[color:var(--accent)]">
                    {BRAND.phone}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">Full name *</span>
                    <input
                      className={ui.field}
                      value={form.name}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, name: event.target.value }))
                      }
                      placeholder="Your name"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">Phone</span>
                    <input
                      className={ui.field}
                      value={form.phone}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, phone: event.target.value }))
                      }
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </label>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">Email</span>
                    <input
                      className={ui.field}
                      type="email"
                      value={form.email}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, email: event.target.value }))
                      }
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
                    className={ui.fieldArea}
                    value={form.message}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, message: event.target.value }))
                    }
                    placeholder="Tell us the range, quantity, finish, delivery location, or any workshop requirement."
                    required
                  />
                </label>

                <button type="submit" className={`${ui.buttonBase} ${ui.buttonPrimary} w-full`}>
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
