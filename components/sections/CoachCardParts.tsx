import type { Coach, SportIconType } from "@/lib/coaches";
import Icon from "@/components/ui/Icon";
import styles from "./CoachListing.module.css";

export function VerifiedIcon() {
  return <Icon src="/images/coaches/material-symbols_verified.svg" width={24} className={styles.verifiedIcon} />;
}

const sportIconFiles: Record<SportIconType, string> = {
  football: "/icons/sports/proicons_soccer.svg",
  netball: "/images/coaches/solar_volleyball-outline.svg",
  swimming: "/icons/sports/osmic_swimming-14.svg",
  basketball: "/icons/sports/streamline-plump_ball.svg",
  tennis: "/icons/sports/boxicons_tennis-ball.svg",
  cricket: "/icons/sports/ic_sharp-sports-cricket.svg",
  rugby: "/icons/sports/solar_rugby-bold.svg",
};

export function SportIcon({ type }: { type: SportIconType }) {
  return <Icon src={sportIconFiles[type]} width={16} />;
}

export function StarIcon() {
  return <Icon src="/images/coaches/material-symbols-light_star.svg" width={24} />;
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
