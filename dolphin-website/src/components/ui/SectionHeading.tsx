import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  heading: string;
  subtext?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  label,
  heading,
  subtext,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {label && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] font-heading">
          {label}
        </p>
      )}
      <h2 className="font-heading font-bold text-[var(--color-primary)] text-[28px] leading-[1.2] md:text-[40px]">
        {heading}
      </h2>
      {subtext && (
        <p
          className={cn(
            "mt-4 text-[var(--color-muted)] leading-[1.6] max-w-[60ch]",
            align === "center" && "mx-auto"
          )}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
