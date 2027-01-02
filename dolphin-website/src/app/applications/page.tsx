import type { Metadata } from "next";
import Image from "next/image";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import HeroSection from "@/components/sections/HeroSection";
import Container from "@/components/layout/Container";
import ImageSlider from "@/components/ui/ImageSlider";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { applications } from "@/data/applications";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "How Dolphin quartz sand is used: water filtration, glass manufacturing, construction, foundry casting.", // PLACEHOLDER
};

// Key bullet points per application — PLACEHOLDER
const applicationHighlights: Record<string, string[]> = {
  "water-treatment": [
    "Municipal water treatment plants",
    "Effluent treatment (ETP) systems",
    "Sewage treatment (STP) facilities",
    "Industrial water filtration",
  ],
  "swimming-pools": [
    "Commercial and residential pools",
    "Acid-washed, low-fines product",
    "Extended filter lifespan",
    "Meets pool industry standards",
  ],
  "industrial-plants": [
    "Chemical processing feedstock",
    "Sandblasting and surface prep",
    "Metallurgical flux material",
    "Thermal insulation applications",
  ],
  "construction-glass": [
    "Structural concrete aggregate",
    "Flat and container glass production",
    "Mortar and rendering systems",
    "Specialty optical glass",
  ],
};

export default function ApplicationsPage() {
  return (
    <>
      <HeroSection
        size="page"
        eyebrow="Applications"
        heading="Where quartz sand"
        headingAccent="does the work."
        subtext="Quartz sand is a core raw material in several industrial processes. Here are the sectors we supply." // PLACEHOLDER
        backgroundImage="/images/applications.webp"
        backgroundAlt="Industrial applications of quartz sand"
      />

      {/* Application entries — alternating layout */}
      <section className="py-20 md:py-28 bg-[var(--color-white)]">
        <Container>
          <div className="flex flex-col gap-24 md:gap-32">
            {applications.map((app, i) => {
              const isEven = i % 2 === 0;
              const highlights = applicationHighlights[app.id] ?? [];
              return (
                <div
                  key={app.id}
                  id={app.id}
                  className="grid scroll-mt-24 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
                >
                  {/* Image — alternates sides on desktop */}
                  <Reveal className={isEven ? undefined : "lg:order-last"}>
                    <div className="relative">
                      {app.slides ? (
                        <ImageSlider
                          slides={app.slides}
                          label={`${app.title} photos`}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      ) : (
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] shadow-[var(--shadow-card)]">
                          <ImageWithSkeleton
                            src={app.imageSrc}
                            alt={app.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 hover:scale-105"
                          />
                        </div>
                      )}
                      {/* Accent decoration */}
                      <div
                        aria-hidden
                        className={`absolute h-20 w-20 rounded-[12px] ${
                          i % 2 === 0
                            ? "bg-[var(--color-sand)] -bottom-6 -left-6"
                            : "border-2 border-[var(--color-accent)] -top-6 -right-6"
                        } -z-10 hidden md:block`}
                      />
                    </div>
                  </Reveal>

                  {/* Text */}
                  <Reveal delay={0.15}>
                    <div>
                      <p className="mb-3 font-heading font-semibold text-[var(--color-accent)] text-[12px] uppercase tracking-[0.2em]">
                        Application · 0{i + 1}
                      </p>
                      <h2 className="font-heading font-bold text-[var(--color-primary)] text-[26px] leading-[1.15] sm:text-[32px] md:text-[44px]">
                        {app.title}
                      </h2>
                      <p className="mt-5 text-[var(--color-muted)] text-[16px] leading-[1.7] md:text-[17px] max-w-[55ch]">
                        {app.description}
                      </p>

                      {highlights.length > 0 && (
                        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-3"
                            >
                              <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                                <Check size={12} strokeWidth={3} aria-hidden />
                              </span>
                              <span className="text-[var(--color-text)] text-[14px] leading-[1.6]">
                                {h}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-8">
                        <Button
                          href="/contact"
                          variant="secondary"
                          size="md"
                        >
                          Discuss this application
                        </Button>
                      </div>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA strip */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-[var(--color-primary)]">
        <div aria-hidden className="absolute inset-0 opacity-20">
          <Image
            src="/images/app-industrial-plant.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary)]/90 to-[var(--color-primary)]/60"
        />

        <Container className="relative z-10 text-center">
          <Reveal>
            <h2 className="mx-auto max-w-[40ch] font-heading font-bold text-[var(--color-white)] text-[28px] leading-[1.15] sm:text-[36px] md:text-[48px]">
              Not sure which grade fits your process?
            </h2>
            <p className="mx-auto mt-5 max-w-[55ch] text-white/80 text-[16px] leading-[1.7] md:text-[17px]">
              Our team can advise on the right product and send samples for evaluation. {/* PLACEHOLDER */}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href="/contact" variant="primary" size="lg">
                Get in touch
              </Button>
              <Button href="/products" variant="secondary-on-dark" size="lg">
                Browse products
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
