"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { primaryCta, primaryNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { serviceGroups } from "@/data/services";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Full-screen overlay navigation for phones and tablets. */
export function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <motion.div
      id="mobile-menu"
      initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
      animate={{
        clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)",
        transition: { duration: 0.7, ease: easeOutExpo },
      }}
      exit={{
        clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)",
        transition: { duration: 0.45, ease: easeOutExpo },
      }}
      className="fixed inset-0 z-40 overflow-y-auto bg-bg lg:hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_20%,transparent),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-navy)_70%,transparent),transparent)]"
      />

      <nav aria-label="Mobile" className="relative flex min-h-full flex-col px-6 pt-28 pb-10">
        <ul className="flex-1 space-y-1">
          {primaryNav.map((item, i) => {
            const isServices = item.href === "/services";
            return (
              <motion.li
                key={item.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: 0.25 + i * 0.05, duration: 0.6, ease: easeOutExpo },
                }}
              >
                {isServices ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setServicesOpen((v) => !v)}
                      aria-expanded={servicesOpen}
                      className="flex w-full items-center justify-between border-b border-border py-4 font-display text-3xl font-semibold"
                    >
                      Services
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "size-6 text-orange transition-transform duration-300",
                          servicesOpen && "rotate-180",
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {servicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: easeOutExpo }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-6 py-5">
                            {serviceGroups.map((group) => (
                              <div key={group.slug}>
                                <Link
                                  href={`/services/${group.slug}`}
                                  onClick={onNavigate}
                                  className="text-xs font-semibold tracking-[0.18em] text-orange uppercase"
                                >
                                  {group.title}
                                </Link>
                                <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                                  {group.services.map((s) => (
                                    <li key={s.slug}>
                                      <Link
                                        href={`/services/${s.slug}`}
                                        onClick={onNavigate}
                                        className="block py-1.5 text-base text-fg-muted hover:text-fg"
                                      >
                                        {s.title}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="block border-b border-border py-4 font-display text-3xl font-semibold transition-colors hover:text-orange"
                  >
                    {item.label}
                  </Link>
                )}
              </motion.li>
            );
          })}
        </ul>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.65, duration: 0.6, ease: easeOutExpo } }}
          className="mt-10 space-y-5"
        >
          <Button href={primaryCta.href} size="lg" arrow className="w-full" onClick={onNavigate}>
            {primaryCta.label}
          </Button>
          <p className="text-sm text-fg-muted">
            <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-fg">
              {siteConfig.contact.email}
            </a>
          </p>
        </motion.div>
      </nav>
    </motion.div>
  );
}
