import Container from "@/components/layout/Container";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

interface StatStripProps {
  stats: Stat[];
  className?: string;
  variant?: "surface" | "dark";
}

export default function StatStrip({
  stats,
  className,
  variant = "surface",
}: StatStripProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={cn(
        "border-y py-14 md:py-16",
        isDark
          ? "bg-[var(--color-primary)] border-white/10"
          : "bg-[var(--color-surface)] border-[var(--color-border)]",
        className
      )}
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col items-center gap-2 text-center sm:items-start sm:text-left",
                i > 0 && "sm:border-l sm:pl-8",
                isDark ? "sm:border-white/15" : "sm:border-[var(--color-border)]"
              )}
            >
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                className={cn(
                  "font-heading font-bold leading-none text-[48px] md:text-[64px]",
                  isDark ? "text-[var(--color-white)]" : "text-[var(--color-primary)]"
                )}
              />
              <p
                className={cn(
                  "font-heading font-semibold uppercase tracking-[0.18em] text-[12px] leading-[1.5]",
                  isDark ? "text-[var(--color-sand)]" : "text-[var(--color-muted)]"
                )}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
