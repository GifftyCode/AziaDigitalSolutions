"use client";

import { MotionConfig } from "motion/react";
import { ReactLenis } from "lenis/react";
import { ScrollToTop } from "./scroll-to-top";

/**
 * Global client providers.
 * - MotionConfig: every motion component honours the user's "reduce motion" setting.
 * - ReactLenis: buttery smooth scrolling; it is skipped when reduce-motion is on.
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.1, duration: 1.1, smoothWheel: true, syncTouch: false }}>
        <ScrollToTop />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
