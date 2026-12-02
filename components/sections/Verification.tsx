import Link from "@/components/ui/ScrollLink";
import Icon from "@/components/ui/Icon";
import ScrollDots from "@/components/ui/ScrollDots";
import styles from "./PageSections.module.css";

const items = [
  {
    icon: <Icon src="/icons/Icon-1.svg" width={56} className={styles.verifyIcon} />,
    title: "Working with Children Check (WWCC)",
    body: "Coaches working with children must meet applicable WWCC requirements, including holding a valid clearance where required.",
  },
  {
    icon: <Icon src="/icons/Icon-2.svg" width={56} className={styles.verifyIcon} />,
    title: "Coaching Qualifications & Accreditation",
    body: "Relevant sporting qualifications, accreditations and certifications help demonstrate a coach's knowledge, skills and coaching expertise.",
  },
  {
    icon: <Icon src="/icons/Icon.svg" width={56} className={styles.verifyIcon} />,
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

        <div className={styles.verifyGrid} id="verify-cards">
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

        <ScrollDots target="verify-cards" count={3} gap={23} />

        <div className={styles.centerAction}>
          <Link href="#coach-listing" className={styles.button}>
            Find Your Coach Now
          </Link>
        </div>
      </div>
    </section>
  );
}
