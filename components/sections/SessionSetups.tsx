import Image from "next/image";
import Link from "@/components/ui/ScrollLink";
import ScrollDots from "@/components/ui/ScrollDots";
import {
  buttonOnDark,
  cardBody,
  carousel,
  centerAction,
  container,
  eyebrow,
  header,
  leadDark,
  titleDark,
} from "./parts";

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
    <section className="bg-primary-200 py-24 tablet:py-16" aria-labelledby="sessions-title">
      <div className={container}>
        <header className={header}>
          <p className={eyebrow}>Session setups</p>
          <h2 className={titleDark} id="sessions-title">
            Find the Right Coaching Session&nbsp;
            <br />
            for Your Goals
          </h2>
          <p className={`${leadDark} max-w-[700px]`}>
            Train one-on-one, join a group or connect with a coach online.
            <br />
            Explore flexible sports coaching sessions that match your skill
            level, schedule and goals.
          </p>
        </header>

        <div
          className={`mt-16 grid grid-cols-[443fr_450fr_403fr] gap-2 nav:grid-cols-1 ${carousel}`}
          id="session-cards"
        >
          {sessions.map((session, index) => (
            <article
              className="flex flex-col rounded-2xl bg-white-100 px-8 pt-[31px] pb-2 phone:snap-start phone:px-6 phone:pt-6"
              key={session.title}
            >
              <h3
                className={`text-[32px] leading-10 font-bold phone:mb-[14px] phone:text-[23.5px] phone:leading-8 ${
                  index === 0 ? "mb-[17px]" : "mb-[15px]"
                }`}
              >
                {session.title}
              </h3>
              <p className={`${cardBody} flex-1 phone:min-h-[120px] phone:flex-none`}>
                {session.body}
              </p>

              <div
                className={`relative mt-8 -mx-6 overflow-hidden rounded-xl phone:mt-6 phone:-mx-4 phone:h-[250px] ${
                  index === 0 ? "h-[358px]" : "h-[360px]"
                }`}
              >
                <Image
                  src={session.image}
                  alt={session.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 1100px) 100vw, 450px"
                  className="object-cover"
                />
              </div>
            </article>
          ))}
        </div>

        <ScrollDots target="session-cards" count={3} tone="dark" gap={24} />

        <div className={centerAction}>
          <Link href="#coach-listing" className={buttonOnDark}>
            Find Your Coach Now
          </Link>
        </div>
      </div>
    </section>
  );
}
