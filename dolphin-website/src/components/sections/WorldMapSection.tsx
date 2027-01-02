"use client";

import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import { WorldMap } from "@/components/ui/map";
import { servedCountries, originCountry } from "@/data/countries";

export default function WorldMapSection() {
  const dots = servedCountries.map((c) => ({
    start: {
      lat: originCountry.lat,
      lng: originCountry.lon,
      label: originCountry.name,
    },
    end: { lat: c.lat, lng: c.lon, label: c.name },
  }));

  return (
    <section className="relative py-20 md:py-28 bg-[var(--color-white)] overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            label="Global reach"
            heading="Countries we serve."
            subtext="We ship graded filter media and minerals to industrial buyers across the Middle East, Africa, South-East Asia, Europe and the Americas."
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="mx-auto w-full max-w-[1100px] rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 md:p-6 shadow-[var(--shadow-card)]">
            <WorldMap
              dots={dots}
              lineColor="#0F6FA8"
              dotColor="#0B2A433D"
              showLabels
              animationDuration={2.2}
              loop
            />
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-10">
          <ul className="mx-auto flex max-w-[960px] flex-wrap justify-center gap-2">
            {servedCountries.map((c) => (
              <li
                key={c.name}
                className="rounded-full border border-[var(--color-border)] bg-[var(--color-white)] px-4 py-1.5 font-heading text-[13px] font-medium text-[var(--color-primary)] shadow-sm transition-colors duration-200 hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent)]"
              >
                {c.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
