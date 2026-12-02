"use client";

import Link from "@/components/ui/ScrollLink";
import { useEffect, useRef } from "react";
import styles from "./PageSections.module.css";

const steps = [
  {
    number: "01",
    label: "Discover.",
    heading: "Your goal. Your coach. Your match.",
    body: "Tell us what you’re working towards and discover sports coaches who can help you get there. Explore different sports, specialties and coaching styles to find the one that clicks.",
  },
  {
    number: "02",
    label: "Connect.",
    heading: "Meet your match.",
    body: "Get a feel for your coach before you commit. Check out their experience, expertise, approach and availability, and find someone who gets what you’re aiming for.",
  },
  {
    number: "03",
    label: "Choose.",
    heading: "Pick a session.",
    body: "Choose a session that fits your goals and your schedule. Start with one session or keep the momentum going with ongoing coaching.",
  },
  {
    number: "04",
    label: "Book.",
    heading: "Secure your session.",
    body: "Found the right coach and session? Lock it in and take the next step towards reaching your next level.",
  },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function HowItWorks() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const compact = window.matchMedia("(max-width: 768px)");
    let frame = 0;

    const reset = () => {
      cardRefs.current.forEach((card) => {
        if (card) card.style.transform = "";
      });
    };

    const update = () => {
      frame = 0;

      if (reducedMotion.matches || compact.matches) {
        reset();
        return;
      }

      const viewport = window.innerHeight;
      const rect = track.getBoundingClientRect();
      const lead = viewport * 0.6;
      const progress = clamp((lead - rect.top) / (rect.height - viewport + lead));

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        const start = index * 0.22;
        const local = clamp((progress - start) / 0.26);
        card.style.transform = `translate3d(0, ${(1 - easeOutCubic(local)) * 100}%, 0)`;
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reducedMotion.addEventListener("change", requestUpdate);
    compact.addEventListener("change", requestUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reducedMotion.removeEventListener("change", requestUpdate);
      compact.removeEventListener("change", requestUpdate);
    };
  }, []);

  return (
    <section className={styles.how} id="how-it-works" aria-labelledby="how-title">
      <div className={styles.howLayer}>
        <div className={`${styles.howIntro} ${styles.onDark}`}>
          <p className={styles.eyebrow}>How it works</p>
          <h2 className={styles.title} id="how-title">
            <span className={styles.desktopOnly}>
              Sports Coaching, Made Simple.&nbsp;
              <br />
              Your Next Level Starts Here.
            </span>
            <span className={styles.mobileOnly}>Sports Coaching, Made Simple.</span>
          </h2>
          <p className={styles.lead}>
            <span className={styles.desktopOnly}>
              CoachNivo takes the hassle out of finding and booking a coach.
              Discover coaches that match your goals, book your session and get
              one step closer to reaching your next level.
            </span>
            <span className={styles.mobileOnly}>
              To move from search to session, start by confirming your profile
              to build trust with potential clients.
            </span>
          </p>
        </div>

        <div className={styles.howCta}>
          <Link href="#coach-listing" className={styles.button}>
            Book A Coach Now
          </Link>
        </div>
      </div>

      <div className={styles.howTrack} ref={trackRef}>
        <div className={styles.howStage}>
          <ol className={styles.howCards}>
            {steps.map((step, index) => (
              <li
                key={step.number}
                className={`${styles.stepCard} ${
                  index % 2 === 0 ? styles.stepLight : styles.stepAccent
                }`}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
              >
                <div>
                  <p className={styles.stepNumber}>{step.number}</p>
                  <p className={styles.stepLabel}>{step.label}</p>
                </div>

                <div>
                  <h3 className={styles.stepHeading}>{step.heading}</h3>
                  <p className={styles.stepBody}>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className={styles.howTail}>
        <Link href="#coach-listing" className={`${styles.button} ${styles.howTailCta}`}>
          Book A Coach Now
        </Link>
      </div>
    </section>
  );
}
