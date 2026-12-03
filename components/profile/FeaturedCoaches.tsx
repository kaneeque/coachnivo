import Image from "next/image";
import Link from "@/components/ui/ScrollLink";
import { CoachCardDetails } from "@/components/sections/CoachCardParts";
import DragScroller from "./DragScroller";

const featured = [
  { name: "Isla Ferguson", slug: "basketball-isla-ferguson" },
  { name: "Alfonso Stanton", slug: "basketball-alfonso-stanton" },
  { name: "Martin Vaccaro", slug: "basketball-martin-vaccaro" },
  { name: "Kierra Baptista", slug: "basketball-kierra-baptista" },
  { name: "Mark Greyson", slug: null as string | null },
];

const rowCls =
  "-mb-4 mt-14 flex h-[432px] cursor-grab touch-pan-x touch-pan-y list-none gap-[10.7px] overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth py-4 pr-[53px] pl-[51px] [-webkit-overflow-scrolling:touch] [scrollbar-width:none] focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-secondary-200 data-[dragging=true]:cursor-grabbing data-[dragging=true]:scroll-auto data-[dragging=true]:select-none [&::-webkit-scrollbar]:hidden tablet:pl-4 phone:mt-[31px] phone:h-[398px] phone:px-6";

const cardCls =
  "relative h-[400px] flex-[0_0_322px] overflow-hidden rounded-xl bg-primary-200 text-white-100 transition-[transform] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] [-webkit-tap-highlight-color:transparent] odd:[transform:rotate(2deg)] even:[transform:rotate(-3deg)] focus-within:z-2 focus-within:[transform:rotate(0deg)] active:z-2 active:[transform:rotate(0deg)] can-hover:hover:z-2 can-hover:hover:[transform:rotate(0deg)] motion-reduce:transition-none phone:h-[366px] phone:basis-[300px] phone:[&_h3]:text-[16px] phone:[&_h3]:uppercase";

export default function FeaturedCoaches() {
  return (
    <section className="overflow-hidden bg-white-100 py-24 phone:py-16" aria-labelledby="featured-title">
      <header className="flex flex-col items-center gap-0 text-center">
        <p className="mb-2 text-[15px]/4 font-medium text-secondary-200 uppercase">Featured coaches</p>
        <h2
          className="text-[48px]/14 font-bold tracking-[-0.02em] nav:text-[40px]/12 tablet:text-[32px]/10 phone:max-w-[280px] phone:text-[32px]/[38px] phone:tracking-[0]"
          id="featured-title"
        >
          <span className="phone:hidden">Not quite the right fit?</span>
          <span className="hidden phone:inline">Top performing coaches</span>
        </h2>
        <p className="mt-4 text-base text-primary-80">
          <span className="phone:hidden">
            See other coaches that matches the one you’re looking for.
          </span>
          <span className="hidden phone:inline">
            Connecting athletes with private sports coaches, Australia-wide!
          </span>
        </p>
      </header>

      <DragScroller className={rowCls} label="Featured coaches">
        {featured.map((coach, index) => (
          <li className={cardCls} key={`${coach.slug}-${index}`}>
            <Image
              src={`/images/profile/featured-${index + 1}-v3.webp`}
              alt=""
              fill
              unoptimized
              sizes="322px"
              className="object-cover"
            />

            {coach.slug && (
              <Link
                href={`/coaches/${coach.slug}`}
                className="absolute inset-0 z-3 rounded-[inherit] focus-visible:-outline-offset-6 focus-visible:outline-3 focus-visible:outline-white-100"
                aria-label={`View ${coach.name}'s profile`}
                draggable={false}
              />
            )}

            <CoachCardDetails
              coach={{
                name: coach.name,
                sport: "Netball",
                sportIcon: "netball",
                rating: "4.9",
                reviews: 132,
                fee: 70,
              }}
            />
          </li>
        ))}
      </DragScroller>

      <div className="mt-[123px] flex justify-center phone:mt-[78px] phone:px-6">
        <Link href="/#coach-listing" className="inline-flex h-14 items-center justify-center gap-2 rounded-lg border-none bg-secondary-200 px-8 text-base font-semibold whitespace-nowrap text-white-100 transition-[background,transform] duration-[180ms] ease-[ease] hover:bg-secondary-hover focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary-200 active:[transform:scale(0.98)] motion-reduce:transition-none phone:h-12 phone:w-full phone:rounded-xl"
        >
          View All Coaches
        </Link>
      </div>
    </section>
  );
}
