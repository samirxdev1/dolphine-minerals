import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products#${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-[var(--color-white)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/30 hover:shadow-[var(--shadow-card)]"
    >
      <div className="relative h-56 overflow-hidden bg-[var(--color-surface)]">
        <ImageWithSkeleton
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Grade badge */}
        <div className="absolute top-4 left-4 rounded-full bg-[var(--color-white)]/95 backdrop-blur-sm px-3 py-1 font-heading font-semibold text-[var(--color-primary)] text-[11px] uppercase tracking-[0.12em] shadow-sm">
          {product.grade}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2 text-[12px] uppercase tracking-[0.15em]">
          <span className="font-heading font-semibold text-[var(--color-accent)]">
            {product.mesh}
          </span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-[var(--color-border)]" />
          <span className="font-heading font-semibold text-[var(--color-muted)]">
            {product.sio2}
          </span>
        </div>

        <h3 className="mb-3 font-heading font-bold text-[var(--color-primary)] text-[22px] leading-[1.25]">
          {product.name}
        </h3>

        <p className="mb-6 line-clamp-2 flex-1 text-[var(--color-muted)] text-[14px] leading-[1.6]">
          {product.description}
        </p>

        <span className="inline-flex items-center gap-1.5 font-heading font-semibold text-[var(--color-accent)] text-[13px] uppercase tracking-[0.12em] transition-colors duration-200 group-hover:text-[var(--color-accent-hover)]">
          View details
          <ArrowUpRight
            size={14}
            strokeWidth={2.5}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
