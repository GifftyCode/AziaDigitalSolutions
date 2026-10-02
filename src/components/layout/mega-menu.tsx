"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { serviceGroups } from "@/data/services";
import { transitions } from "@/lib/motion";

/** Services mega menu: six groups so nineteen services read as an organised catalogue. */
export function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0, transition: transitions.fast }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
      className="absolute inset-x-0 top-full pt-3"
    >
      <div className="container-page">
        <div className="grid gap-10 overflow-hidden rounded-3xl border border-border-strong bg-bg-elevated/95 p-8 shadow-2xl backdrop-blur-2xl lg:grid-cols-[18rem_1fr] lg:p-10">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-ribbon p-7">
            <div aria-hidden className="absolute inset-0 bg-black/20" />
            <div className="relative">
              <p className="font-display text-2xl leading-tight font-semibold text-white">
                Not sure what you need?
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Tell us where the business is heading and we will point you to the right starting place.
              </p>
            </div>
            <Link
              href="/contact#consultation"
              onClick={onNavigate}
              className="relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-deep transition-transform hover:-translate-y-0.5"
            >
              Book a consultation
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {serviceGroups.map((group) => (
              <div key={group.slug}>
                <Link
                  href={`/services/${group.slug}`}
                  onClick={onNavigate}
                  className="group/title flex items-center gap-2 font-display text-sm font-semibold text-fg transition-colors hover:text-orange"
                >
                  {group.title}
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 opacity-0 transition-all group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:opacity-100"
                  />
                </Link>
                <ul className="mt-3 space-y-1.5 border-l border-border pl-4">
                  {group.services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        onClick={onNavigate}
                        className="block py-0.5 text-sm text-fg-muted transition-all hover:translate-x-1 hover:text-fg"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
