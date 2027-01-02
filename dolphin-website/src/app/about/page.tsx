import type { Metadata } from "next";
import Image from "next/image";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import HeroSection from "@/components/sections/HeroSection";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import StatStrip from "@/components/ui/StatStrip";
import Button from "@/components/ui/Button";
import { motionTokens } from "@/lib/motion";
import { Target, Sparkles, Handshake, Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Dolphin is a quartz sand supplier. Here is who we are, how we work, and the team behind the operation.", // PLACEHOLDER
};

const aboutStats = [
  { value: 20, suffix: "+", label: "Years in operation" },
  { value: 500, suffix: "+", label: "Industrial clients" },
  { value: 50, suffix: "k+ tonnes", label: "Annual capacity" },
];

const values = [
  {
    icon: Target,
    heading: "Consistent quality",
    body: "Every batch is tested against the spec sheet before dispatch: purity, moisture, particle distribution.", // PLACEHOLDER
  },
  {
    icon: Sparkles,
    heading: "Reliable supply",
    body: "Stockpile capacity and a stable extraction line keep recurring and one-off orders on schedule.", // PLACEHOLDER
  },
  {
    icon: Handshake,
    heading: "Long-term partnerships",
    body: "We work as a supply partner. We learn your process and adapt the product to fit it.", // PLACEHOLDER
  },
  {
    icon: Leaf,
    heading: "Responsible operations",
    body: "Land stewardship at site, water recycling in processing. We plan for the long term.", // PLACEHOLDER
  },
];

const team = [
  { name: "Name Surname", title: "Managing Director" }, // PLACEHOLDER
  { name: "Name Surname", title: "Operations Manager" }, // PLACEHOLDER
  { name: "Name Surname", title: "Quality Assurance Lead" }, // PLACEHOLDER
];

export default function AboutPage() {
  return (
    <>
      <HeroSection
        size="page"
        eyebrow="About Dolphin"
        heading="A quartz sand supplier,"
        headingAccent="built to spec."
        subtext="We started with one product and a simple promise: deliver the grade our clients specified, on time. That is still the job." // PLACEHOLDER
        backgroundImage="/images/about.webp"
        backgroundAlt="Dolphin operations"
      />

      <StatStrip stats={aboutStats} />

      {/* Company story */}
      <section className="py-20 md:py-28 bg-[var(--color-white)]">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Reveal delay={0.1}>
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] shadow-[var(--shadow-card)]">
                  <ImageWithSkeleton
                    src="/images/about.webp"
                    alt="Dolphin processing facility" // PLACEHOLDER
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div
                  aria-hidden
                  className="absolute -bottom-6 -right-6 hidden h-32 w-32 rounded-[12px] bg-[var(--color-sand)] -z-0 md:block"
                />
              </div>
            </Reveal>

            <Reveal>
              <div>
                <SectionHeading
                  label="Our story"
                  heading="Quality first. Trust follows."
                />
                <div className="mt-6 space-y-5 text-[var(--color-muted)] text-[16px] leading-[1.7] md:text-[17px] max-w-[60ch]">
                  <p>
                    {/* PLACEHOLDER */}
                    Dolphin was set up to do one thing well: supply industrial buyers with quartz sand that matches the spec, order after order.
                  </p>
                  <p>
                    {/* PLACEHOLDER */}
                    From extraction through processing and dispatch, we run quality checks at each stage. Modern washing and screening equipment keeps grades consistent at bulk volumes.
                  </p>
                  <p>
                    {/* PLACEHOLDER */}
                    Clients today work in water treatment, construction, glass, foundries, and speciality chemicals. We add grades to the catalogue as their needs change.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-[var(--color-surface)]">
        <Container>
          <Reveal>
            <SectionHeading
              label="Our values"
              heading="How we operate."
              subtext="Four principles shape how we work with clients and run the site."
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, heading, body }, i) => (
              <Reveal key={heading} delay={i * motionTokens.stagger}>
                <div className="group h-full rounded-[16px] border border-[var(--color-border)] bg-[var(--color-white)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[var(--color-accent)]/10 text-[var(--color-accent)] transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-white">
                    <Icon size={22} strokeWidth={2} aria-hidden />
                  </div>
                  <h3 className="mb-3 font-heading font-bold text-[var(--color-primary)] text-[18px] leading-[1.3]">
                    {heading}
                  </h3>
                  <p className="text-[var(--color-muted)] text-[14px] leading-[1.6]">
                    {body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28 bg-[var(--color-white)]">
        <Container>
          <Reveal>
            <SectionHeading
              label="Leadership"
              heading="The people behind Dolphin."
              subtext="A team with decades of combined experience in mineral processing, industrial supply, and quality assurance." // PLACEHOLDER
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {team.map((member, i) => (
              <Reveal
                key={`${member.name}-${i}`}
                delay={i * motionTokens.stagger}
              >
                <div className="group rounded-[16px] border border-[var(--color-border)] bg-[var(--color-white)] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
                  <div className="relative mx-auto mb-5 h-28 w-28 overflow-hidden rounded-full border-4 border-[var(--color-surface)] shadow-sm">
                    <Image
                      src="/images/placeholder.jpg"
                      alt={member.name}
                      fill
                      unoptimized
                      className="object-cover"
                      sizes="112px"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-[var(--color-primary)] text-[18px]">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-heading font-semibold uppercase tracking-widest text-[var(--color-accent)] text-[12px]">
                    {member.title}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-[var(--color-primary)]">
        <Container className="text-center">
          <Reveal>
            <h2 className="mx-auto max-w-[40ch] font-heading font-bold text-[var(--color-white)] text-[26px] leading-[1.2] sm:text-[32px] md:text-[40px]">
              Ready to talk supply? Send us your spec.
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact" variant="primary" size="lg">
                Get in touch
              </Button>
              <Button
                href="/products"
                variant="secondary-on-dark"
                size="lg"
              >
                View products
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
