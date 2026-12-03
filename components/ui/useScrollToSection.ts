"use client";

import { useLenis } from "lenis/react";
import { useCallback } from "react";

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function useScrollToSection() {
  const lenis = useLenis();

  return useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!lenis) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        return;
      }

      const distance = Math.abs(target.getBoundingClientRect().top);
      lenis.scrollTo(target, {
        immediate: reduceMotion,
        duration: Math.min(1.8, 0.6 + distance / 4000),
        easing: easeInOutCubic,
      });
    },
    [lenis],
  );
}
