import Accordion from "./Accordion";
import styles from "./PageSections.module.css";

// Only the first answer is written out in the Figma file; the rest are placeholders.
const questions = [
  {
    title: "What industries do you work with?",
    body: "We work across [industries], tailoring our approach to each sector.",
  },
  {
    title: "How long before we see results?",
    body: "Every athlete is different. Most people notice progress within a few sessions, with lasting results building over time.",
  },
  {
    title: "Do you offer ongoing support?",
    body: "Yes. You can book a single session or keep the momentum going with ongoing coaching.",
  },
  {
    title: "What's included in a consultation?",
    body: "A consultation covers your goals, current level and availability so your coach can recommend the right plan.",
  },
  {
    title: "How do you price your services?",
    body: "Each coach sets their own session rates. You can see the starting price on every coach profile before you book.",
  },
];

export default function Faq({ tone = "white" }: { tone?: "white" | "pink" }) {
  return (
    <section
      className={`${styles.faq} ${tone === "pink" ? styles.faqPink : ""}`}
      id="faqs"
      aria-labelledby="faq-title"
    >
      <header className={styles.header}>
        <p className={styles.eyebrow}>Frequently asked questions</p>
        <h2 className={styles.title} id="faq-title">
          Got questions? We’ve got answers
        </h2>
        <p className={styles.lead}>
          Everything you need to know before finding your coach, booking a
          session, and getting started.
        </p>
      </header>

      <Accordion
        items={questions}
        className={styles.faqList}
        itemClassName={styles.faqItem}
      />
    </section>
  );
}
