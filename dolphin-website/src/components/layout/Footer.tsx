import Link from "next/link";
import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import Container from "./Container";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import Waves from "@/components/ui/Waves";
import { applications } from "@/data/applications";
import { navLinks, siteContact, siteMeta } from "@/data/site";

const contactItems = [
  { icon: MapPin, label: "Address", value: siteContact.address },
  {
    icon: Phone,
    label: "Phone",
    value: siteContact.phone,
    href: `tel:${siteContact.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteContact.email,
    href: `mailto:${siteContact.email}`,
  },
  { icon: Clock, label: "Hours", value: siteContact.hours },
];

const headingClass =
  "mb-5 font-heading font-semibold text-[var(--color-sand)] text-[13px] leading-[1.4]";
const linkClass =
  "inline-block py-1 text-[15px] leading-[1.5] text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sand)]";

export default function Footer() {
  return (
    <footer className="relative bg-[var(--color-primary-deep)] text-white">
      {/* Waves rise over the end of the page above, echoing the hero */}
      <Waves
        front="var(--color-primary-deep)"
        className="bottom-full -mb-px h-12 md:h-16"
      />

      <Container className="relative pb-8 pt-14 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.6fr_0.7fr_1.2fr_1.5fr] lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-block"
              aria-label={`${siteMeta.name}, home`}
            >
              <Logo tone="light" withTagline className="w-[240px]" />
            </Link>
            <p className="mt-7 max-w-[36ch] text-[15px] leading-[1.7] text-white/75">
              {/* PLACEHOLDER */}
              Washed, graded quartz sand for water treatment plants, pool
              filtration and industry, supplied in bulk.
            </p>
            <div className="mt-7">
              <Button href="/contact" variant="primary" size="md">
                Get a quote
              </Button>
            </div>
          </div>

          {/* Pages */}
          <nav aria-label="Footer">
            <h2 className={headingClass}>Explore</h2>
            <ul className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Applications */}
          <nav aria-label="Applications">
            <h2 className={headingClass}>Applications</h2>
            <ul className="flex flex-col gap-1.5">
              {applications.map((app) => (
                <li key={app.id}>
                  <Link href={`/applications#${app.id}`} className={linkClass}>
                    {app.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h2 className={headingClass}>Get in touch</h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[8px] bg-white/[0.07] text-[var(--color-sand)]">
                    <Icon size={17} aria-hidden />
                  </span>
                  <span className="min-w-0 text-[15px] leading-[1.5]">
                    <span className="sr-only">{label}: </span>
                    {href ? (
                      <a href={href} className={`${linkClass} break-words`}>
                        {value}
                      </a>
                    ) : (
                      <span className="text-white/75">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between gap-6 border-t border-white/10 pt-6">
          <p className="text-[13px] leading-[1.6] text-white/65">
            &copy; {new Date().getFullYear()} {siteContact.company}. All rights
            reserved.
          </p>
          <a
            href="#top"
            className="inline-flex min-h-[44px] flex-shrink-0 items-center gap-2 text-[14px] font-medium text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sand)]"
          >
            Back to top
            <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </Container>
    </footer>
  );
}
