import type { Coach, SportIconType } from "@/lib/coaches";
import styles from "./CoachListing.module.css";

export function VerifiedIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={styles.verifiedIcon}
    >
      <path
        d="M12 1.6l2.5 1.8 3.1-.2 1.4 2.8 2.8 1.4-.2 3.1L22.4 12l-1.8 2.5.2 3.1-2.8 1.4-1.4 2.8-3.1-.2L12 22.4l-2.5-1.8-3.1.2-1.4-2.8-2.8-1.4.2-3.1L1.6 12l1.8-2.5-.2-3.1 2.8-1.4 1.4-2.8 3.1.2L12 1.6Z"
        fill="#EC5728"
      />
      <path
        d="m8 12.3 2.8 2.8L16.2 9.5"
        stroke="#0A1C2D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SportIcon({ type }: { type: SportIconType }) {
  if (type === "netball") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path
          d="M5.5 5.5c4.5 1.2 8.2 5 9.4 9.5M18.5 5.5c-4.5 1.2-8.2 5-9.4 9.5M12 3v18"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path
        d="m12 7.2 3.2 2.3-1.2 3.8h-4L8.8 9.5 12 7.2ZM12 3v4.2M3.6 9.6l5.2-.1M20.4 9.6l-5.2-.1M7 19l3-5.7M17 19l-3-5.7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
    </svg>
  );
}

/** Gradient overlay + name, sport, rating and fee shown on every coach card. */
export function CoachCardDetails({
  coach,
}: {
  coach: Pick<Coach, "name" | "sport" | "sportIcon" | "rating" | "reviews" | "fee">;
}) {
  return (
    <>
      <div className={styles.cardOverlay} />

      <div className={styles.coachDetails}>
        <h3 className={styles.coachName}>
          <span>{coach.name}</span>
          <VerifiedIcon />
        </h3>

        <span className={styles.coachSport}>
          <SportIcon type={coach.sportIcon} />
          {coach.sport}
        </span>

        <div
          className={styles.coachRating}
          aria-label={`${coach.rating} out of 5 stars, ${coach.reviews} reviews`}
        >
          <StarIcon />
          <span className={styles.ratingValue}>{coach.rating}</span>
          <span className={styles.reviewCount}>({coach.reviews} reviews)</span>
        </div>

        <p className={styles.coachFee}>
          Starting from <strong>${coach.fee}</strong> /session
        </p>
      </div>
    </>
  );
}
