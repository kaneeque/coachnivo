"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Icon from "@/components/ui/Icon";
import { useRouter, useSearchParams } from "next/navigation";
import type { Coach } from "@/lib/coaches";
import { findCategories } from "@/lib/search";
import { CoachCardDetails } from "./CoachCardParts";
import styles from "./CoachListing.module.css";

/* =========================================
   ICONS
========================================= */

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return direction === "left" ? (
    <Icon src="/icons/CaretDown-1.svg" width={20} />
  ) : (
    <Icon src="/icons/CaretDown.svg" width={17} />
  );
}

/* =========================================
   COACH CARD
========================================= */

function CoachCard({ coach, priority }: { coach: Coach; priority: boolean }) {
  return (
    <article className={styles.coachCard}>
      {/* Whole card opens the coach profile */}
      <Link
        href={`/coaches/${coach.slug}`}
        className={styles.coachLink}
        aria-label={`View ${coach.name}'s profile`}
      />

      {coach.native ? (
        <Image
          src={coach.image}
          alt={`${coach.name}, ${coach.sport} coach`}
          fill
          sizes="(max-width: 768px) 82vw, 322px"
          priority={priority}
          className={styles.coachImage}
        />
      ) : (
        // Figma frames the square source photo at 450px wide, offset (-64, -24) inside the card.
        <Image
          src={coach.image}
          alt={`${coach.name}, ${coach.sport} coach`}
          width={1024}
          height={1024}
          sizes="(max-width: 768px) 115vw, 450px"
          priority={priority}
          className={styles.coachImageFramed}
          style={
            coach.frame
              ? {
                  width: `${(coach.frame.size / 322) * 100}%`,
                  left: `${(-coach.frame.x / 322) * 100}%`,
                  top: `${(-coach.frame.y / 400) * 100}%`,
                }
              : undefined
          }
        />
      )}

      <CoachCardDetails coach={coach} />
    </article>
  );
}

/* =========================================
   COACH LISTING
========================================= */

export default function CoachListing() {
  const params = useSearchParams();

  return (
    <CoachListingView sport={params.get("sport") ?? ""} location={params.get("location") ?? ""} />
  );
}

export function CoachListingView({ sport = "", location = "" }: { sport?: string; location?: string }) {
  const router = useRouter();
  const categories = findCategories(sport, location);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Scroll one coach card at a time.
  const scrollCategory = (categoryId: string, direction: -1 | 1) => {
    const container = categoryRefs.current[categoryId];
    const firstCard = container?.firstElementChild as HTMLElement | null;

    if (!container || !firstCard) return;

    const gap = 8;

    container.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  return (
    <section
      className={styles.coachListing}
      id="coach-listing"
      aria-label="Browse sports coaches"
    >
      <div className={styles.listingContainer}>
        {categories.length === 0 && (
          <div className={styles.emptyState}>
            <h2 className={styles.categoryTitle}>No coaches found</h2>
            <p>Try another sport or location.</p>
            <button
              type="button"
              className={styles.emptyReset}
              onClick={() => router.push("/#coach-listing")}
            >
              Clear search
            </button>
          </div>
        )}

        {categories.map((category, categoryIndex) => (
          <section
            key={category.id}
            className={styles.coachCategory}
            aria-labelledby={`heading-${category.id}`}
          >
            <div className={styles.categoryHeader}>
              <h2 className={styles.categoryTitle} id={`heading-${category.id}`}>
                {category.title}
              </h2>

              <div className={styles.categoryNavigation}>
                <button
                  type="button"
                  className={styles.navigationButton}
                  aria-label={`Previous ${category.title} coaches`}
                  onClick={() => scrollCategory(category.id, -1)}
                >
                  <ArrowIcon direction="left" />
                </button>

                <button
                  type="button"
                  className={styles.navigationButton}
                  aria-label={`Next ${category.title} coaches`}
                  onClick={() => scrollCategory(category.id, 1)}
                >
                  <ArrowIcon direction="right" />
                </button>
              </div>
            </div>

            <div
              className={styles.coachCards}
              ref={(element) => {
                categoryRefs.current[category.id] = element;
              }}
              aria-label={`${category.title} coaches`}
            >
              {category.coaches.map((coach) => (
                <CoachCard
                  key={coach.id}
                  coach={coach}
                  priority={categoryIndex === 0}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
