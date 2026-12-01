import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import AppDownload from "@/components/sections/AppDownload";
import Faq from "@/components/sections/Faq";
import type { CoachProfileData } from "@/lib/profile";
import FeaturedCoaches from "./FeaturedCoaches";
import Icon from "@/components/ui/Icon";
import ProfileHero from "./ProfileHero";
import ProfileTabs from "./ProfileTabs";
import styles from "./Profile.module.css";

export default function CoachProfile({ profile }: { profile: CoachProfileData }) {
  const { coach } = profile;

  const stats = [
    { icon: <Icon src="/icons/tdesign_time.svg" width={20} />, value: profile.responseTime, label: "Response" },
    { icon: <Icon src="/icons/streamline_graph-arrow-increase.svg" width={20} />, value: profile.acceptance, label: "Acceptance" },
    { icon: <Icon src="/icons/hugeicons_repost.svg" width={20} />, value: profile.repeatClients, label: "Repeat clients" },
  ];

  return (
    <>
      <Navbar variant="overlay" />

      <main className={styles.page}>
        <ProfileHero name={coach.name} avatar={profile.avatar} />

        <div className={styles.sheet}>
          <div className={styles.container}>
            {/* Name, handle, sports and rating */}
            <header className={styles.header}>
              <div className={styles.identity}>
                <h1 className={styles.name}>{coach.name}</h1>

                <p className={styles.handleRow}>
                  <span className={styles.handle}>{profile.handle}</span>
                  <span className={styles.location}>
                    <Icon src="/icons/map-pin-outline.svg" width={14} />
                    {profile.location}
                  </span>
                </p>

                <ul className={styles.tags} aria-label="Sports">
                  {profile.tags.map((tag) => (
                    <li key={tag.label}>
                      {tag.icon === "activity" ? <Icon src="/icons/activity.svg" width={14} /> : <Icon src="/icons/award.svg" width={14} />}
                      {tag.label}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.score}>
                <p
                  className={styles.scoreValue}
                  aria-label={`${profile.rating} out of 5 stars`}
                >
                  <Icon src="/icons/material-symbols-light_star-2.svg" width={26} height={23} />
                  {profile.rating}
                </p>
                <p className={styles.scoreReviews}>{profile.reviewCount} reviews</p>

                <p className={styles.verified}>
                  <Icon src="/icons/boxicons_check-shield-1.svg" width={24} />
                  Verified
                  <span className={styles.verifiedCount}>{profile.verifiedChecks}</span>
                </p>
              </div>
            </header>

            {/* Response, acceptance, repeat clients */}
            <ul className={styles.stats}>
              {stats.map((stat) => (
                <li key={stat.label}>
                  <p className={styles.statValue}>
                    {stat.icon}
                    {stat.value}
                  </p>
                  <p className={styles.statLabel}>{stat.label}</p>
                </li>
              ))}
            </ul>

            {/* Tabs and booking card */}
            <div className={styles.main}>
              <ProfileTabs packages={profile.packages} name={coach.name} />

              <aside className={styles.booking} aria-label="Book this coach">
                <p className={styles.bookingRating}>
                  <Icon src="/icons/material-symbols-light_star.svg" width={16} height={14} />
                  <strong>{profile.sidebarRating}</strong>
                  <span>({profile.sidebarReviews} reviews)</span>
                </p>

                <p className={styles.verifiedCoach}>
                  <Icon src="/icons/CheckCircle.svg" width={20} />
                  Verified coach
                </p>

                <p className={styles.bookingLocation}>
                  <Icon src="/icons/map-pin-outline.svg" width={14} />
                  {profile.location}
                </p>

                <div className={styles.bookingPrice}>
                  <p className={styles.bookingFrom}>Starting from</p>
                  <p className={styles.bookingAmount}>${profile.startingFrom}</p>
                  <p className={styles.bookingNext}>
                    <Icon src="/icons/CalendarDots-1.svg" width={18} />
                    Next: Tomorrow
                  </p>
                </div>

                <button type="button" className={styles.bookingPrimary}>
                  <Icon src="/icons/CalendarDots.svg" width={20} />
                  Book A Session
                </button>

                <button type="button" className={styles.bookingSecondary}>
                  <Icon src="/icons/message-square.svg" width={16} />
                  Message {profile.firstName}
                </button>
              </aside>
            </div>
          </div>
        </div>

        <Faq tone="pink" />
        <FeaturedCoaches />
        <AppDownload />
      </main>

      <Footer />
    </>
  );
}
