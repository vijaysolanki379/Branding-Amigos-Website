
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Mail, MapPin, Phone, Loader2, Send } from "lucide-react";
import { PageShell } from "@/components/landing/PageShell";
import { Reveal } from "@/components/landing/Reveal";
import { apiPost, ApiError } from "@/lib/api";
import { useMeta, usePageContent } from "@/lib/content";

const WA_URL = `https://wa.me/917984568245?text=${encodeURIComponent(
  "Hi Branding Amigos! I'd like to discuss growing my business."
)}`;

const SERVICES = [
  "SEO",
  "Social Media Marketing",
  "Google / Meta Ads",
  "Website Design & Development",
  "Content Marketing",
  "AI & Marketing Automation",
  "Not sure yet",
];

const BUDGETS = [
  "Under ₹10,000 / month",
  "₹10,000–₹25,000 / month",
  "₹25,000–₹50,000 / month",
  "₹50,000–₹1,00,000 / month",
  "Above ₹1,00,000 / month",
  "Not decided yet",
];

const FIELD =
  "mt-1.5 w-full rounded-lg border border-white/10 bg-[#080B25] px-3.5 py-2.5 text-sm text-white placeholder:text-[#737B9C] outline-none transition focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/20";

const LABEL =
  "block text-[10px] font-medium uppercase tracking-[0.16em] text-[#AAB1CB]";

export default function ContactUs() {
  const page = usePageContent("contact");
  const site = usePageContent("site");
  const navigate = useNavigate();

  useMeta(page.meta_title, page.meta_description);

  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    website: "",
    services: [] as string[],
    budget: "",
    goals: "",
  });

  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const update = (field: string, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const toggleService = (service: string) =>
    setForm((current) => ({
      ...current,
      services: current.services.includes(service)
        ? current.services.filter((item) => item !== service)
        : [...current.services, service],
    }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    setSending(true);
    setError("");

    try {
      await apiPost("/contact", {
        name: form.name.trim(),
        business: form.business.trim() || undefined,
        email: form.email.trim(),
        phone: form.phone.trim(),
        website: form.website.trim() || undefined,
        services: form.services,
        budget: form.budget || undefined,
        goals: form.goals.trim(),
      });

      navigate("/thank-you");
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) {
        setError("Please check your details and complete all required fields.");
      } else {
        setError(
          "We couldn't send your request right now. Please try again or contact us on WhatsApp."
        );
      }
    } finally {
      setSending(false);
    }
  };

  const info = [
    {
      icon: Mail,
      label: "Email",
      value: site.contact_email,
      href: `mailto:${site.contact_email}`,
      testId: "contact-page-email",
    },
    {
      icon: Phone,
      label: "Phone",
      value: site.contact_phone,
      href: `tel:${site.contact_phone.replace(/[^+\d]/g, "")}`,
      testId: "contact-page-phone",
    },
    {
      icon: MapPin,
      label: "Location",
      value: site.contact_location,
      testId: "contact-page-location",
    },
    {
      icon: Clock,
      label: "Business hours",
      value: site.contact_hours,
      testId: "contact-page-hours",
    },
  ];

  return (
    <PageShell>
      <div
        data-testid="contact-page"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.28em] text-[#8B93B8]">
            <span className="text-[#FF5A36]">[</span>{" "}
            <span className="text-[#475569]">CONTACT US</span>{" "}
            <span className="text-[#FF5A36]">]</span>
          </p>

          <h1 className="mt-5 font-heading text-4xl leading-[1.1] tracking-tight text-[#0A0D2C] sm:text-5xl lg:text-6xl">
            {page.page_title}{" "}
            <em className="italic text-[#3535D6]">
              {page.page_title_accent}
            </em>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-[#475569] sm:text-lg">
            {page.page_sub}
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">

          {/* LEFT SIDE */}
          <div className="flex h-full flex-col justify-between gap-3 lg:col-span-5">

            <div className="flex h-[88px] items-center rounded-2xl bg-[#10134A] px-7">
              <img
                src="/branding-amigos-logo-transparent.png"
                alt="Branding Amigos"
                className="h-auto w-[175px] object-contain"
                width="190"
                height="86"
              />
            </div>

            {info.map((item) => {
              const Icon = item.icon;

              const content = (
                <div className="flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#3535D6]/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10134A] text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>

                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#94A3B8]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0A0D2C]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  data-testid={item.testId}
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} data-testid={item.testId}>
                  {content}
                </div>
              );
            })}

            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-page-whatsapp"
              className="flex items-center justify-between gap-4 rounded-2xl bg-[#25D366] p-5 text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/80">
                  Fastest response
                </p>
                <p className="mt-1 text-sm font-semibold">
                  Chat with us on WhatsApp
                </p>
              </div>

              <Phone className="h-7 w-7 shrink-0" aria-hidden />
            </a>
          </div>

          {/* RIGHT SIDE — NATIVE FORM */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-2xl border border-[#1D254D] bg-[#0C1030] p-5 shadow-xl sm:p-6">

                <div className="mb-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.23em] text-[#FF5A36]">
                    LET'S BUILD YOUR GROWTH
                  </p>

                  <h2 className="mt-1.5 font-heading text-2xl text-white">
                    Request a free consultation
                  </h2>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#AAB1CB]">
                    Share your requirements and our team will get back to you
                    within one business day.
                  </p>
                </div>

                <form onSubmit={submit} className="space-y-3">

                  {/* NAME AND BUSINESS */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className={LABEL}>
                      Full name *
                      <input
                        required
                        minLength={2}
                        maxLength={120}
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Your name"
                        className={FIELD}
                      />
                    </label>

                    <label className={LABEL}>
                      Business / company
                      <input
                        maxLength={160}
                        autoComplete="organization"
                        value={form.business}
                        onChange={(e) => update("business", e.target.value)}
                        placeholder="Company name (optional)"
                        className={FIELD}
                      />
                    </label>

                    {/* EMAIL AND PHONE */}
                    <label className={LABEL}>
                      Business email *
                      <input
                        required
                        type="email"
                        maxLength={254}
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="you@company.com"
                        className={FIELD}
                      />
                    </label>

                    <label className={LABEL}>
                      Phone / WhatsApp *
                      <input
                        required
                        type="tel"
                        minLength={7}
                        maxLength={40}
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+91 98765 43210"
                        className={FIELD}
                      />
                    </label>

                    {/* WEBSITE AND BUDGET */}
                    <label className={LABEL}>
                      Website (optional)
                      <input
                        type="url"
                        maxLength={300}
                        autoComplete="url"
                        value={form.website}
                        onChange={(e) => update("website", e.target.value)}
                        placeholder="https://yourwebsite.com"
                        className={FIELD}
                      />
                    </label>

                    <label className={LABEL}>
                      Monthly marketing budget
                      <select
                        value={form.budget}
                        onChange={(e) => update("budget", e.target.value)}
                        className={FIELD}
                      >
                        <option value="" className="bg-[#0C1030]">
                          Select a range (optional)
                        </option>
                        {BUDGETS.map((budget) => (
                          <option
                            key={budget}
                            value={budget}
                            className="bg-[#0C1030]"
                          >
                            {budget}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {/* SERVICES */}
                  <fieldset>
                    <legend className={LABEL}>
                      Which services are you interested in?
                    </legend>

                    <div className="mt-2 grid gap-x-3 gap-y-2 sm:grid-cols-2">
                      {SERVICES.map((service) => (
                        <label
                          key={service}
                          className="flex cursor-pointer items-center gap-2 text-xs text-[#D7DCEF]"
                        >
                          <input
                            type="checkbox"
                            checked={form.services.includes(service)}
                            onChange={() => toggleService(service)}
                            className="h-4 w-4 shrink-0 accent-[#FF5A36]"
                          />
                          {service}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {/* GOALS */}
                  <label className={LABEL}>
                    Tell us about your goals / requirements *
                    <textarea
                      required
                      minLength={10}
                      maxLength={4000}
                      rows={3}
                      value={form.goals}
                      onChange={(e) => update("goals", e.target.value)}
                      placeholder="What are you looking to achieve? Tell us about your business and current challenges."
                      className={`${FIELD} resize-y`}
                    />
                  </label>

                  {error && (
                    <p
                      role="alert"
                      data-testid="contact-form-error"
                      className="rounded-lg border border-[#FF5A36]/30 bg-[#FF5A36]/10 px-4 py-3 text-sm text-[#FF9A83]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    data-testid="contact-form-submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF5A36] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF3E14] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending request…
                      </>
                    ) : (
                      <>
                        Send consultation request
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[10px] leading-relaxed text-[#7F88AA]">
                    Your details are used only to respond to your enquiry. We do
                    not sell your information.
                  </p>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
