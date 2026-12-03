"use client";

import Link from "@/components/ui/ScrollLink";
import { useEffect, useRef } from "react";
import {
  button,
  buttonHidden,
  desktopOnly,
  eyebrow,
  leadDark,
  mobileOnly,
  titleDark,
} from "./parts";

const stepTone = [
  {
    card: "bg-white-100 [box-shadow:1px_0_0_var(--color-white-100)]",
    accent: "text-secondary-200",
    body: "text-primary-80",
  },
  {
    card: "bg-secondary-200 [box-shadow:1px_0_0_var(--color-secondary-200)]",
    accent: "text-white-100",
    body: "text-white-100",
  },
];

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
    <section className="relative bg-primary-200" id="how-it-works" aria-labelledby="how-title">
      <div className="sticky top-0 z-0 flex h-screen min-h-[640px] items-center justify-center px-16 tablet:static tablet:h-auto tablet:min-h-0 tablet:flex-col tablet:gap-8 tablet:px-4 tablet:py-16 phone:px-6">
        <div className="max-w-[680px] text-center [transform:translateY(-13px)] phone:max-w-none phone:[transform:none]">
          <p className={eyebrow}>How it works</p>
          <h2 className={`${titleDark} phone:text-balance`} id="how-title">
            <span className={desktopOnly}>
              Sports Coaching, Made Simple.&nbsp;
              <br />
              Your Next Level Starts Here.
            </span>
            <span className={mobileOnly}>Sports Coaching, Made Simple.</span>
          </h2>
          <p className={leadDark}>
            <span className={desktopOnly}>
              CoachNivo takes the hassle out of finding and booking a coach.
              Discover coaches that match your goals, book your session and get
              one step closer to reaching your next level.
            </span>
            <span className={mobileOnly}>
              To move from search to session, start by confirming your profile
              to build trust with potential clients.
            </span>
          </p>
        </div>

        <div className="absolute bottom-[99px] left-1/2 [transform:translateX(-50%)] tablet:static tablet:[transform:none]">
          <Link href="#coach-listing" className={button}>
            Book A Coach Now
          </Link>
        </div>
      </div>

      <div
        className="relative z-1 -mt-[100vh] h-[400vh] tablet:mt-0 tablet:-order-1 tablet:h-auto"
        ref={trackRef}
      >
        <div className="pointer-events-none sticky top-0 h-screen min-h-[640px] overflow-hidden tablet:static tablet:h-auto tablet:min-h-0 tablet:overflow-visible">
          <ol className="flex h-full w-full tablet:flex-col">
            {steps.map((step, index) => {
              const tone = stepTone[index % 2];

              return (
                <li
                  key={step.number}
                  className={`flex h-full w-1/4 flex-[0_0_25%] flex-col justify-between p-8 will-change-transform nav:p-6 tablet:min-h-[360px] tablet:w-full tablet:basis-auto phone:min-h-0 phone:justify-start phone:gap-6 phone:px-6 phone:py-10 ${tone.card}`}
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                >
                  <div>
                    <p
                      className={`font-heading text-[72px] leading-[72px] font-extrabold nav:text-[56px] nav:leading-[56px] phone:text-[64px] phone:leading-[64px] ${tone.accent}`}
                    >
                      {step.number}
                    </p>
                    <p
                      className={`mt-2 font-heading text-[32px] leading-10 font-bold tracking-[-0.01em] nav:text-2xl nav:leading-8 phone:mt-1 ${tone.accent}`}
                    >
                      {step.label}
                    </p>
                  </div>

                  <div>
                    <h3
                      className={`mb-4 text-[32px] leading-10 font-bold tracking-[-0.01em] nav:text-2xl nav:leading-8 phone:mb-3 phone:text-balance phone:text-[32px] phone:leading-[38px] phone:tracking-[0] ${tone.accent}`}
                    >
                      {step.heading}
                    </h3>
                    <p className={`text-base ${tone.body}`}>{step.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="h-screen min-h-[640px] tablet:hidden">
        <Link href="#coach-listing" className={buttonHidden}>
          Book A Coach Now
        </Link>
      </div>
    </section>
  );
}
