import Link from "@/components/ui/ScrollLink";
import Icon from "@/components/ui/Icon";
import ScrollDots from "@/components/ui/ScrollDots";
import {
  button,
  cardBody,
  cardTitle,
  carousel,
  centerAction,
  container,
  eyebrow,
  header,
  lead,
  title,
} from "./parts";

const iconClass = "-mb-2 size-14";

const items = [
  {
    icon: <Icon src="/icons/Icon-1.svg" width={56} className={iconClass} />,
    title: "Working with Children Check (WWCC)",
    body: "Coaches working with children must meet applicable WWCC requirements, including holding a valid clearance where required.",
  },
  {
    icon: <Icon src="/icons/Icon-2.svg" width={56} className={iconClass} />,
    title: "Coaching Qualifications & Accreditation",
    body: "Relevant sporting qualifications, accreditations and certifications help demonstrate a coach's knowledge, skills and coaching expertise.",
  },
  {
    icon: <Icon src="/icons/Icon.svg" width={56} className={iconClass} />,
    title: "Coach Eligibility & Credentials",
    body: "Review a coach's listed credentials and experience to help assess their suitability before booking a session.",
  },
];

export default function Verification() {
  return (
    <section
      className="bg-blush py-24 tablet:py-16"
      aria-labelledby="verification-title"
    >
      <div className={container}>
        <header className={header}>
          <p className={eyebrow}>100% Verified Coaches</p>
          <h2 className={title} id="verification-title">
            Coach Eligibility &amp; Verification
          </h2>
          <p className={`${lead} max-w-[770px]`}>
            Finding the right coach starts with trust. CoachNivo helps you
            understand the Working with Children Check (WWCC) and accreditation
            requirements relevant to your coaching experience.
          </p>
        </header>

        <div
          className={`mt-12 grid grid-cols-3 gap-2 nav:grid-cols-1 phone:auto-rows-[minmax(340px,auto)] ${carousel}`}
          id="verify-cards"
        >
          {items.map((item) => (
            <article
              className="flex min-h-[296px] flex-col justify-between rounded-2xl bg-white-100 p-6 nav:min-h-0 nav:justify-start nav:gap-6 phone:snap-start phone:gap-[46px] phone:pb-5"
              key={item.title}
            >
              {item.icon}

              <div>
                <h3 className={`${cardTitle} mb-[15px]`}>{item.title}</h3>
                <p className={cardBody}>{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <ScrollDots target="verify-cards" count={3} gap={23} />

        <div className={centerAction}>
          <Link href="#coach-listing" className={button}>
            Find Your Coach Now
          </Link>
        </div>
      </div>
    </section>
  );
}
