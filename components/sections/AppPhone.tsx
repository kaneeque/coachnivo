"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./PageSections.module.css";

export default function AppPhone() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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
    const video = videoRef.current;
    if (!video) return;

    if (visible && !reducedMotion) {
      void video.play().catch((error: unknown) => {
        console.error("Could not play the CTA mobile video.", error);
      });
    } else {
      video.pause();
    }
  }, [reducedMotion, visible]);

  return (
    <div
      className={styles.appPhone}
      ref={rootRef}
      role="img"
      aria-label="The CoachNivo app walking through booking a session: choose a session, confirm, send the request and chat with your coach"
    >
      <video
        ref={videoRef}
        className={styles.appVideo}
        src="/video/CTA_mobile.mp4"
        width={350}
        height={730}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/app-screens/screen-15.webp"
        aria-hidden="true"
      />
    </div>
  );
}
