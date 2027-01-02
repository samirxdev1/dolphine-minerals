"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Container from "./Container";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { navLinks, siteMeta, type NavChild, type NavLink } from "@/data/site";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openMobileKey, setOpenMobileKey] = useState<string | null>(null);
  const [openMobileSubKey, setOpenMobileSubKey] = useState<string | null>(null);
  const pathname = usePathname();
  const closeMenu = useCallback(() => {
    setOpen(false);
    setOpenMobileKey(null);
    setOpenMobileSubKey(null);
  }, []);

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
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label={`${siteMeta.name}, home`}
        >
          <Logo
            tone={scrolled ? "color" : "light"}
            className="w-[140px] lg:w-[164px]"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex lg:gap-10">
          {navLinks.map((link) => (
            <DesktopNavItem
              key={link.href}
              link={link}
              pathname={pathname}
              scrolled={scrolled}
            />
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            href="/contact"
            variant={scrolled ? "primary" : "secondary-on-dark"}
            size="md"
          >
            Get a quote
          </Button>
        </div>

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
            <Container className="flex flex-col gap-1 py-5">
              {navLinks.map((link) => {
                const hasChildren = !!link.children?.length;
                const isOpenMobile = openMobileKey === link.href;
                return (
                  <div key={link.href} className="border-b border-[var(--color-border)]/60 last:border-b-0">
                    <div className="flex items-center justify-between">
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        className={cn(
                          "flex-1 py-3 text-[16px] font-medium transition-colors duration-200 hover:text-[var(--color-accent)]",
                          pathname === link.href
                            ? "text-[var(--color-accent)]"
                            : "text-[var(--color-text)]"
                        )}
                      >
                        {link.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMobileKey(isOpenMobile ? null : link.href)
                          }
                          aria-label={isOpenMobile ? "Collapse" : "Expand"}
                          aria-expanded={isOpenMobile}
                          className="flex h-10 w-10 items-center justify-center text-[var(--color-muted)]"
                        >
                          <ChevronDown
                            size={18}
                            className={cn(
                              "transition-transform duration-200",
                              isOpenMobile && "rotate-180"
                            )}
                          />
                        </button>
                      )}
                    </div>
                    <AnimatePresence initial={false}>
                      {hasChildren && isOpenMobile && (
                        <motion.div
                          key="sub"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: motionTokens.duration.base,
                            ease: motionTokens.ease.motion,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col pb-3 pl-3">
                            {link.children!.map((child) => {
                              const hasSub = !!child.children?.length;
                              const isSubOpen = openMobileSubKey === child.href;
                              return (
                                <div
                                  key={child.href}
                                  className="border-l border-[var(--color-border)]"
                                >
                                  <div className="flex items-center justify-between">
                                    <Link
                                      href={child.href}
                                      onClick={closeMenu}
                                      className="flex-1 py-2 pl-4 text-[14px] text-[var(--color-text)] hover:text-[var(--color-accent)]"
                                    >
                                      {child.label}
                                    </Link>
                                    {hasSub && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setOpenMobileSubKey(
                                            isSubOpen ? null : child.href
                                          )
                                        }
                                        aria-label={
                                          isSubOpen ? "Collapse" : "Expand"
                                        }
                                        aria-expanded={isSubOpen}
                                        className="flex h-9 w-9 items-center justify-center text-[var(--color-muted)]"
                                      >
                                        <ChevronDown
                                          size={16}
                                          className={cn(
                                            "transition-transform duration-200",
                                            isSubOpen && "rotate-180"
                                          )}
                                        />
                                      </button>
                                    )}
                                  </div>
                                  <AnimatePresence initial={false}>
                                    {hasSub && isSubOpen && (
                                      <motion.div
                                        key="sub2"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{
                                          duration: motionTokens.duration.base,
                                          ease: motionTokens.ease.motion,
                                        }}
                                        className="overflow-hidden"
                                      >
                                        <div className="flex flex-col pb-2 pl-6">
                                          {child.children!.map((gc) => (
                                            <Link
                                              key={gc.href}
                                              href={gc.href}
                                              onClick={closeMenu}
                                              className="py-2 text-[13px] text-[var(--color-muted)] hover:text-[var(--color-accent)]"
                                            >
                                              {gc.label}
                                            </Link>
                                          ))}
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="mt-4 w-full"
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

function DesktopNavItem({
  link,
  pathname,
  scrolled,
}: {
  link: NavLink;
  pathname: string;
  scrolled: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isActive =
    pathname === link.href ||
    (link.href !== "/" && pathname.startsWith(link.href));
  const hasChildren = !!link.children?.length;

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  if (!hasChildren) {
    return (
      <Link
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
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
      onFocus={() => {
        cancelClose();
        setOpen(true);
      }}
      onBlur={scheduleClose}
    >
      <Link
        href={link.href}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "relative inline-flex items-center gap-1 text-[14px] font-medium transition-colors duration-200",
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
        <ChevronDown
          size={14}
          className={cn(
            "transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden
        />
        {isActive && (
          <span
            aria-hidden
            className={cn(
              "absolute -bottom-2 left-0 h-[2px] w-[calc(100%-18px)] rounded-full",
              scrolled ? "bg-[var(--color-accent)]" : "bg-[var(--color-sand)]"
            )}
          />
        )}
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            key="dropdown"
            role="menu"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{
              duration: motionTokens.duration.fast,
              ease: motionTokens.ease.motion,
            }}
            className="absolute left-1/2 top-full z-50 mt-3 w-[280px] -translate-x-1/2 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)] p-2 shadow-[var(--shadow-card)]"
          >
            {link.children!.map((child) => (
              <DropdownItem key={child.href} child={child} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DropdownItem({ child }: { child: NavChild }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasSub = !!child.children?.length;

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        if (hasSub) setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <Link
        href={child.href}
        role="menuitem"
        className="flex items-center justify-between rounded-[8px] px-3 py-2 text-[14px] text-[var(--color-text)] transition-colors duration-150 hover:bg-[var(--color-surface)] hover:text-[var(--color-accent)]"
      >
        <span>{child.label}</span>
        {hasSub && (
          <ChevronRight
            size={14}
            className="text-[var(--color-muted)]"
            aria-hidden
          />
        )}
      </Link>

      <AnimatePresence>
        {hasSub && open && (
          <motion.div
            key="submenu"
            role="menu"
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{
              duration: motionTokens.duration.fast,
              ease: motionTokens.ease.motion,
            }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className="absolute left-full top-0 z-50 ml-2 w-[260px] rounded-[12px] border border-[var(--color-border)] bg-[var(--color-white)] p-2 shadow-[var(--shadow-card)]"
          >
            {child.children!.map((gc) => (
              <Link
                key={gc.href}
                href={gc.href}
                role="menuitem"
                className="block rounded-[8px] px-3 py-2 text-[14px] text-[var(--color-text)] transition-colors duration-150 hover:bg-[var(--color-surface)] hover:text-[var(--color-accent)]"
              >
                {gc.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
