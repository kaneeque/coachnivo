import Image from "next/image";
import Accordion from "./Accordion";
import styles from "./PageSections.module.css";

const items = [
  {
    title: "Start with Your Goals",
    body: "Building confidence, learning the basics or competing at a higher level? Know what you want to achieve.",
  },
  {
    title: "Explore Coach Profiles",
    body: "Browse coach profiles to compare experience, qualifications, coaching style and reviews from other athletes.",
  },
  {
    title: "Find Your Best Fit",
    body: "Choose a coach whose approach, availability and location suit you, then connect to make sure it feels right.",
  },
  {
    title: "Book & Get Started",
    body: "Pick a session that works for you, book it in and start working towards your goals.",
  },
];

export default function ChooseCoach() {
  return (
    <section className={styles.choose} aria-labelledby="choose-title">
      <div className={`${styles.container} ${styles.chooseGrid}`}>
        <div className={styles.chooseText}>
          <p className={styles.eyebrow}>Find your perfect fit</p>
          <h2 className={styles.title} id="choose-title">
            How to Choose the Right Sports Coach
          </h2>
          <p className={styles.lead}>
            Every athlete has different goals. Find a coach who matches your
            sport, skill level, learning style and ambitions.
          </p>

          <Accordion items={items} className={styles.accordion} />
        </div>

        <div className={styles.chooseImage}>
          <Image
            src="/images/sections/choose-coach-field.png"
            alt="A coach guiding a young player through a cone drill on a football pitch"
            fill
            unoptimized
            sizes="(max-width: 1100px) 100vw, 608px"
          />
        </div>
      </div>
    </section>
  );
}
