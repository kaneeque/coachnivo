"use client";

import { useEffect, useRef, useState } from "react";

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
      className="relative aspect-[350/730] w-full max-w-[350px] [transform:translateX(-5px)] mix-blend-lighten tablet:w-[min(350px,82%)] tablet:justify-self-center phone:w-[87%] phone:[transform:none]"
      ref={rootRef}
      role="img"
      aria-label="The CoachNivo app walking through booking a session: choose a session, confirm, send the request and chat with your coach"
    >
      <video
        ref={videoRef}
        className="absolute top-[-5.97%] left-[-4.31%] block h-[111.1%] w-[111.14%] max-w-none object-cover object-center"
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
