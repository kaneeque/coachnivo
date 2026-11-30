"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./PageSections.module.css";

/**
 * The phone in the Figma prototype plays a looping walkthrough of the booking flow.
 * Each screen below was captured from the prototype, with its on-screen time in ms.
 */
const screens = [
  { src: "/images/app-screens/screen-01.webp", duration: 897, label: "Choose your session" },
  { src: "/images/app-screens/screen-02.webp", duration: 1326, label: "Pick a date" },
  { src: "/images/app-screens/screen-03.webp", duration: 1319, label: "Available start times" },
  { src: "/images/app-screens/screen-04.webp", duration: 860, label: "Start time selected" },
  { src: "/images/app-screens/screen-05.webp", duration: 1792, label: "Package details" },
  { src: "/images/app-screens/screen-06.webp", duration: 454, label: "Package details" },
  { src: "/images/app-screens/screen-07.webp", duration: 892, label: "Package details" },
  { src: "/images/app-screens/screen-08.webp", duration: 1734, label: "Package details" },
  { src: "/images/app-screens/screen-09.webp", duration: 438, label: "Who's attending?" },
  { src: "/images/app-screens/screen-10.webp", duration: 1760, label: "Who's attending?" },
  { src: "/images/app-screens/screen-11.webp", duration: 1785, label: "Confirm session" },
  { src: "/images/app-screens/screen-12.webp", duration: 1767, label: "Confirm session" },
  { src: "/images/app-screens/screen-13.webp", duration: 2167, label: "Review booking" },
  { src: "/images/app-screens/screen-14.webp", duration: 2644, label: "Booking request sent" },
  { src: "/images/app-screens/screen-15.webp", duration: 3963, label: "Chat with your coach" },
  { src: "/images/app-screens/screen-16.webp", duration: 538, label: "Coaches near you" },
  { src: "/images/app-screens/screen-17.webp", duration: 579, label: "Coaches near you" },
  { src: "/images/app-screens/screen-18.webp", duration: 513, label: "Coaches near you" },
  { src: "/images/app-screens/screen-19.webp", duration: 1141, label: "Coaches near you" },
  { src: "/images/app-screens/screen-20.webp", duration: 3000, label: "Coach profile" },
];

/** Index of the settled chat screen, used when motion is reduced. */
const STATIC_SCREEN = 14;

export default function AppPhone() {
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Only run the loop while the phone is on screen.
  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !visible) return;

    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % screens.length),
      screens[active].duration
    );
    return () => window.clearTimeout(timer);
  }, [active, reducedMotion, visible]);

  const shown = reducedMotion ? STATIC_SCREEN : active;

  return (
    <div
      className={styles.appPhone}
      ref={rootRef}
      role="img"
      aria-label="The CoachNivo app walking through booking a session: choose a session, confirm, send the request and chat with your coach"
    >
      {screens.map((screen, index) => (
        <Image
          key={screen.src}
          className={`${styles.appScreen} ${index === shown ? styles.appScreenActive : ""}`}
          src={screen.src}
          alt=""
          width={350}
          height={730}
          unoptimized
          priority={index === 0}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
