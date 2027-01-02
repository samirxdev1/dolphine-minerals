import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import HeroSection from "@/components/sections/HeroSection";
import WorldMapSection from "@/components/sections/WorldMapSection";
import StatStrip from "@/components/ui/StatStrip";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/motion/Reveal";
import ImageSlider from "@/components/ui/ImageSlider";
import Button from "@/components/ui/Button";
import { products } from "@/data/products";
import { applications } from "@/data/applications";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  FlaskConical,
  Gauge,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Quartz sand for water treatment", // PLACEHOLDER: confirm preferred page title
  description:
    "Dolphin supplies washed, graded quartz sand as filter media for municipal water, effluent and sewage treatment plants. Samples on request.", // PLACEHOLDER
};

// PLACEHOLDER — replace with verified figures
const homeStats = [
  { value: 500, suffix: "+", label: "Industrial clients" },
  { value: 20, suffix: "+", label: "Years in operation" },
  { value: 99, suffix: ".5% SiO₂", label: "Typical purity" },
];

// PLACEHOLDER — confirm final wording with client
const whyUsFeatures = [
  {
    icon: ShieldCheck,
    heading: "Tested purity",
    body: "Each batch is tested for SiO₂, moisture, and particle distribution before it leaves site. You get the grade on the spec sheet.",
  },
  {
    icon: Truck,
    heading: "Bulk supply",
    body: "Stockpile capacity and a steady production line let us cover recurring bulk orders and one-off project volumes.",
  },
  {
    icon: FlaskConical,
    heading: "Technical support",
    body: "Our team helps you pick the right grade and ships a sample before you commit to a full order.",
  },
  {
    icon: Gauge,
    heading: "Tight grading",
    body: "Washing and screening keep particle size distribution within the tolerances filtration, glass, and foundry work need.",
  },
];

export default function HomePage() {
  const featuredProducts = products.slice(0, 3);
  const featuredApp = applications.find((app) => app.slides);
  const otherApps = applications.filter((app) => app !== featuredApp);

  return (
    <>
      {/* 1. Hero */}
      <HeroSection
        size="full"
        eyebrow="Water treatment & purification"
        heading="Clean water starts with the"
        headingAccent="right sand."
        subtext="We supply washed, graded quartz sand as filter media for municipal water, effluent and sewage treatment plants. Bulk orders, tested batches, delivery to spec."
        backgroundImage="/images/hero-poster.webp"
        backgroundAlt="Quartz sand pouring from a conveyor onto a stockpile"
        backgroundVideo="/videos/hero-loop.mp4"
        sandSource={{ x: 0.71, y: 0.27 }}
        ctas={[
          { label: "Request a quote", href: "/contact", variant: "primary" },
          {
            label: "Water treatment uses",
            href: "/applications#water-treatment",
            variant: "secondary-on-dark",
          },
        ]}
      />

      {/* 2. Stat strip */}
      <StatStrip stats={homeStats} className="border-t-0" />

      {/* 3. About strip — intro with image */}
      <section className="py-20 md:py-28 bg-[var(--color-white)]">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <Reveal>
              <div>
                <SectionHeading
                  label="About Dolphin"
                  heading="A supplier built around one product, done right."
                  subtext="We produce quartz sand to fixed specifications and ship it in the volumes industrial buyers need — from water treatment to glass."
                />
                <p className="mt-6 max-w-[55ch] text-[var(--color-muted)] text-[16px] leading-[1.7] md:text-[17px]">
                  {/* PLACEHOLDER */}
                  We run our own extraction site and processing line, so quality is controlled end to end. That is how we keep grades consistent at scale.
                </p>
                <div className="mt-8">
                  <Button href="/about" variant="secondary" size="md">
                    Learn about our story
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] shadow-[var(--shadow-card)]">
                  <ImageWithSkeleton
                    src="/images/about.webp"
                    alt="Dolphin processing operations" // PLACEHOLDER
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {/* Sand-color accent block */}
                <div
                  aria-hidden
                  className="absolute -bottom-6 -left-6 h-24 w-24 rounded-[12px] bg-[var(--color-sand)] -z-0"
                />
                <div
                  aria-hidden
                  className="absolute -top-6 -right-6 h-16 w-16 rounded-[12px] border-2 border-[var(--color-accent)] -z-0"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4. Products preview */}
      <section className="py-20 md:py-28 bg-[var(--color-surface)]">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="flex-1">
              <SectionHeading
                label="Our products"
                heading="Grades and mesh sizes, by the tonne."
                subtext="A full range of washed and screened grades. 25 kg bags or 1 t bulk bags. Samples on request." /* PLACEHOLDER: confirm pack sizes */
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 font-heading font-semibold text-[var(--color-accent)] text-[14px] uppercase tracking-widest transition-colors duration-200 hover:text-[var(--color-accent-hover)]"
              >
                View all products
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, i) => (
              <Reveal key={product.id} delay={i * 0.08}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Applications */}
      <section className="py-20 md:py-28 bg-[var(--color-white)]">
        <Container>
          <Reveal>
            <SectionHeading
              label="Applications"
              heading="Where our sand is used."
              subtext="Municipal water treatment, glass production, foundries, construction aggregate. Quartz sand sits at the core of each."
              align="center"
            />
          </Reveal>

          {featuredApp?.slides && (
            <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
              <Reveal>
                <ImageSlider
                  slides={featuredApp.slides}
                  label={`${featuredApp.title} photos`}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </Reveal>
              <Reveal delay={0.15}>
                <h3 className="font-heading font-bold text-[var(--color-primary)] text-[24px] leading-[1.2] md:text-[32px]">
                  {featuredApp.title}
                </h3>
                <p className="mt-4 max-w-[55ch] text-[var(--color-muted)] text-[16px] leading-[1.7] md:text-[17px]">
                  {featuredApp.description}
                </p>
                <div className="mt-8">
                  <Button
                    href={`/applications#${featuredApp.id}`}
                    variant="secondary"
                    size="md"
                  >
                    See water treatment uses
                  </Button>
                </div>
              </Reveal>
            </div>
          )}

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherApps.map((app, i) => (
              <Reveal key={app.id} delay={i * 0.08}>
                <Link
                  href={`/applications#${app.id}`}
                  className="group block overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-[var(--color-white)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
                >
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithSkeleton
                      src={app.imageSrc}
                      alt={app.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Gradient overlay */}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/80 via-[var(--color-primary)]/10 to-transparent"
                    />
                    {/* Title overlay */}
                    <h3 className="absolute bottom-4 left-4 right-4 font-heading font-bold text-[var(--color-white)] text-[18px] leading-[1.3]">
                      {app.title}
                    </h3>
                  </div>
                  <div className="p-5">
                    <p className="line-clamp-3 text-[var(--color-muted)] text-[14px] leading-[1.6]">
                      {app.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 font-heading font-semibold text-[var(--color-accent)] text-[13px] uppercase tracking-widest transition-colors duration-200 group-hover:text-[var(--color-accent-hover)]">
                      Learn more
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Countries we serve — world map */}
      <WorldMapSection />

      {/* 7. Why us */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-[var(--color-surface)]">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  label="Why Dolphin"
                  heading="What clients get from working with us."
                  subtext="Buyers stay with us because orders arrive on grade, on volume, and on time."
                />
                <div className="mt-8">
                  <Button href="/about" variant="primary" size="md">
                    About our operations
                  </Button>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {whyUsFeatures.map(({ icon: Icon, heading, body }, i) => (
                <Reveal key={heading} delay={i * 0.08}>
                  <div className="group h-full rounded-[16px] border border-[var(--color-border)] bg-[var(--color-white)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] bg-[var(--color-accent)]/10 text-[var(--color-accent)] transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-white">
                      <Icon size={20} strokeWidth={2} aria-hidden />
                    </div>
                    <h3 className="mb-2 font-heading font-bold text-[var(--color-primary)] text-[18px] leading-[1.3]">
                      {heading}
                    </h3>
                    <p className="text-[var(--color-muted)] text-[14px] leading-[1.6]">
                      {body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Enquiry CTA */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-[var(--color-primary)]">
        {/* Decorative background image */}
        <div aria-hidden className="absolute inset-0 opacity-20">
          <Image
            src="/images/warehouse-packaging.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary)]/95 to-[var(--color-primary)]/80"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div>
                <p className="mb-4 font-heading font-semibold text-[var(--color-sand)] text-[12px] uppercase tracking-[0.2em]">
                  Ready to order?
                </p>
                <h2 className="font-heading font-bold text-[var(--color-white)] text-[28px] leading-[1.15] sm:text-[36px] md:text-[48px]">
                  Got a specification? Let us quote it.
                </h2>
                <p className="mt-5 max-w-[55ch] text-white/80 text-[16px] leading-[1.7] md:text-[17px]">
                  Send your requirement and we reply within one business day. Samples and data sheets on request.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex flex-col gap-3 md:items-end">
                <Button href="/contact" variant="primary" size="lg">
                  Get in touch
                </Button>
                <Button
                  href="/products"
                  variant="secondary-on-dark"
                  size="lg"
                >
                  Browse products
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
