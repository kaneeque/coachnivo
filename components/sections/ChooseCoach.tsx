import Image from "next/image";
import Accordion from "./Accordion";
import { container, eyebrow, lead, title } from "./parts";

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
    <section
      className="bg-white-100 pt-24 pb-[71px] tablet:py-16"
      aria-labelledby="choose-title"
    >
      <div
        className={`${container} grid grid-cols-[minmax(0,608px)_minmax(0,608px)] [align-items:start] justify-between nav:grid-cols-1 nav:gap-12 phone:gap-4`}
      >
        <div>
          <p className={`${eyebrow} text-left`}>Find your perfect fit</p>
          <h2 className={`${title} max-w-[460px]`} id="choose-title">
            How to Choose the Right Sports Coach
          </h2>
          <p className={`${lead} max-w-[600px]`}>
            Every athlete has different goals. Find a coach who matches your
            sport, skill level, learning style and ambitions.
          </p>

          <Accordion items={items} className="mt-[41px] phone:mt-4" />
        </div>

        <div className="relative aspect-[608/627] w-full overflow-hidden rounded-2xl nav:aspect-[312/250]">
          <Image
            src="/images/sections/choose-coach-field.png"
            alt="A coach guiding a young player through a cone drill on a football pitch"
            fill
            unoptimized
            sizes="(max-width: 1100px) 100vw, 608px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
