import Link from "next/link";
import Image from "next/image";
import Container from "./Container";
import { navLinks, siteContact, siteMeta } from "@/data/site";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--color-primary)] text-[var(--color-white)]">
      {/* Top decorative line */}
      <div
        aria-hidden
        className="absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[var(--color-sand)] to-transparent"
      />

      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center" aria-label={`${siteMeta.name}, home`}>
              <Image
                src="/images/logo.svg"
                alt="Dolphin"
                width={168}
                height={42}
                loading="lazy"
                className="h-9 w-auto md:h-10"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </Link>
            <p className="mt-4 max-w-[40ch] text-[var(--color-sand)]/90 text-[14px] leading-[1.6]">
              {siteMeta.tagline}
            </p>
            <p className="mt-4 max-w-[40ch] text-white/60 text-[13px] leading-[1.6]">
              {/* PLACEHOLDER */}
              Washed, graded quartz sand supplied in bulk to manufacturers, construction firms, and filtration specialists.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="mb-5 font-heading font-semibold text-[var(--color-sand)] text-[12px] uppercase tracking-[0.18em]">
              Navigation
            </p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-white/75 transition-colors duration-200 hover:text-[var(--color-white)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-5 font-heading font-semibold text-[var(--color-sand)] text-[12px] uppercase tracking-[0.18em]">
              Get in touch
            </p>
            <ul className="flex flex-col gap-4 text-[14px] text-white/75">
              <li className="flex items-start gap-3">
                <MapPin size={16} aria-hidden className="mt-0.5 flex-shrink-0 text-[var(--color-sand)]" />
                <span className="leading-[1.5]">{siteContact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} aria-hidden className="mt-0.5 flex-shrink-0 text-[var(--color-sand)]" />
                <a
                  href={`tel:${siteContact.phone}`}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {siteContact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} aria-hidden className="mt-0.5 flex-shrink-0 text-[var(--color-sand)]" />
                <a
                  href={`mailto:${siteContact.email}`}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {siteContact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} aria-hidden className="mt-0.5 flex-shrink-0 text-[var(--color-sand)]" />
                <span className="leading-[1.5]">{siteContact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-8 text-[12px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; 2025 {siteContact.company}. All rights reserved.
          </p>
          <p className="text-white/40">Built for industrial clients.</p>
        </div>
      </Container>
    </footer>
  );
}
