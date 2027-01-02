import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import Container from "@/components/layout/Container";
import Reveal from "@/components/motion/Reveal";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { siteContact } from "@/data/site";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send an enquiry for Dolphin quartz sand products, pricing, or samples. We reply within one business day.", // PLACEHOLDER
};

const contactItems = [
  {
    icon: MapPin,
    label: "Address",
    value: siteContact.address,
    href: undefined,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteContact.phone,
    href: `tel:${siteContact.phone}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteContact.email,
    href: `mailto:${siteContact.email}`,
  },
  {
    icon: Clock,
    label: "Office hours",
    value: siteContact.hours,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <HeroSection
        size="page"
        eyebrow="Contact us"
        heading="Tell us"
        headingAccent="what you need."
        subtext="Fill in the form and we reply within one business day. For urgent enquiries, call the number below."
      />

      <section className="py-20 md:py-28 bg-[var(--color-white)]">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            {/* Enquiry form */}
            <Reveal>
              <div className="rounded-[20px] border border-[var(--color-border)] bg-[var(--color-white)] p-8 shadow-[var(--shadow-card)] md:p-10">
                <p className="mb-2 font-heading font-semibold text-[var(--color-accent)] text-[12px] uppercase tracking-[0.2em]">
                  Send an enquiry
                </p>
                <h2 className="font-heading font-bold text-[var(--color-primary)] text-[24px] leading-[1.2] sm:text-[28px] md:text-[32px]">
                  Send an enquiry.
                </h2>
                <p className="mt-2 text-[var(--color-muted)] text-[14px]">
                  Fields marked * are required.
                </p>
                <EnquiryForm className="mt-8" />
              </div>
            </Reveal>

            {/* Contact details */}
            <Reveal delay={0.15}>
              <div className="lg:sticky lg:top-28">
                <p className="mb-2 font-heading font-semibold text-[var(--color-accent)] text-[12px] uppercase tracking-[0.2em]">
                  Contact details
                </p>
                <h2 className="font-heading font-bold text-[var(--color-primary)] text-[24px] leading-[1.2] sm:text-[28px] md:text-[32px]">
                  Reach us directly.
                </h2>
                <p className="mt-2 max-w-[40ch] text-[var(--color-muted)] text-[14px] leading-[1.6]">
                  Prefer to talk? Call or email the team. We are happy to walk through your requirement.
                </p>

                <ul className="mt-8 flex flex-col gap-5">
                  {contactItems.map(({ icon: Icon, label, value, href }) => (
                    <li key={label}>
                      <div className="group flex items-start gap-4 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors duration-200 hover:border-[var(--color-accent)]/40">
                        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-accent)]/10 text-[var(--color-accent)] transition-colors duration-200 group-hover:bg-[var(--color-accent)] group-hover:text-white">
                          <Icon size={18} aria-hidden />
                        </div>
                        <div className="flex flex-col">
                          <p className="font-heading font-semibold text-[var(--color-primary)] text-[11px] uppercase tracking-[0.15em]">
                            {label}
                          </p>
                          {href ? (
                            <a
                              href={href}
                              className="mt-1 text-[var(--color-text)] text-[15px] leading-[1.5] transition-colors duration-200 hover:text-[var(--color-accent)]"
                            >
                              {value}
                            </a>
                          ) : (
                            <p className="mt-1 text-[var(--color-text)] text-[15px] leading-[1.5]">
                              {value}
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
