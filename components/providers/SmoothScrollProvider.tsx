"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

const options = {
  lerp: 0.1,
  smoothWheel: true,
  anchors: false,
  allowNestedScroll: true,
  stopInertiaOnNavigate: true,
} as const;

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={options}>
      {children}
    </ReactLenis>
  );
}
