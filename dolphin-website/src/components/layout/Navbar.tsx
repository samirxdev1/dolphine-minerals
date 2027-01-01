"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Container from "./Container";
import Button from "@/components/ui/Button";
import { navLinks, siteMeta } from "@/data/site";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[var(--color-white)]/95 backdrop-blur-md border-b border-[var(--color-border)] shadow-sm"
          : "bg-transparent"
      )}
    >
      <Container className="flex h-[72px] items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label={`${siteMeta.name}, home`}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease.motion }}
            className="inline-flex items-center"
            style={{
              filter: scrolled ? "none" : "brightness(0) invert(1)",
              transition: "filter 200ms ease",
            }}
          >
            <Image
              src="/images/logo.svg"
              alt="Dolphin"
              width={144}
              height={36}
              priority
              className="h-7 w-auto md:h-9"
            />
          </motion.span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[14px] font-medium transition-colors duration-200",
                  scrolled
                    ? isActive
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-text)] hover:text-[var(--color-accent)]"
                    : isActive
                      ? "text-[var(--color-sand)]"
                      : "text-white/85 hover:text-[var(--color-white)]"
                )}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -bottom-2 left-0 h-[2px] w-full rounded-full",
                      scrolled ? "bg-[var(--color-accent)]" : "bg-[var(--color-sand)]"
                    )}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            href="/contact"
            variant={scrolled ? "primary" : "secondary-on-dark"}
            size="md"
          >
            Get a quote
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-[8px] transition-colors duration-200 md:hidden",
            scrolled
              ? "text-[var(--color-primary)] hover:bg-[var(--color-surface)]"
              : "text-[var(--color-white)] hover:bg-white/10"
          )}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: motionTokens.duration.base,
              ease: motionTokens.ease.motion,
            }}
            className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-white)] md:hidden"
          >
            <Container className="flex flex-col gap-5 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={cn(
                    "py-1 text-[16px] font-medium transition-colors duration-200 hover:text-[var(--color-accent)]",
                    pathname === link.href
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-text)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="mt-2 w-full"
              >
                Get a quote
              </Button>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
