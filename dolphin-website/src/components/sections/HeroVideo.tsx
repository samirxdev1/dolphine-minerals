"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface HeroVideoProps {
  src: string;
  paused: boolean;
}

/**
 * Silent background loop. Sits on top of a poster image and fades in once it is
 * really playing, so the hero looks complete if the video is slow or blocked.
 */
export default function HeroVideo({ src, paused }: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      video.pause();
      return;
    }
    // Only play while the hero is on screen
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {}); // autoplay blocked: the poster stays
      } else {
        video.pause();
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [paused]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setStarted(true)}
      className={cn(
        "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
        started ? "opacity-100" : "opacity-0"
      )}
    />
  );
}
