import type { Coach, SportIconType } from "@/lib/coaches";
import Icon from "@/components/ui/Icon";

export function VerifiedIcon() {
  return <Icon src="/images/coaches/material-symbols_verified.svg" width={24} className="block size-6 flex-[0_0_24px]" />;
}

const sportIconFiles: Record<SportIconType, string> = {
  football: "/icons/sports/proicons_soccer.svg",
  netball: "/images/coaches/solar_volleyball-outline.svg",
  swimming: "/icons/sports/osmic_swimming-14.svg",
  basketball: "/icons/sports/streamline-plump_ball.svg",
  tennis: "/icons/sports/boxicons_tennis-ball.svg",
  cricket: "/icons/sports/ic_sharp-sports-cricket.svg",
  rugby: "/icons/sports/solar_rugby-bold.svg",
};

export function SportIcon({ type }: { type: SportIconType }) {
  return <Icon src={sportIconFiles[type]} width={16} />;
}

export function StarIcon() {
  return <Icon src="/images/coaches/material-symbols-light_star.svg" width={24} />;
}

export function CoachCardDetails({
  coach,
}: {
  coach: Pick<Coach, "name" | "sport" | "sportIcon" | "rating" | "reviews" | "fee">;
}) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-card-fade" />

      <div className="absolute inset-x-6 bottom-6 z-[2] flex min-w-0 flex-col items-start gap-2 text-white-100">
        <h3 className="mb-1 flex w-full items-center gap-[7px] font-heading text-[20px] leading-6 font-semibold text-white-100 tablet:text-[18px]">
          <span className="truncate">{coach.name}</span>
          <VerifiedIcon />
        </h3>

        <span className="inline-flex h-[26px] w-fit items-center gap-2 rounded-[100px] bg-secondary-200 pr-[11px] pl-2.5 font-heading text-[14px] leading-5 font-medium whitespace-nowrap text-white-100 [&_img]:size-4 [&_img]:flex-[0_0_16px]">
          <SportIcon type={coach.sportIcon} />
          {coach.sport}
        </span>

        <div
          className="mt-[3px] flex items-center gap-0 font-body text-[16px] leading-6 text-white-100 [&_img]:size-6 [&_img]:flex-[0_0_24px]"
          aria-label={`${coach.rating} out of 5 stars, ${coach.reviews} reviews`}
        >
          <StarIcon />
          <span className="font-semibold">{coach.rating}</span>
          <span className="ml-2 font-normal text-white-80">({coach.reviews} reviews)</span>
        </div>

        <p className="m-0 font-body text-[16px] leading-6 font-normal text-white-80 [&_strong]:font-bold [&_strong]:text-white-100">
          Starting from <strong>${coach.fee}</strong> /session
        </p>
      </div>
    </>
  );
}
