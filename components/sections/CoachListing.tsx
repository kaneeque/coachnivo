
"use client";

import Image from "next/image";
import { useRef } from "react";
import styles from "./CoachListing.module.css";

/* =========================================
   TYPES
========================================= */

interface Coach {
  id: number;
  name: string;
  sport: string;
  location: string;
  rating: string;
  reviews: number;
  fee: number;
  image: string;
}

interface CoachCategory {
  id: string;
  title: string;
  coaches: Coach[];
}

/* =========================================
   COACH DATA
   Images: public/images/coaches/
========================================= */

const categories: CoachCategory[] = [
  {
    id: "tennis",
    title: "Tennis",
    coaches: [
      {
        id: 1,
        name: "Isla Ferguson",
        sport: "Football",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 132,
        fee: 70,
        image: "/images/coaches/tennis-coach-1.png",
      },
      {
        id: 2,
        name: "Alfonso Stanton",
        sport: "Tennis",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 118,
        fee: 70,
        image: "/images/coaches/tennis-coach-2.png",
      },
      {
        id: 3,
        name: "Martin Vaccaro",
        sport: "Tennis",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 96,
        fee: 70,
        image: "/images/coaches/tennis-coach-3.png",
      },
      {
        id: 4,
        name: "Kierra Baptista",
        sport: "Tennis",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 112,
        fee: 70,
        image: "/images/coaches/tennis-coach-4.png",
      },
    ],
  },
  {
    id: "basketball",
    title: "Basketball",
    coaches: [
      {
        id: 5,
        name: "Isla Ferguson",
        sport: "Basketball",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 132,
        fee: 70,
        image: "/images/coaches/basketball-coach-1.png",
      },
      {
        id: 6,
        name: "Alfonso Stanton",
        sport: "Basketball",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 118,
        fee: 70,
        image: "/images/coaches/basketball-coach-2.png",
      },
      {
        id: 7,
        name: "Martin Vaccaro",
        sport: "Basketball",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 96,
        fee: 70,
        image: "/images/coaches/basketball-coach-3.png",
      },
      {
        id: 8,
        name: "Kierra Baptista",
        sport: "Basketball",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 112,
        fee: 70,
        image: "/images/coaches/basketball-coach-4.png",
      },
    ],
  },
  {
    id: "afl",
    title: "AFL - Australian Football",
    coaches: [
      {
        id: 9,
        name: "Isla Ferguson",
        sport: "AFL",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 132,
        fee: 70,
        image: "/images/coaches/afl-coach-1.png",
      },
      {
        id: 10,
        name: "Alfonso Stanton",
        sport: "AFL",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 118,
        fee: 70,
        image: "/images/coaches/afl-coach-2.png",
      },
      {
        id: 11,
        name: "Martin Vaccaro",
        sport: "AFL",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 96,
        fee: 70,
        image: "/images/coaches/afl-coach-3.png",
      },
      {
        id: 12,
        name: "Kierra Baptista",
        sport: "AFL",
        location: "Melbourne, Australia",
        rating: "4.9",
        reviews: 112,
        fee: 70,
        image: "/images/coaches/afl-coach-4.png",
      },
    ],
  },
];

/* =========================================
   ICONS
========================================= */

function LocationIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="10"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
    </svg>
  );
}

function ArrowIcon({
  direction,
}: {
  direction: "left" | "right";
}) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <path
          d="m14 5-7 7 7 7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="m10 5 7 7-7 7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/* =========================================
   COACH CARD
========================================= */

function CoachCard({ coach }: { coach: Coach }) {
  return (
    <article
      className={styles.coachCard}
      style={{
        position: "relative",
        display: "block",
        isolation: "isolate",
        flex: "0 0 min(82vw, 322px)",
        width: "min(82vw, 322px)",
        minWidth: 0,
        height: "400px",
        minHeight: "400px",
        overflow: "hidden",
        borderRadius: "10px",
        backgroundColor: "#0a1c2d",
        boxSizing: "border-box",
      }}
    >
      {/* Coach image */}
      <Image
        src={coach.image}
        alt={`${coach.name}, ${coach.sport} coach`}
        fill
        sizes="(max-width: 768px) 82vw, 322px"
        priority={coach.id === 1}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          zIndex: 0,
        }}
      />

      {/* Dark gradient overlay */}
      <div
        className={styles.cardOverlay}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(180deg, transparent 30%, rgba(10,28,45,0.2) 55%, rgba(10,28,45,0.92) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Coach information */}
      <div
        className={styles.coachDetails}
        style={{
          position: "absolute",
          zIndex: 2,
          left: "12px",
          right: "12px",
          bottom: "12px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "7px",
          color: "#ffffff",
          minWidth: 0,
        }}
      >
        <h3
          className={styles.coachName}
          style={{
            margin: 0,
            width: "100%",
            color: "#ffffff",
            fontSize: "20px",
            fontWeight: 700,
            lineHeight: "24px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {coach.name}
        </h3>

        <div
          className={styles.coachLocation}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            color: "#ffffff",
            fontSize: "12px",
            lineHeight: "18px",
            minWidth: 0,
          }}
        >
          <LocationIcon />
          <span>{coach.location}</span>
        </div>

        <span
          className={styles.coachSport}
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "24px",
            padding: "3px 9px",
            borderRadius: "100px",
            backgroundColor: "#ec5728",
            color: "#ffffff",
            fontSize: "11px",
            fontWeight: 700,
            lineHeight: "16px",
          }}
        >
          {coach.sport}
        </span>

        <div
          className={styles.coachRating}
          aria-label={`${coach.rating} out of 5 stars, ${coach.reviews} reviews`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            color: "#ffffff",
            fontSize: "12px",
            lineHeight: "18px",
          }}
        >
          <span style={{ color: "#ffb52e", display: "flex" }}>
            <StarIcon />
          </span>

          <span className={styles.ratingValue}>
            {coach.rating}
          </span>

          <span className={styles.reviewCount}>
            ({coach.reviews} reviews)
          </span>
        </div>

        <p
          className={styles.coachFee}
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: "12px",
            lineHeight: "18px",
          }}
        >
          Starting from <strong>${coach.fee}/session</strong>
        </p>
      </div>
    </article>
  );
}

/* =========================================
   COACH LISTING
========================================= */

export default function CoachListing() {
  const categoryRefs = useRef<
    Record<string, HTMLDivElement | null>
  >({});

  // Scroll one coach card at a time.
  const scrollCategory = (
    categoryId: string,
    direction: -1 | 1
  ) => {
    const container = categoryRefs.current[categoryId];

    if (!container) return;

    const firstCard = container.firstElementChild as HTMLElement | null;

    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 8;

    container.scrollBy({
      left: direction * (cardWidth + gap),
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
        {categories.map((category) => (
          <section
            key={category.id}
            className={styles.coachCategory}
            aria-labelledby={`heading-${category.id}`}
          >
            {/* Category heading and navigation */}
            <div className={styles.categoryHeader}>
              <h2
                className={styles.categoryTitle}
                id={`heading-${category.id}`}
              >
                {category.title}
              </h2>

              <div className={styles.categoryNavigation}>
                <button
                  type="button"
                  className={styles.navigationButton}
                  aria-label={`Previous ${category.title} coaches`}
                  onClick={() =>
                    scrollCategory(category.id, -1)
                  }
                >
                  <ArrowIcon direction="left" />
                </button>

                <button
                  type="button"
                  className={styles.navigationButton}
                  aria-label={`Next ${category.title} coaches`}
                  onClick={() =>
                    scrollCategory(category.id, 1)
                  }
                >
                  <ArrowIcon direction="right" />
                </button>
              </div>
            </div>

            {/* Horizontal coach carousel */}
            <div
              className={styles.coachCards}
              ref={(element) => {
                categoryRefs.current[category.id] = element;
              }}
              aria-label={`${category.title} coaches`}
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "nowrap",
                alignItems: "stretch",
                gap: "8px",
                width: "100%",
                minWidth: 0,
                overflowX: "auto",
                overflowY: "hidden",
                scrollBehavior: "smooth",
                scrollSnapType: "x mandatory",
                scrollbarWidth: "none",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {category.coaches.map((coach) => (
                <CoachCard
                  key={coach.id}
                  coach={coach}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
