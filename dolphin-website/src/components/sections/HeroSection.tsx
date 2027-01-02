"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionTokens } from "@/lib/motion";
import { writeWithSand } from "@/lib/sandWriter";
import Container from "@/components/layout/Container";
import { Pause, Play } from "lucide-react";
import HeroVideo from "@/components/sections/HeroVideo";
import Waves from "@/components/ui/Waves";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const BACKGROUND_SCALE = 1.05; // once the entrance zoom has finished

interface HeroCta {
  label: string;
  href: string;
  variant: "primary" | "secondary" | "secondary-on-dark";
}

interface HeroSectionProps {
  heading: string;
  /** Closing words of the heading, set in the accent serif */
  headingAccent?: string;
  subtext?: string;
  eyebrow?: string;
  ctas?: HeroCta[];
  size?: "full" | "page";
  backgroundImage?: string;
  backgroundAlt?: string;
  /** Silent loop shown over backgroundImage, which should be its first frame (full hero only) */
  backgroundVideo?: string;
  /** Where sand pours in the background, as fractions of it; grains from there write the text (full hero only) */
  sandSource?: { x: number; y: number };
}

export default function HeroSection({
  heading,
  headingAccent,
  subtext,
  eyebrow,
  ctas,
  size = "full",
  backgroundImage,
  backgroundAlt = "",
  backgroundVideo,
  sandSource,
}: HeroSectionProps) {
  const [videoPaused, setVideoPaused] = useState(false);
  const scopeRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const eyebrowTextRef = useRef<HTMLSpanElement>(null);
  const sandRef = useRef<HTMLCanvasElement>(null);
  const sandWritten = size === "full" && sandSource !== undefined;

  // Returns a function that stops the writing and shows the finished text
  const startSandWriting = () => {
    const canvas = sandRef.current;
    const stage = stageRef.current;
    const elements = [
      eyebrowTextRef.current,
      headingRef.current,
      bodyRef.current,
    ].filter((el) => el !== null);
    if (!canvas || !stage || !sandSource) return;

    let cancelled = false;
    let stop = () => {};
    const finish = () => {
      if (cancelled) return;
      cancelled = true;
      stop();
      window.removeEventListener("resize", finish);
      elements.forEach((el) => (el.style.opacity = "1"));
    };

    // Take over from the CSS that hides the text until this runs
    elements.forEach((el) => {
      el.style.animation = "none";
      el.style.opacity = "0";
    });
    window.addEventListener("resize", finish); // letter positions are now wrong

    document.fonts.ready.then(() => {
      if (cancelled) return;
      const box = canvas.getBoundingClientRect();
      const photo = stage.getBoundingClientRect();
      // The background is still zooming in around the centre; aim for where it ends up
      const zoom = (BACKGROUND_SCALE * stage.offsetWidth) / photo.width;
      const settle = (now: number, size: number) =>
        size / 2 + (now - size / 2) * zoom;
      stop = writeWithSand({
        canvas,
        elements,
        source: {
          x: settle(photo.left - box.left + photo.width * sandSource.x, box.width),
          y: settle(photo.top - box.top + photo.height * sandSource.y, box.height),
        },
        onDone: finish,
      });
    }, finish);

    return finish;
  };

  useGSAP(
    () => {
      const textTargets = [
        eyebrowRef.current,
        sandWritten ? null : headingRef.current,
        sandWritten ? null : bodyRef.current,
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
              scale: BACKGROUND_SCALE,
              opacity: 1,
              duration: 1.1,
              ease: "power3.out",
            }
          );
        }

        const stopSand = sandWritten ? startSandWriting() : undefined;

        // Text stagger entrance
        const delays = [0.2, 0.35, 0.6, 0.85];
        textTargets.forEach((el, i) => {
          gsap.fromTo(
            el,
            {
              opacity: 0,
              // The label must hold still while sand is written into it
              y:
                sandWritten && el === eyebrowRef.current
                  ? 0
                  : motionTokens.distance + 8,
            },
            {
              opacity: 1,
              y: 0,
              duration: motionTokens.duration.reveal,
              delay: delays[i] ?? 0,
              ease: motionTokens.ease.gsap,
            }
          );
        });

        return stopSand;
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(textTargets, { opacity: 1, y: 0 });
        if (imageRef.current) {
          gsap.set(imageRef.current, { opacity: 1, scale: BACKGROUND_SCALE });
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
            {/* Full hero: a 16:9 box that covers the section and keeps the conveyor in view on phones */}
            <div
              ref={stageRef}
              className={size === "full" ? "hero-stage" : "absolute inset-0"}
            >
              <Image
                src={backgroundImage}
                alt={backgroundAlt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              {size === "full" && backgroundVideo && (
                <HeroVideo src={backgroundVideo} paused={videoPaused} />
              )}
            </div>
          </div>
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 bg-gradient-to-r from-[var(--color-primary)]/95",
              size === "full"
                ? "via-[var(--color-primary)]/80 to-[var(--color-primary)]/60 lg:via-[var(--color-primary)]/75 lg:to-[var(--color-primary)]/5"
                : "via-[var(--color-primary)]/80 to-[var(--color-primary)]/40"
            )}
          />
          {/* Keeps the navbar readable over the sky */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[var(--color-primary)]/80 to-transparent"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/80 via-transparent to-transparent"
          />
        </>
      )}

      <Container
        className={cn("relative z-10", size === "full" ? "pt-28 pb-32 md:pt-32 md:pb-40" : undefined)}
      >
        <div className="max-w-[720px]">
          {eyebrow && (
            <p
              ref={eyebrowRef}
              className="mb-4 font-accent font-medium italic text-[var(--color-sand)] text-[21px] leading-[1.3] md:mb-5 md:text-[26px]"
            >
              <span
                ref={eyebrowTextRef}
                className={sandWritten ? "sand-written" : undefined}
              >
                {eyebrow}
              </span>
            </p>
          )}

          <h1
            ref={headingRef}
            className={cn(
              sandWritten && "sand-written",
              "font-heading font-bold text-[var(--color-white)] tracking-[-0.02em]",
              size === "full"
                ? "text-[34px] sm:text-[52px] md:text-[64px] lg:text-[76px] leading-[1.05] sm:leading-[1.05] md:leading-[1.05] lg:leading-[1.05]"
                : "text-[30px] sm:text-[38px] md:text-[52px] leading-[1.1] sm:leading-[1.1] md:leading-[1.1]"
            )}
          >
            {heading}
            {headingAccent && (
              <>
                {" "}
                <span className="whitespace-nowrap font-accent font-medium italic tracking-[-0.01em] text-[var(--color-sand)]">
                  {headingAccent}
                </span>
              </>
            )}
          </h1>

          {subtext && (
            <p
              ref={bodyRef}
              className={cn(
                "mt-6 text-pretty text-white/80 text-[17px] leading-[1.6] md:text-[19px] max-w-[60ch]",
                sandWritten && "sand-written"
              )}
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

      {sandWritten && (
        <canvas
          ref={sandRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      )}

      {/* Sand and water waves — full hero only */}
      {size === "full" && (
        <Waves
          front="var(--color-surface)"
          className="-bottom-px h-20 md:h-28"
        />
      )}

      {size === "full" && backgroundVideo && (
        <button
          type="button"
          onClick={() => setVideoPaused((p) => !p)}
          aria-label={videoPaused ? "Play background video" : "Pause background video"}
          className="absolute bottom-24 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-[8px] bg-[var(--color-primary)]/70 text-white transition-colors duration-200 hover:bg-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:hidden md:bottom-32 md:right-8"
        >
          {videoPaused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      )}
    </section>
  );
}
