import { cn } from "@/lib/utils";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "secondary-on-dark";
type ButtonSize = "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: React.ReactNode;
}

const base =
  "btn-sand relative isolate overflow-hidden inline-flex items-center justify-center gap-2 rounded-[8px] font-heading font-semibold min-h-[44px] px-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-accent)] text-[var(--color-white)]",
  secondary:
    "border-2 border-[var(--color-accent)] text-[var(--color-accent)] bg-transparent",
  "secondary-on-dark":
    "border-2 border-white text-white bg-transparent",
};

const sizes: Record<ButtonSize, string> = {
  md: "text-sm px-6 py-2.5",
  lg: "text-base px-8 py-3",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  // Decorative sand pour; styles live under ".btn-sand" in globals.css
  const content = (
    <>
      <span aria-hidden="true" className="btn-sand-grains" />
      <span aria-hidden="true" className="btn-sand-fill" />
      <span className="relative inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
