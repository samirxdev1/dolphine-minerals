"use client";

import { useRef, useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import DottedMap from "dotted-map";
import Image from "next/image";

interface MapDot {
  start: { lat: number; lng: number; label?: string };
  end: { lat: number; lng: number; label?: string };
}

interface MapProps {
  dots?: MapDot[];
  lineColor?: string;
  dotColor?: string;
  originColor?: string;
  showLabels?: boolean;
  animationDuration?: number;
  loop?: boolean;
}

export function WorldMap({
  dots = [],
  lineColor = "#0F6FA8",
  dotColor = "#0B2A4340",
  originColor = "#D8C3A0",
  showLabels = true,
  animationDuration = 2.2,
  loop = true,
}: MapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  const map = useMemo(
    () => new DottedMap({ height: 100, grid: "diagonal" }),
    []
  );

  const svgMap = useMemo(
    () =>
      map.getSVG({
        radius: 0.24,
        color: dotColor,
        shape: "circle",
        backgroundColor: "transparent",
      }),
    [map, dotColor]
  );

  const projectPoint = (lat: number, lng: number) => {
    const x = (lng + 180) * (800 / 360);
    const y = (90 - lat) * (400 / 180);
    return { x, y };
  };

  const createCurvedPath = (
    start: { x: number; y: number },
    end: { x: number; y: number }
  ) => {
    const dx = end.x - start.x;
    const lift = Math.min(90, 40 + Math.abs(dx) * 0.18);
    const midX = (start.x + end.x) / 2;
    const midY = Math.min(start.y, end.y) - lift;
    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  // Origin point — first dot's start is used as the hub for the origin beacon.
  const origin = dots[0]?.start;
  const originPoint = origin ? projectPoint(origin.lat, origin.lng) : null;

  const staggerDelay = 0.35;
  const totalAnimationTime = dots.length * staggerDelay + animationDuration;
  const pauseTime = 1.6;
  const fullCycleDuration = totalAnimationTime + pauseTime;

  return (
    <div className="w-full aspect-[2/1] md:aspect-[2.5/1] lg:aspect-[2/1] bg-[var(--color-surface)] rounded-[12px] relative font-sans overflow-hidden">
      {/* Soft radial glow behind the map */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 55% 50%, rgba(15,111,168,0.08) 0%, rgba(15,111,168,0) 60%)",
        }}
      />

      <Image
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
        className="h-full w-full [mask-image:linear-gradient(to_bottom,transparent,white_8%,white_92%,transparent)] pointer-events-none select-none object-cover"
        alt="world map"
        height={495}
        width={1056}
        draggable={false}
        priority
      />

      <svg
        ref={svgRef}
        viewBox="0 0 800 400"
        className="w-full h-full absolute inset-0 pointer-events-auto select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="8%" stopColor={lineColor} stopOpacity="0.9" />
            <stop offset="92%" stopColor={lineColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="traveler-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="60%" stopColor={lineColor} stopOpacity="0.4" />
            <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
          </radialGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="1.2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="soft-glow">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Arc paths + moving traveller dot */}
        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);
          const d = createCurvedPath(startPoint, endPoint);

          const startTime = (i * staggerDelay) / fullCycleDuration;
          const drawEndTime =
            (i * staggerDelay + animationDuration) / fullCycleDuration;
          const holdTime = totalAnimationTime / fullCycleDuration;

          return (
            <g key={`path-group-${i}`}>
              {/* Faint baseline (always visible) */}
              <path
                d={d}
                fill="none"
                stroke={lineColor}
                strokeOpacity={0.12}
                strokeWidth={1}
              />

              {/* Animated drawing line */}
              <motion.path
                d={d}
                fill="none"
                stroke="url(#path-gradient)"
                strokeWidth={1.4}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={
                  loop
                    ? { pathLength: [0, 0, 1, 1, 0] }
                    : { pathLength: 1 }
                }
                transition={
                  loop
                    ? {
                        duration: fullCycleDuration,
                        times: [0, startTime, drawEndTime, holdTime, 1],
                        ease: [0.22, 1, 0.36, 1],
                        repeat: Infinity,
                      }
                    : {
                        duration: animationDuration,
                        delay: i * staggerDelay,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              />

              {loop && (
                <>
                  {/* Soft glow trailing the traveller */}
                  <motion.circle
                    r={7}
                    fill="url(#traveler-glow)"
                    initial={{ offsetDistance: "0%", opacity: 0 }}
                    animate={{
                      offsetDistance: ["0%", "0%", "100%", "100%", "100%"],
                      opacity: [0, 0, 0.9, 0, 0],
                    }}
                    transition={{
                      duration: fullCycleDuration,
                      times: [0, startTime, drawEndTime, holdTime, 1],
                      ease: [0.22, 1, 0.36, 1],
                      repeat: Infinity,
                    }}
                    style={{ offsetPath: `path('${d}')` }}
                  />
                  {/* The traveller dot */}
                  <motion.circle
                    r={2.6}
                    fill={lineColor}
                    filter="url(#glow)"
                    initial={{ offsetDistance: "0%", opacity: 0 }}
                    animate={{
                      offsetDistance: ["0%", "0%", "100%", "100%", "100%"],
                      opacity: [0, 0, 1, 0, 0],
                    }}
                    transition={{
                      duration: fullCycleDuration,
                      times: [0, startTime, drawEndTime, holdTime, 1],
                      ease: [0.22, 1, 0.36, 1],
                      repeat: Infinity,
                    }}
                    style={{ offsetPath: `path('${d}')` }}
                  />
                </>
              )}
            </g>
          );
        })}

        {/* Origin beacon (larger, sand-coloured, continuous pulse) */}
        {originPoint && origin && (
          <g>
            <circle
              cx={originPoint.x}
              cy={originPoint.y}
              r={4}
              fill={originColor}
              opacity={0.35}
              filter="url(#soft-glow)"
            >
              <animate
                attributeName="r"
                values="4;18;4"
                dur="2.6s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.55;0;0.55"
                dur="2.6s"
                repeatCount="indefinite"
              />
            </circle>
            <motion.g
              onHoverStart={() => setHoveredLocation(origin.label || "Origin")}
              onHoverEnd={() => setHoveredLocation(null)}
              className="cursor-pointer"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 400, damping: 12 }}
            >
              {/* Larger invisible hit target for easier hovering */}
              <circle
                cx={originPoint.x}
                cy={originPoint.y}
                r={10}
                fill="transparent"
              />
              <circle
                cx={originPoint.x}
                cy={originPoint.y}
                r={4}
                fill={originColor}
                stroke="#0B2A43"
                strokeWidth={1}
                filter="url(#glow)"
              />
            </motion.g>

            {showLabels && origin.label && hoveredLocation === origin.label && (
              <motion.g
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none"
              >
                <foreignObject
                  x={originPoint.x - 60}
                  y={originPoint.y - 38}
                  width={120}
                  height={28}
                >
                  <div className="flex items-center justify-center h-full">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--color-primary)] text-white border border-[var(--color-primary)] shadow-sm whitespace-nowrap">
                      {origin.label}
                    </span>
                  </div>
                </foreignObject>
              </motion.g>
            )}
          </g>
        )}

        {/* Destination markers */}
        {dots.map((dot, i) => {
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);

          return (
            <g key={`end-${i}`}>
              <motion.g
                onHoverStart={() =>
                  setHoveredLocation(dot.end.label || `Destination ${i}`)
                }
                onHoverEnd={() => setHoveredLocation(null)}
                className="cursor-pointer"
                whileHover={{ scale: 1.25 }}
                transition={{ type: "spring", stiffness: 400, damping: 12 }}
              >
                <circle
                  cx={endPoint.x}
                  cy={endPoint.y}
                  r={2.8}
                  fill={lineColor}
                  filter="url(#glow)"
                />
                <circle
                  cx={endPoint.x}
                  cy={endPoint.y}
                  r={2.8}
                  fill={lineColor}
                  opacity={0.5}
                >
                  <animate
                    attributeName="r"
                    values="2.8;14;2.8"
                    dur="2.8s"
                    begin={`${(i % 6) * 0.35}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.6;0;0.6"
                    dur="2.8s"
                    begin={`${(i % 6) * 0.35}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </motion.g>

              {showLabels && dot.end.label && hoveredLocation === dot.end.label && (
                <motion.g
                  key={`label-${i}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none"
                >
                  <foreignObject
                    x={endPoint.x - 60}
                    y={endPoint.y - 36}
                    width={120}
                    height={28}
                  >
                    <div className="flex items-center justify-center h-full">
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white text-[var(--color-primary)] border border-[var(--color-border)] shadow-sm whitespace-nowrap">
                        {dot.end.label}
                      </span>
                    </div>
                  </foreignObject>
                </motion.g>
              )}
            </g>
          );
        })}
      </svg>

      <AnimatePresence>
        {hoveredLocation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-4 left-4 bg-white/95 text-[var(--color-primary)] px-3 py-2 rounded-lg text-sm font-medium backdrop-blur-sm sm:hidden border border-[var(--color-border)] shadow-sm"
          >
            {hoveredLocation}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
