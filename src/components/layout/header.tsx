"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { primaryCta, primaryNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { MegaMenu } from "./mega-menu";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Condense once scrolled; hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    setHidden(latest > 480 && latest > prev && !mobileOpen);
    if (latest > prev) setServicesOpen(false);
  });

  const closeAll = useCallback(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, []);

  // Close menus on navigation. Deferred so state is not set synchronously inside the effect.
  useEffect(() => {
    const id = requestAnimationFrame(closeAll);
    return () => cancelAnimationFrame(id);
  }, [pathname, closeAll]);

  // Freeze page scroll behind the mobile overlay.
  useEffect(() => {
    if (mobileOpen) lenis?.stop();
    else lenis?.start();
    return () => lenis?.start();
  }, [mobileOpen, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
        }}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to content
        </a>

        <div
          className={cn(
            "relative transition-all duration-500 ease-out-expo",
            scrolled || mobileOpen
              ? "border-b border-border bg-bg/70 py-3 backdrop-blur-xl"
              : "border-b border-transparent py-6",
          )}
        >
          <div className="container-page flex items-center justify-between gap-6">
            <Logo compact={scrolled} className="relative z-50" />

            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {primaryNav.map((item) => {
                const active = isActive(item.href);
                const isServices = item.href === "/services";
                const linkClasses = cn(
                  "relative inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active || (isServices && servicesOpen) ? "text-orange" : "text-fg-muted hover:text-fg",
                );

                if (isServices) {
                  return (
                    <div key={item.href} onMouseEnter={openServices} onMouseLeave={scheduleClose}>
                      <Link href={item.href} className={linkClasses} onFocus={openServices}>
                        {item.label}
                        <ChevronDown
                          aria-hidden
                          className={cn(
                            "size-3.5 transition-transform duration-300",
                            servicesOpen && "rotate-180",
                          )}
                        />
                        {active && <ActiveDot />}
                      </Link>
                    </div>
                  );
                }
                return (
                  <Link key={item.href} href={item.href} className={linkClasses}>
                    {item.label}
                    {active && <ActiveDot />}
                  </Link>
                );
              })}
            </nav>

            <div className="relative z-50 flex items-center gap-3">
              <Button href={primaryCta.href} variant="outline" size="sm" className="hidden sm:inline-flex">
                {primaryCta.label}
              </Button>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="grid size-11 place-items-center rounded-full border border-border-strong lg:hidden"
              >
                <span className="relative block h-3 w-5">
                  <span
                    className={cn(
                      "absolute left-0 h-0.5 w-5 rounded bg-fg transition-all duration-300",
                      mobileOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 h-0.5 w-5 rounded bg-fg transition-all duration-300",
                      mobileOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>

          <div onMouseEnter={openServices} onMouseLeave={scheduleClose}>
            <AnimatePresence>{servicesOpen && <MegaMenu onNavigate={closeAll} />}</AnimatePresence>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{mobileOpen && <MobileMenu onNavigate={closeAll} />}</AnimatePresence>
    </>
  );
}

function ActiveDot() {
  return (
    <motion.span
      layoutId="nav-active"
      aria-hidden
      className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-brand"
    />
  );
}
