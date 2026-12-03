"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Icon from "@/components/ui/Icon";
import { useRouter, useSearchParams } from "next/navigation";
import { useScrollToSection } from "@/components/ui/useScrollToSection";
import type { Coach } from "@/lib/coaches";
import ScrollDots from "@/components/ui/ScrollDots";
import { findCategories } from "@/lib/search";
import { CoachCardDetails } from "./CoachCardParts";

const categoryTitle =
  "text-[32px] leading-[44px] font-bold laptop:text-[28px] laptop:leading-9 tablet:text-2xl tablet:leading-8 phone:text-[20px] phone:leading-6";

const zoom =
  "coach-zoom can-hover-fine:group-hover:transform-[scale(1)] can-hover-fine:group-focus-within:transform-[scale(1)] touch:group-active:transform-[scale(1)]";

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return direction === "left" ? (
    <Icon src="/icons/CaretDown-1.svg" width={20} />
  ) : (
    <Icon src="/icons/CaretDown.svg" width={17} />
  );
}

function NavButton({
  direction,
  label,
  onClick,
}: {
  direction: "left" | "right";
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="inline-flex size-10 min-w-10 cursor-pointer items-center justify-center rounded-[50%] border-none bg-secondary-200 p-0 text-white-100 transition-[background,transform] duration-[180ms] ease-[ease] hover:bg-secondary-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary-200 active:transform-[scale(0.94)] motion-reduce:transition-none tablet:size-[34px] tablet:min-w-[34px] [&_img]:shrink-0 tablet:[&_img]:size-4"
      aria-label={label}
      onClick={onClick}
    >
      <ArrowIcon direction={direction} />
    </button>
  );
}

function CoachCard({ coach, priority }: { coach: Coach; priority: boolean }) {
  return (
    <article className={"group relative isolate h-(--card-h) min-h-(--card-h) w-full min-w-0 snap-start overflow-hidden rounded-2xl border-none bg-primary-200"}>

      <Link
        href={`/coaches/${coach.slug}`}
        className={"absolute inset-0 z-[3] rounded-[inherit] focus-visible:outline-3 focus-visible:-outline-offset-6 focus-visible:outline-white-100"}
        aria-label={`View ${coach.name}'s profile`}
      />

      {coach.native ? (
        <Image
          src={coach.image}
          alt={`${coach.name}, ${coach.sport} coach`}
          fill
          sizes="(max-width: 768px) 82vw, 322px"
          priority={priority}
          className={`absolute inset-0 z-0 size-full max-w-none object-cover object-center ${zoom}`}
        />
      ) : (

        <Image
          src={coach.image}
          alt={`${coach.name}, ${coach.sport} coach`}
          width={1024}
          height={1024}
          sizes="(max-width: 768px) 115vw, 450px"
          priority={priority}
          className={`absolute -top-[6%] -left-[19.88%] z-0 aspect-square h-auto w-[139.75%] max-w-none ${zoom}`}
          style={
            coach.frame
              ? {
                  width: `${(coach.frame.size / 322) * 100}%`,
                  left: `${(-coach.frame.x / 322) * 100}%`,
                  top: `${(-coach.frame.y / 400) * 100}%`,
                }
              : undefined
          }
        />
      )}

      <CoachCardDetails coach={coach} />
    </article>
  );
}

export default function CoachListing() {
  const params = useSearchParams();

  return (
    <CoachListingView sport={params.get("sport") ?? ""} location={params.get("location") ?? ""} />
  );
}

export function CoachListingView({ sport = "", location = "" }: { sport?: string; location?: string }) {
  const router = useRouter();
  const scrollToSection = useScrollToSection();
  const categories = findCategories(sport, location);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const scrollCategory = (categoryId: string, direction: -1 | 1) => {
    const container = categoryRefs.current[categoryId];
    const firstCard = container?.firstElementChild as HTMLElement | null;

    if (!container || !firstCard) return;

    const gap = 8;

    container.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  return (
    <section
      className={"relative w-full bg-white-100 pt-[90px] pb-24 tablet:pt-8 tablet:pb-14 phone:pt-12 phone:pb-[23px]"}
      id="coach-listing"
      aria-label="Browse sports coaches"
    >
      <div className={"mx-auto w-[min(var(--container-width),calc(100%-128px))] laptop:w-[calc(100%-64px)] tablet:w-[calc(100%-32px)] phone:w-[calc(100%-48px)]"}>
        {categories.length === 0 && (
          <div className={"py-16 font-body text-[16px] leading-6 text-primary-80"}>
            <h2 className={categoryTitle}>No coaches found</h2>
            <p className="mt-2 mb-6">Try another sport or location.</p>
            <button
              type="button"
              className={"h-12 cursor-pointer rounded-lg border-none bg-secondary-200 px-6 font-body text-[16px] font-semibold text-white-100"}
              onClick={() => {
                router.push("/", { scroll: false });
                scrollToSection("coach-listing");
              }}
            >
              Clear search
            </button>
          </div>
        )}

        {categories.map((category, categoryIndex) => (
          <section
            key={category.id}
            className={"mb-[42px] w-full last:mb-0 tablet:mb-6 phone:mb-0"}
            aria-labelledby={`heading-${category.id}`}
          >
            <div className={"mb-[34px] flex min-h-11 w-full items-center justify-between gap-4 tablet:mb-2.5 tablet:min-h-[34px] phone:mb-[21px]"}>
              <h2 className={categoryTitle} id={`heading-${category.id}`}>
                {category.title}
              </h2>

              <div className={"flex shrink-0 items-center gap-[7px]"}>
                <NavButton
                  direction="left"
                  label={`Previous ${category.title} coaches`}
                  onClick={() => scrollCategory(category.id, -1)}
                />

                <NavButton
                  direction="right"
                  label={`Next ${category.title} coaches`}
                  onClick={() => scrollCategory(category.id, 1)}
                />
              </div>
            </div>

            <div
              className={"grid w-full min-w-0 grid-flow-col auto-cols-[calc((100%-24px)/4)] grid-rows-(--card-h) gap-2 snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth [--card-h:400px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden laptop:auto-cols-[calc((100%-16px)/3)] laptop:[--card-h:360px] tablet:auto-cols-[calc((100%-10px)/2)] tablet:gap-2.5 tablet:[--card-h:380px] phone:-mr-6 phone:w-[calc(100%+24px)] phone:auto-cols-[100%] phone:gap-2 phone:pr-6 phone:[--card-h:350px] motion-reduce:scroll-auto"}
              id={`cards-${category.id}`}
              ref={(element) => {
                categoryRefs.current[category.id] = element;
              }}
              aria-label={`${category.title} coaches`}
            >
              {category.coaches.map((coach) => (
                <CoachCard
                  key={coach.id}
                  coach={coach}
                  priority={categoryIndex === 0}
                />
              ))}
            </div>

            <div className={"hidden phone:mb-[41px] phone:block"}>
              <ScrollDots target={`cards-${category.id}`} count={3} gap={19} />
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
