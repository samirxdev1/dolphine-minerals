export const motionTokens = {
  duration: {
    fast: 0.2,
    base: 0.35,
    reveal: 0.6,
  },
  stagger: 0.08,
  distance: 24,
  ease: {
    gsap: "power2.out",
    motion: [0.22, 1, 0.36, 1] as [number, number, number, number],
  },
} as const;
