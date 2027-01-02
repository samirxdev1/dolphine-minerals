"use client";

import { useEffect, useRef, useState } from "react";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface Slide {
  src: string;
  alt: string;
  caption: string;
}

interface ImageSliderProps {
  slides: Slide[];
  label: string;
  sizes: string;
  className?: string;
}

const AUTOPLAY_MS = 4500;
const SWIPE_PX = 50;

const variants = {
  enter: (direction: number) => ({ x: `${direction * 100}%` }),
  center: { x: "0%" },
  exit: (direction: number) => ({ x: `${direction * -100}%` }),
};

const controlClass =
  "flex h-11 w-11 items-center justify-center rounded-[8px] text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white";

export default function ImageSlider({
  slides,
  label,
  sizes,
  className,
}: ImageSliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // hovered or focused

  const count = slides.length;
  const go = (step: number) =>
    setSlide(([i]) => [(i + step + count) % count, step]);

  // Autoplay; restarts its timer whenever the slide changes
  useEffect(() => {
    if (!playing || held || !inView || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(
      () => setSlide(([i]) => [(i + 1) % count, 1]),
      AUTOPLAY_MS
    );
    return () => clearTimeout(timer);
  }, [playing, held, inView, index, count]);

  // Fetch the neighbouring photos so they never slide in blank
  useEffect(() => {
    if (!inView) return;
    for (const step of [1, count - 1]) {
      new window.Image().src = slides[(index + step) % count].src;
    }
  }, [inView, index, count, slides]);

  const slide = slides[index];

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
      className={cn(
        "relative aspect-[4/3] overflow-hidden rounded-[16px] bg-[var(--color-primary)] shadow-[var(--shadow-card)]",
        className
      )}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: motionTokens.duration.reveal,
            ease: motionTokens.ease.motion,
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, { offset }) => {
            if (Math.abs(offset.x) > SWIPE_PX) go(offset.x < 0 ? 1 : -1);
          }}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          <ImageWithSkeleton
            src={slide.src}
            alt={slide.alt}
            fill
            sizes={sizes}
            draggable={false}
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[var(--color-primary)] via-[var(--color-primary)]/75 to-transparent p-3 pt-20 sm:p-4 sm:pt-20">
        <div className="pb-2 pl-1">
          <p
            aria-live={playing && !held ? "off" : "polite"}
            className="font-heading font-semibold text-white text-[14px] leading-[1.35] sm:text-[16px]"
          >
            {slide.caption}
          </p>
          <div aria-hidden className="mt-2.5 flex gap-1.5">
            {slides.map((s, i) => (
              <span
                key={s.src}
                className={cn(
                  "h-1 w-6 rounded-full transition-colors duration-200",
                  i === index ? "bg-[var(--color-sand)]" : "bg-white/40"
                )}
              />
            ))}
          </div>
        </div>

        <div className="pointer-events-auto flex flex-shrink-0">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            className={cn(controlClass, "motion-reduce:hidden")}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className={controlClass}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className={controlClass}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
