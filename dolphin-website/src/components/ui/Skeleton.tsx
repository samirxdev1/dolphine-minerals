import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  rounded?: "none" | "sm" | "md" | "lg" | "full";
}

const roundedMap = {
  none: "rounded-none",
  sm: "rounded-[8px]",
  md: "rounded-[12px]",
  lg: "rounded-[16px]",
  full: "rounded-full",
} as const;

export default function Skeleton({
  className,
  rounded = "md",
  ...rest
}: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn("skeleton-shimmer", roundedMap[rounded], className)}
      {...rest}
    />
  );
}
