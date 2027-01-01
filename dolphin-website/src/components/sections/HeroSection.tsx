"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionTokens } from "@/lib/motion";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface HeroCta {
  label: string;
  href: string;
  variant: "primary" | "secondary" | "secondary-on-dark";
}

interface HeroSectionProps {
  heading: string;
  subtext?: string;
  eyebrow?: string;
  ctas?: HeroCta[];
  size?: "full" | "page";
  backgroundImage?: string;
  backgroundAlt?: string;
}

export default function HeroSection({
  heading,
  subtext,
  eyebrow,
  ctas,
  size = "full",
  backgroundImage,
  backgroundAlt = "",
}: HeroSectionProps) {
  const scopeRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const textTargets = [
        eyebrowRef.current,
        headingRef.current,
        bodyRef.current,
        ctasRef.current,
      ].filter(Boolean) as Element[];

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Image slow scale-in
        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            { scale: 1.15, opacity: 0 },
            {
              scale: 1.05,
              opacity: 1,
              duration: 1.1,
              ease: "power3.out",
            }
          );
        }

        // Text stagger entrance
        const delays = [0.2, 0.35, 0.6, 0.85];
        textTargets.forEach((el, i) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: motionTokens.distance + 8 },
            {
              opacity: 1,
              y: 0,
              duration: motionTokens.duration.reveal,
              delay: delays[i] ?? 0,
              ease: motionTokens.ease.gsap,
            }
          );
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(textTargets, { opacity: 1, y: 0 });
        if (imageRef.current) {
          gsap.set(imageRef.current, { opacity: 1, scale: 1.05 });
        }
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  return (
    <section
      ref={scopeRef}
      className={cn(
        "relative overflow-hidden bg-[var(--color-primary)]",
        size === "full"
          ? "flex min-h-svh items-center"
          : "flex items-center py-24 md:py-32"
      )}
    >
      {/* Background image with dark gradient overlay */}
      {backgroundImage && (
        <>
          <div ref={imageRef} className="absolute inset-0">
            <Image
              src={backgroundImage}
              alt={backgroundAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)]/95 via-[var(--color-primary)]/80 to-[var(--color-primary)]/40"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/80 via-transparent to-transparent"
          />
        </>
      )}

      <Container
        className={cn("relative z-10", size === "full" ? "py-16 md:py-24" : undefined)}
      >
        <div className="max-w-[720px]">
          {eyebrow && (
            <p
              ref={eyebrowRef}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-sand)]/30 bg-white/5 backdrop-blur-sm px-4 py-1.5 font-heading font-semibold text-[var(--color-sand)] text-[12px] uppercase tracking-[0.18em]"
            >
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--color-sand)]" />
              {eyebrow}
            </p>
          )}

          <h1
            ref={headingRef}
            className={cn(
              "font-heading font-bold text-[var(--color-white)] leading-[1.05] tracking-[-0.02em]",
              size === "full"
                ? "text-[34px] sm:text-[52px] md:text-[64px] lg:text-[76px]"
                : "text-[30px] sm:text-[38px] md:text-[52px]"
            )}
          >
            {heading}
          </h1>

          {subtext && (
            <p
              ref={bodyRef}
              className="mt-6 text-white/80 text-[17px] leading-[1.6] md:text-[19px] max-w-[60ch]"
            >
              {subtext}
            </p>
          )}

          {ctas && ctas.length > 0 && (
            <div ref={ctasRef} className="mt-10 flex flex-wrap gap-4">
              {ctas.map((cta) => (
                <Button
                  key={cta.label}
                  href={cta.href}
                  variant={cta.variant}
                  size="lg"
                >
                  {cta.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </Container>

      {/* Decorative sand accent line — full hero only */}
      {size === "full" && (
        <div
          aria-hidden
          className="absolute bottom-0 left-0 h-[4px] w-full bg-gradient-to-r from-[var(--color-sand)] via-[var(--color-sand)]/70 to-transparent"
        />
      )}

      {/* Scroll hint — full hero only */}
      {size === "full" && (
        <div
          aria-hidden
          className="absolute bottom-10 right-8 hidden md:flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--color-sand)]/80 font-heading font-semibold"
        >
          <span>Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-[var(--color-sand)]/80 to-transparent animate-pulse" />
        </div>
      )}
    </section>
  );
}
