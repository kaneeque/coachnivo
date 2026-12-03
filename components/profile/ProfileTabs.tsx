"use client";

import { useId, useState } from "react";
import type { CoachPackage } from "@/lib/profile";
import Icon from "@/components/ui/Icon";

const tabs = ["Packages", "About", "Reels", "Reviews"] as const;
type Tab = (typeof tabs)[number];

function PackageCard({ item }: { item: CoachPackage }) {
  const facts = [
    ["/icons/bx_time-five-1.svg", item.duration],
    ["/icons/bx_time-five.svg", item.group],
    ["/icons/boxicons_location.svg", item.mode],
  ];

  return (
    <article className="rounded-2xl border border-black-20 bg-white-100 px-[31px] pt-[33px] pb-[31px] tablet:p-5 phone:p-4">
      <div className="flex items-start gap-2.5 tablet:flex-wrap phone:gap-[7px]">
        <span className="inline-flex size-[68px] flex-[0_0_68px] items-center justify-center rounded-xl bg-[#fef4ee] text-secondary-200 phone:size-12 phone:flex-[0_0_48px] phone:rounded-lg">
          <Icon src="/icons/streamline-plump_ball.svg" width={29} className="size-[29px] phone:size-6" />
        </span>

        <div className="min-w-0 flex-1 pt-1 phone:pt-0 phone:pr-2">
          <h3 className="text-2xl font-bold phone:text-base">{item.title}</h3>
          <p className="mt-[7px] text-base text-primary-80 phone:mt-[9px] phone:text-xs">
            {item.sport} • {item.format}
          </p>
        </div>

        <div className="shrink-0 text-right">
          <p className="font-heading text-[32px]/10 font-bold tracking-[-0.01em] text-primary-200 phone:text-[18px]/6">${item.price}</p>
          <p className="text-base text-[#9a9a9a] phone:text-xs">package</p>
        </div>
      </div>

      <ul className="mt-[18px] flex h-10 items-center gap-10 rounded-xl bg-mist px-5 nav:h-auto nav:flex-wrap nav:gap-x-8 nav:gap-y-3 nav:px-[22px] nav:py-2.5 phone:mt-[17px] phone:h-[34px] phone:flex-nowrap phone:justify-between phone:gap-0 phone:px-2 phone:py-0">
        {facts.map(([icon, text]) => (
          <li key={icon} className="inline-flex items-center gap-2 text-base text-primary-80 phone:gap-1 phone:text-xs">
            <Icon src={icon} width={24} className="size-6 phone:size-4" />
            {text}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between tablet:flex-col tablet:items-stretch tablet:gap-3 phone:mt-4 phone:items-start phone:gap-4">
        <span className="inline-flex h-8 items-center gap-2 rounded-lg bg-mist pr-[25px] pl-4 text-base font-semibold text-primary-80">
          <Icon src="/icons/boxicons_calendar-alt.svg" width={24} className="size-6" />
          Next: {item.next}
        </span>

        <button
          type="button"
          className="focus-ring inline-flex h-12 items-center justify-center gap-[5px] rounded-xl border-none bg-primary-200 px-5 text-base font-semibold text-white-100 transition-[background] duration-[160ms] ease-[ease] hover:bg-primary-hover motion-reduce:transition-none"
        >
          Book session
          <Icon src="/icons/dashicons_arrow-right-alt2.svg" width={8} height={14} className="h-3.5 w-2" />
        </button>
      </div>
    </article>
  );
}

export default function ProfileTabs({
  packages,
  name,
}: {
  packages: CoachPackage[];
  name: string;
}) {
  const [active, setActive] = useState<Tab>("Packages");
  const baseId = useId();

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const index = tabs.indexOf(active);
    let next = index;

    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;

    event.preventDefault();
    setActive(tabs[next]);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  }

  return (
    <div>
      <div
        className="grid h-14 grid-cols-4 rounded-xl bg-mist p-1 [box-shadow:inset_0_0_0_1px_#e6ebf1] tablet:overflow-x-auto phone:flex phone:justify-between phone:overflow-visible"
        role="tablist"
        aria-label={`${name} profile sections`}
        onKeyDown={handleKeyDown}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`${baseId}-tab-${index}`}
            aria-selected={active === tab}
            aria-controls={`${baseId}-panel-${index}`}
            tabIndex={active === tab ? 0 : -1}
            className={`focus-ring h-12 rounded-lg border-none text-[15px]/6 font-bold transition-[background,color] duration-[160ms] ease-[ease] motion-reduce:transition-none phone:flex-none phone:px-2 ${
              active === tab
                ? "bg-white-100 text-primary-200 [box-shadow:0_1px_3px_rgba(10,28,45,0.1)]"
                : "bg-transparent text-[#9a9fa8] hover:text-primary-200"
            }`}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab}
          role="tabpanel"
          id={`${baseId}-panel-${index}`}
          aria-labelledby={`${baseId}-tab-${index}`}
          hidden={active !== tab}
          className="mt-6"
        >
          {tab === "Packages" ? (
            <>
              <div className="flex items-center gap-4 tablet:flex-col tablet:items-start tablet:gap-2">
                <span className="inline-flex h-8 items-center gap-1 rounded-lg bg-mist pr-[9px] pl-3 text-base font-bold text-primary-200">
                  <Icon src="/icons/boxicons_check-shield.svg" width={24} className="size-6" />
                  {packages.length} available
                </span>
                <span className="text-base text-[#a3a3a3] phone:text-sm">
                  Tap a package to see everything included
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-4">
                {packages.map((item) => (
                  <PackageCard key={item.id} item={item} />
                ))}
              </div>
            </>
          ) : (
            <p className="rounded-2xl border border-dashed border-black-20 px-6 py-12 text-center text-base text-ash">
              {tab} for {name} are coming soon.
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
