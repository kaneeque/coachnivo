import Link from "next/link";
import styles from "./PageSections.module.css";

function ShieldIcon() {
  return (
    <svg className={styles.verifyIcon} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M24 5 8 11v11c0 10 6.5 17.5 16 21 9.5-3.5 16-11 16-21V11L24 5Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="m16.5 24 5 5 10-10.5"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CapIcon() {
  return (
    <svg className={styles.verifyIcon} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M24 9 3 19l21 10 21-10L24 9Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M11 24v9c0 3 6 6 13 6s13-3 13-6v-9M45 19v11"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserStarIcon() {
  return (
    <svg className={styles.verifyIcon} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="19" cy="14" r="8" stroke="currentColor" strokeWidth="3.5" />
      <path
        d="M4 42c0-8 6-14 14-14 2.5 0 4.5.5 6.5 1.5"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="m36 26 3.2 6.5 7.2 1-5.2 5 1.3 7.1-6.5-3.4-6.5 3.4 1.3-7.1-5.2-5 7.2-1L36 26Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const items = [
  {
    icon: <ShieldIcon />,
    title: "Working with Children Check (WWCC)",
    body: "Coaches working with children must meet applicable WWCC requirements, including holding a valid clearance where required.",
  },
  {
    icon: <CapIcon />,
    title: "Coaching Qualifications & Accreditation",
    body: "Relevant sporting qualifications, accreditations and certifications help demonstrate a coach's knowledge, skills and coaching expertise.",
  },
  {
    icon: <UserStarIcon />,
    title: "Coach Eligibility & Credentials",
    body: "Review a coach's listed credentials and experience to help assess their suitability before booking a session.",
  },
];

export default function Verification() {
  return (
    <section className={styles.verification} aria-labelledby="verification-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>100% Verified Coaches</p>
          <h2 className={styles.title} id="verification-title">
            Coach Eligibility &amp; Verification
          </h2>
          <p className={styles.lead}>
            Finding the right coach starts with trust. CoachNivo helps you
            understand the Working with Children Check (WWCC) and accreditation
            requirements relevant to your coaching experience.
          </p>
        </header>

        <div className={styles.verifyGrid}>
          {items.map((item) => (
            <article className={styles.verifyCard} key={item.title}>
              {item.icon}

              <div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.centerAction}>
          <Link href="#coach-listing" className={styles.button}>
            Find Your Coach Now
          </Link>
        </div>
      </div>
    </section>
  );
}
