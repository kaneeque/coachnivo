import Accordion from "./Accordion";
import { eyebrow, header, lead, title } from "./parts";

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
  const pink = tone === "pink";

  return (
    <section
      className={`overflow-x-clip pt-24 tablet:pt-16 tablet:pb-12 phone:pb-[49px] ${
        pink ? "bg-blush pb-[72px]" : "bg-white-100 pb-[71px]"
      }`}
      id="faqs"
      aria-labelledby="faq-title"
    >
      <header className={header}>
        <p className={eyebrow}>Frequently asked questions</p>
        <h2 className={`${title} phone:max-w-[280px]`} id="faq-title">
          Got questions? We’ve got answers
        </h2>
        <p className={`${lead} phone:max-w-[300px]`}>
          Everything you need to know before finding your coach, booking a
          session, and getting started.
        </p>
      </header>

      <Accordion
        items={questions}
        variant={pink ? "faqPink" : "faq"}
        className="mx-auto mt-[38px] w-[min(990px,calc(100%-128px))] tablet:w-[calc(100%-32px)] phone:mt-6 phone:w-[calc(100%-48px)]"
      />
    </section>
  );
}
