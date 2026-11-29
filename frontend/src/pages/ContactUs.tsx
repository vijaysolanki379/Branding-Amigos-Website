
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageShell } from "@/components/landing/PageShell";
import { Reveal } from "@/components/landing/Reveal";
import { ConsultationForm } from "@/components/landing/ConsultationForm";
import { useMeta, usePageContent } from "@/lib/content";

const WA_URL = `https://wa.me/917984568245?text=${encodeURIComponent(
  "Hi Branding Amigos! I'd like to discuss growing my business."
)}`;

export default function ContactUs() {
  const page = usePageContent("contact");
  const site = usePageContent("site");
  useMeta(page.meta_title, page.meta_description);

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
      <div data-testid="contact-page" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.28em] text-[#8B93B8]">
            <span className="text-[#FF5A36]">[</span>{" "}
            <span className="text-[#475569]">CONTACT US</span>{" "}
            <span className="text-[#FF5A36]">]</span>
          </p>

          <h1 className="mt-5 font-heading text-4xl leading-[1.1] tracking-tight text-[#0A0D2C] sm:text-5xl lg:text-6xl">
            {page.page_title}{" "}
            <em className="italic text-[#3535D6]">{page.page_title_accent}</em>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-[#475569] sm:text-lg">
            {page.page_sub}
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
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
                <a key={item.label} href={item.href} data-testid={item.testId} className="block">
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
                <p className="mt-1 text-sm font-semibold">Chat with us on WhatsApp</p>
              </div>
              <Phone className="h-7 w-7 shrink-0" aria-hidden />
            </a>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <ConsultationForm />
            </Reveal>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
