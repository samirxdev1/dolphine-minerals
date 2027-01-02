import { cn } from "@/lib/utils";

// Each path repeats every 1440 units, so sliding by half its width loops seamlessly.
const layers = [
  {
    fill: "var(--color-accent)",
    opacity: 0.55,
    className: "wave wave-slow",
    d: "M0 48C240 8 480 8 720 48S1200 88 1440 48S1920 8 2160 48S2640 88 2880 48V120H0Z",
  },
  {
    fill: "var(--color-sand)",
    opacity: 0.9,
    className: "wave wave-mid",
    d: "M0 70C240 100 480 100 720 70S1200 40 1440 70S1920 100 2160 70S2640 40 2880 70V120H0Z",
  },
  {
    fill: "front",
    opacity: 1,
    className: "wave",
    d: "M0 88C240 64 480 64 720 88S1200 112 1440 88S1920 64 2160 88S2640 112 2880 88V121H0Z",
  },
];

interface WavesProps {
  /** Colour of the nearest wave: the background of the section it flows into */
  front: string;
  /** Position and height */
  className?: string;
}

/** Slow sand-and-water waves, used as a divider between sections. */
export default function Waves({ front, className }: WavesProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 overflow-hidden",
        className
      )}
    >
      {layers.map(({ fill, opacity, className: layerClass, d }) => (
        <svg
          key={fill}
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className={layerClass}
        >
          <path d={d} fill={fill === "front" ? front : fill} opacity={opacity} />
        </svg>
      ))}
    </div>
  );
}
