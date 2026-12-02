import Image from "next/image";
import Link from "@/components/ui/ScrollLink";
import { CoachCardDetails } from "@/components/sections/CoachCardParts";
import cardStyles from "@/components/sections/CoachListing.module.css";
import sectionStyles from "@/components/sections/PageSections.module.css";
import DragScroller from "./DragScroller";
import styles from "./Profile.module.css";

const featured = [
  { name: "Isla Ferguson", slug: "basketball-isla-ferguson" },
  { name: "Alfonso Stanton", slug: "basketball-alfonso-stanton" },
  { name: "Martin Vaccaro", slug: "basketball-martin-vaccaro" },
  { name: "Kierra Baptista", slug: "basketball-kierra-baptista" },
  { name: "Mark Greyson", slug: null as string | null },
];

export default function FeaturedCoaches() {
  return (
    <section className={styles.featured} aria-labelledby="featured-title">
      <header className={sectionStyles.header}>
        <p className={sectionStyles.eyebrow}>Featured coaches</p>
        <h2 className={sectionStyles.title} id="featured-title">
          <span className={sectionStyles.desktopOnly}>Not quite the right fit?</span>
          <span className={sectionStyles.mobileOnly}>Top performing coaches</span>
        </h2>
        <p className={sectionStyles.lead}>
          <span className={sectionStyles.desktopOnly}>
            See other coaches that matches the one you’re looking for.
          </span>
          <span className={sectionStyles.mobileOnly}>
            Connecting athletes with private sports coaches, Australia-wide!
          </span>
        </p>
      </header>

      <DragScroller className={styles.featuredRow} label="Featured coaches">
        {featured.map((coach, index) => (
          <li className={styles.featuredCard} key={`${coach.slug}-${index}`}>
            <Image
              src={`/images/profile/featured-${index + 1}-v3.webp`}
              alt=""
              fill
              unoptimized
              sizes="322px"
              className={styles.featuredPhoto}
            />

            {coach.slug && (
              <Link
                href={`/coaches/${coach.slug}`}
                className={cardStyles.coachLink}
                aria-label={`View ${coach.name}'s profile`}
                draggable={false}
              />
            )}

            <CoachCardDetails
              coach={{
                name: coach.name,
                sport: "Netball",
                sportIcon: "netball",
                rating: "4.9",
                reviews: 132,
                fee: 70,
              }}
            />
          </li>
        ))}
      </DragScroller>

      <div className={sectionStyles.centerAction}>
        <Link href="/#coach-listing" className={sectionStyles.button}>
          View All Coaches
        </Link>
      </div>
    </section>
  );
}
