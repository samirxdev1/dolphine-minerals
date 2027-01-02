import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/ui/ProductCard";
import SpecTable from "@/components/ui/SpecTable";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { products } from "@/data/products";
import { FileText, Download, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Dolphin quartz sand grades, mesh sizes, and typical SiO₂ values. Request a spec sheet or a sample.", // PLACEHOLDER
};

const specRows = products.map((p) => ({
  name: p.name,
  grade: p.grade,
  mesh: p.mesh,
  sio2: p.sio2,
  description: p.description,
}));

const requestOptions = [
  {
    icon: FileText,
    title: "Specification sheet",
    body: "Technical data per grade. Chemical analysis and typical applications.", // PLACEHOLDER
    cta: { label: "Request a sheet", href: "/contact" },
  },
  {
    icon: Download,
    title: "Product sample",
    body: "A physical sample of the grade you need for lab testing before a full order.", // PLACEHOLDER
    cta: { label: "Request a sample", href: "/contact" },
  },
  {
    icon: Phone,
    title: "Direct consultation",
    body: "Talk to our team about application, volume, and delivery.", // PLACEHOLDER
    cta: { label: "Contact us", href: "/contact" },
  },
];

export default function ProductsPage() {
  return (
    <>
      <HeroSection
        size="page"
        eyebrow="Our products"
        heading="Quartz sand grades,"
        headingAccent="by spec."
        subtext="A range of grades and mesh sizes, all washed and screened to fixed tolerances. Ask for a spec sheet or pricing." // PLACEHOLDER
        backgroundImage="/images/product-cards.webp"
        backgroundAlt="Quartz sand products"
        ctas={[
          { label: "Request a quote", href: "/contact", variant: "primary" },
        ]}
      />

      {/* Product grid */}
      <section className="py-20 md:py-28 bg-[var(--color-white)]">
        <Container>
          <Reveal>
            <SectionHeading
              label="Product range"
              heading="Pick by grade or application."
              subtext="All products available in 25 kg bags and 1 t bulk bags. Samples on request." // PLACEHOLDER: confirm pack sizes
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <Reveal key={product.id} delay={i * 0.08}>
                <div id={product.id}>
                  <ProductCard product={product} />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Specification table */}
      <section className="py-20 md:py-28 bg-[var(--color-surface)]">
        <Container>
          <Reveal>
            <SectionHeading
              label="Specification overview"
              heading="Side-by-side comparison."
              subtext="Use the table to compare grades. Full data sheets available on request." // PLACEHOLDER
            />
          </Reveal>

          <Reveal className="mt-12">
            <SpecTable
              rows={specRows}
              caption="Dolphin product specification overview"
            />
          </Reveal>

          <p className="mt-4 text-[13px] leading-[1.5] text-[var(--color-muted)]">
            All figures are nominal values. {/* PLACEHOLDER — add ISO/ASTM reference */}
          </p>
        </Container>
      </section>

      {/* Request options */}
      <section className="py-20 md:py-28 bg-[var(--color-white)]">
        <Container>
          <Reveal>
            <SectionHeading
              label="Next steps"
              heading="How to get started."
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {requestOptions.map(({ icon: Icon, title, body, cta }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="group flex h-full flex-col rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[var(--color-accent)]/10 text-[var(--color-accent)] transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-white">
                    <Icon size={22} strokeWidth={2} aria-hidden />
                  </div>
                  <h3 className="mb-3 font-heading font-bold text-[var(--color-primary)] text-[20px] leading-[1.3]">
                    {title}
                  </h3>
                  <p className="mb-6 flex-1 text-[var(--color-muted)] text-[14px] leading-[1.6]">
                    {body}
                  </p>
                  <Button href={cta.href} variant="secondary" size="md">
                    {cta.label}
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
