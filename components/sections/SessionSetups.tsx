import Image from "next/image";
import Link from "@/components/ui/ScrollLink";
import ScrollDots from "@/components/ui/ScrollDots";
import styles from "./PageSections.module.css";

const sessions = [
  {
    title: "In-person sessions",
    body: "Get personalised, hands-on coaching to improve your technique, build confidence and develop your skills at your own pace.",
    image: "/images/sections/session-in-person.png",
    alt: "A tennis coach adjusting a young player's grip on the racket",
  },
  {
    title: "Squads & group sessions",
    body: "Train alongside others, develop new skills and build confidence through structured group sessions, squad training and specialised clinics.",
    image: "/images/sections/session-group.png",
    alt: "A coach leading a squad through a cone drill on a grass field",
  },
  {
    title: "Online sessions",
    body: "Access expert coaching wherever you are. Improve your skills through virtual sessions, personalised feedback and guidance.",
    image: "/images/sections/session-online.png",
    alt: "A woman following an online workout on a laptop at home",
  },
];

export default function SessionSetups() {
  return (
    <section
      className={`${styles.sessions} ${styles.onDark}`}
      aria-labelledby="sessions-title"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Session setups</p>
          <h2 className={styles.title} id="sessions-title">
            Find the Right Coaching Session&nbsp;
            <br />
            for Your Goals
          </h2>
          <p className={styles.lead}>
            Train one-on-one, join a group or connect with a coach online.
            <br />
            Explore flexible sports coaching sessions that match your skill
            level, schedule and goals.
          </p>
        </header>

        <div className={styles.sessionGrid} id="session-cards">
          {sessions.map((session) => (
            <article className={styles.sessionCard} key={session.title}>
              <h3 className={styles.cardTitle}>{session.title}</h3>
              <p className={styles.cardBody}>{session.body}</p>

              <div className={styles.sessionImage}>
                <Image
                  src={session.image}
                  alt={session.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 1100px) 100vw, 450px"
                />
              </div>
            </article>
          ))}
        </div>

        <ScrollDots target="session-cards" count={3} tone="dark" gap={24} />

        <div className={styles.centerAction}>
          <Link href="#coach-listing" className={styles.button}>
            Find Your Coach Now
          </Link>
        </div>
      </div>
    </section>
  );
}
