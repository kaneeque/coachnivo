"use client";

import { useEffect, useState } from "react";
import styles from "./ScrollDots.module.css";

type ScrollDotsProps = {
  target: string;
  count: number;
  tone?: "light" | "dark";
  gap?: number;
};

export default function ScrollDots({ target, count, tone = "light", gap = 0 }: ScrollDotsProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const scroller = document.getElementById(target);
    if (!scroller) return;

    const update = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      setActive(max > 0 ? Math.round((scroller.scrollLeft / max) * (count - 1)) : 0);
    };

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [target, count]);

  const goTo = (index: number) => {
    const scroller = document.getElementById(target);
    if (!scroller) return;

    const max = scroller.scrollWidth - scroller.clientWidth;
    scroller.scrollTo({ left: (max * index) / (count - 1), behavior: "smooth" });
  };

  return (
    <div
      className={`${styles.dots} ${tone === "dark" ? styles.dark : ""}`}
      style={{ "--dots-gap": `${gap}px` } as React.CSSProperties}
    >
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          className={index === active ? styles.active : ""}
          aria-label={`Show slide ${index + 1}`}
          aria-current={index === active}
          onClick={() => goTo(index)}
        />
      ))}
    </div>
  );
}
