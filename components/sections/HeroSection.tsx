
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useScrollToSection } from "@/components/ui/useScrollToSection";
import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

const sports = [
  { id: "football", label: "Football", icon: "football" },
  { id: "swimming", label: "Swimming", icon: "swimming" },
  { id: "basketball", label: "Basketball", icon: "basketball" },
  { id: "netball", label: "Netball", icon: "netball" },
  { id: "afl", label: "AFL", icon: "afl" },
  { id: "tennis", label: "Tennis", icon: "tennis" },
  { id: "cricket", label: "Cricket", icon: "cricket" },
  { id: "rugby", label: "Rugby League", icon: "rugby" },
];

function ChevronDownIcon() {
  return (
    <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path
        d="m16 16 4 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const pillIcons: Record<string, string> = {
  football: "/icons/sports/proicons_soccer.svg",
  swimming: "/icons/sports/osmic_swimming-14.svg",
  basketball: "/icons/sports/streamline-plump_ball.svg",
  netball: "/icons/sports/solar_volleyball-outline.svg",
  tennis: "/icons/sports/boxicons_tennis-ball.svg",
  cricket: "/icons/sports/ic_sharp-sports-cricket.svg",
  afl: "/icons/sports/solar_rugby-bold.svg",
  rugby: "/icons/sports/solar_rugby-bold.svg",
};

const cls = {
  focusRing:
    "focus-visible:[outline:2px_solid_var(--color-secondary-200)] focus-visible:outline-offset-[3px]",
  fieldInput:
    "block h-6 w-full max-w-full border-none min-w-0 flex-[1_1_0] bg-transparent text-primary-80 [outline:0] placeholder:text-primary-80 placeholder:opacity-100",
  searchField: "flex h-12 w-full min-w-0 items-center",
};

function SportIcon({ type }: { type: string }) {
  switch (type) {
    case "swimming":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 8c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2M3 13c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2M3 18c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "basketball":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M3.5 9.2c5.5.7 9.8 4.5 11.3 11M8.3 3.7c.7 5.3 4.5 9.7 11 11.3M4.9 18.4 18.4 4.9"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "netball":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M5.5 5.5c4.5 1.2 8.2 5 9.4 9.5M18.5 5.5c-4.5 1.2-8.2 5-9.4 9.5M12 3v18"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "afl":
    case "rugby":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 5c4-3 11-2 14 2s0 11-5 13S3 16 3 11c0-2 1-4 2-6Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="m7 7 10 10M9 4l10 10M5 12l7 7"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "tennis":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M5.6 4.9c4.2 2.4 6.2 6.7 6.1 14.2M18.4 4.9c-4.2 2.4-6.2 6.7-6.1 14.2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "cricket":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="m5 18 9-12 2 1-8 13-3-2ZM15 5l2-2 4 4-2 2M4 20l2-2M18 14l3 3M17 17l3-3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="m12 7 3 2.2-1.1 3.5h-3.8L9 9.2 12 7ZM3.5 10l5.6-.8M15 9.2l5.5.8M10.1 12.7l-2.2 5.1M13.9 12.7l2.2 5.1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

function SportDropdown({
  selectedSport,
  onSelect,
  onClear,
}: {
  selectedSport: string;
  onSelect: (sport: string) => void;
  onClear: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredSports = useMemo(
    () =>
      sports.filter((sport) =>
        sport.label.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [searchTerm]
  );

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      setIsOpen(false);
      setSearchTerm("");
    }
  }

  function handleSelect(sport: string) {
    onSelect(sport);
    setIsOpen(false);
    setSearchTerm("");
  }

  return (
    <div
      className="relative h-full min-w-0 flex-[1_1_0] tablet:static tablet:w-full"
      ref={dropdownRef}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        className={`flex h-full w-full min-w-0 items-center justify-between gap-3 border-none text-left leading-6 text-primary-80 [outline:none] ${cls.focusRing}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select sport category"
      >
        <span className="truncate">
          {selectedSport || "Select sport category"}
        </span>

        <span
          className={`hidden size-5 flex-[0_0_20px] shrink-0 items-center justify-center text-primary-80 [transition:transform_200ms_ease] motion-reduce:transition-none ${
            isOpen ? "[transform:rotate(180deg)]" : ""
          }`}
        >
          <ChevronDownIcon />
        </span>
      </button>

      {selectedSport && (
        <button
          type="button"
          className="absolute top-1/2 right-3 inline-flex size-7 items-center justify-center rounded-[50%] border-none text-secondary-200 [transform:translateY(-50%)] hover:bg-secondary-20"
          aria-label={`Clear ${selectedSport} filter`}
          onClick={onClear}
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      )}

      {isOpen && (
        <div className="absolute top-[calc(100%+14px)] -left-3 z-200 w-[min(360px,calc(100vw-48px))] origin-top-left animate-sport-dropdown rounded-[14px] border border-[#eee] bg-white-100 p-3 [box-shadow:0_12px_32px_rgb(10_28_45/12%),0_3px_8px_rgb(10_28_45/5%)] motion-reduce:animate-none tablet:top-[calc(100%+8px)] tablet:right-0 tablet:left-0 tablet:w-auto tablet:max-w-none">
          <div className="mb-2 flex h-11 items-center gap-2.5 rounded-[9px] border border-[#e8e8e8] bg-[#fafafa] px-3 text-primary-80">
            <SearchIcon className="size-[17px] shrink-0" />
            <input
              type="search"
              className={cls.fieldInput}
              placeholder="Search sports..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "Enter") return;

                event.preventDefault();
                if (filteredSports[0]) handleSelect(filteredSports[0].label);
              }}
              aria-label="Search sports"
              autoFocus
            />
          </div>

          <div className="flex max-h-[280px] flex-col gap-[3px] overflow-y-auto overscroll-contain" role="listbox" aria-label="Sports">
            {filteredSports.length > 0 ? (
              filteredSports.map((sport) => (
                <button
                  type="button"
                  role="option"
                  aria-selected={selectedSport === sport.label}
                  className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-[9px] text-left text-[14px] [transition:background_160ms_ease,color_160ms_ease] hover:bg-secondary-20 hover:text-secondary-200 ${cls.focusRing} ${
                    selectedSport === sport.label
                      ? "bg-secondary-20 font-semibold text-secondary-200"
                      : "font-medium text-primary-200"
                  }`}
                  key={sport.label}
                  onClick={() => handleSelect(sport.label)}
                >
                  <span className="inline-flex size-[22px] shrink-0 items-center justify-center text-secondary-200 [&_svg]:size-5">
                    <SportIcon type={sport.icon} />
                  </span>

                  <span>{sport.label}</span>

                  {selectedSport === sport.label && (
                    <span className="ml-auto inline-flex size-5 items-center justify-center text-secondary-200 [&_svg]:size-[17px]">
                      <CheckIcon />
                    </span>
                  )}
                </button>
              ))
            ) : (
              <p className="px-2.5 py-[18px] text-center text-[13px]">
                No sports found.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function HeroSection() {
  const params = useSearchParams();
  const sport = params.get("sport") ?? "";
  const location = params.get("location") ?? "";

  return <HeroSectionView key={`${sport}|${location}`} sport={sport} location={location} />;
}

export function HeroSectionView({ sport = "", location: initialLocation = "" }: { sport?: string; location?: string }) {
  const router = useRouter();
  const scrollToSection = useScrollToSection();
  const [selectedSport, setSelectedSport] = useState(
    sports.find((item) => item.id === sport)?.label ?? "",
  );
  const [location, setLocation] = useState(initialLocation);

  function applySearch(sportLabel: string, place: string) {
    const query = new URLSearchParams();
    const typedSport = sports.find((item) => item.label.toLowerCase() === place.trim().toLowerCase());
    const id = sports.find((item) => item.label === sportLabel)?.id ?? typedSport?.id;
    if (typedSport) place = "";

    if (id) query.set("sport", id);
    if (place.trim()) query.set("location", place.trim());

    const search = query.toString();
    router.push(`/${search ? `?${search}` : ""}`, { scroll: false });
    scrollToSection("coach-listing");
  }

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    applySearch(selectedSport, location);
  }

  return (
    <>
    <section
      className="w-full rounded-b-hero bg-secondary-200 py-16 tablet:pt-[18px] tablet:pb-2"
      aria-labelledby="hero-title"
    >
      <div className="site-container flex flex-col items-center justify-center gap-4 tablet:w-[calc(100%-48px)] tablet:gap-2">

        <div className="mb-6 flex w-full flex-col items-center gap-2 text-center">
          <p className="font-heading text-[16px] leading-4 font-medium text-white-100 uppercase tablet:-mb-0.5 tablet:leading-6">
            COACH DIRECTORY
          </p>

          <h1
            id="hero-title"
            className="w-full max-w-[822px] text-[72px] leading-[80px] font-black tracking-[-0.02em] text-white-100 uppercase laptop:text-[56px] laptop:leading-16 tablet:text-[clamp(32px,11.8vw,48px)] tablet:leading-[46px] tablet:tracking-[0] desktop:relative desktop:top-0 desktop:-left-px"
          >
            FIND THE RIGHT COACH
          </h1>

          <p className="mt-2 w-full max-w-[700px] text-center whitespace-nowrap text-white-100 tablet:max-w-full tablet:whitespace-normal desktop:relative desktop:-left-px">
            Discover sports coaches across every sport, age and level.
          </p>
        </div>

        <form
          className="mb-6 grid h-16 min-h-16 w-full min-w-0 grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)_119px] grid-rows-[48px] items-center gap-x-2.5 gap-y-0 rounded-2xl bg-white-100 p-2 desktop:grid-cols-[minmax(0,569fr)_1px_minmax(0,559fr)_119px] desktop:gap-x-4 tablet:h-auto tablet:min-h-0 tablet:grid-cols-1 tablet:grid-rows-[auto] tablet:gap-x-2 tablet:p-4"
          role="search"
          onSubmit={handleSearch}
        >
          <div className={`${cls.searchField} col-1 row-1 gap-4 py-2 pr-2 pl-4 desktop:gap-2 tablet:relative tablet:min-h-14`}>
            <Icon src="/icons/DribbbleLogo.svg" width={24} className="size-6 max-w-6 min-w-6 flex-[0_0_24px] text-secondary-200" />

            <SportDropdown
              selectedSport={selectedSport}
              onClear={() => {
                setSelectedSport("");
                applySearch("", location);
              }}
              onSelect={(label) => {
                setSelectedSport(label);
                applySearch(label, location);
              }}
            />
          </div>

          <div className="col-2 row-1 h-8 w-px justify-self-center bg-black-20 tablet:hidden" aria-hidden="true" />

          <div className={`${cls.searchField} col-3 row-1 gap-4 py-2 pr-2 pl-4 desktop:gap-[7px] desktop:p-0 desktop:pl-1.5 tablet:col-1 tablet:row-2 tablet:min-h-14 border-none tablet:[border-top:1px_solid_var(--color-black-20)]`}>
            <span className="inline-flex size-6 flex-[0_0_24px] items-center justify-center text-secondary-200" aria-hidden="true">
              <Icon src="/icons/MapPin.svg" width={22} className="size-[22px] max-h-[22px] max-w-[22px] min-h-[22px] min-w-[22px] flex-[0_0_22px]" />
            </span>

            <label htmlFor="coach-location" className="sr-only border-none">
              Enter your location
            </label>

            <input
              id="coach-location"
              className={cls.fieldInput}
              type="text"
              placeholder="Enter your location"
              autoComplete="address-level2"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            />

            <button
              type="button"
              className="inline-flex size-12 max-w-12 border-none min-h-12 min-w-12 flex-[0_0_48px] items-center justify-center rounded-lg bg-secondary-20 text-secondary-200"
              aria-label="Use current location"
              title="Use current location"
            >
              <Icon src="/icons/fa7-solid_location.svg" width={48} />
            </button>
          </div>

          <button
            type="submit"
            className="col-4 row-1 inline-flex h-12 min-h-12 w-[119px] max-w-[119px] min-w-[119px] flex-[0_0_119px] items-center border-none justify-center self-center [justify-self:end] rounded-lg bg-secondary-200 px-8 py-4 text-[16px] leading-4 font-bold whitespace-nowrap text-white-100 tablet:col-1 tablet:row-3 tablet:mt-4 tablet:w-full tablet:max-w-none tablet:min-w-0 tablet:flex-[0_0_48px] tablet:justify-self-stretch tablet:rounded-xl tablet:p-0"
          >
            <span>Search</span>
            <span className="hidden tablet:items-center tablet:justify-center">
              <SearchIcon />
            </span>
          </button>
        </form>

        <div
          className="flex w-full flex-wrap items-center justify-start gap-2 desktop:gap-[9px] tablet:hidden tablet:justify-center"
          aria-label="Popular sports"
        >
          {sports.map((sport) => (
            <button
              type="button"
              className={`inline-flex h-[42px] min-h-[42px] items-center justify-center gap-2 rounded-[100px] border px-4 py-3 text-[16px] leading-4 font-bold whitespace-nowrap text-white-100 desktop:nth-7:pr-[17px] tablet:h-[38px] tablet:min-h-[38px] tablet:px-3 tablet:py-2.5 tablet:text-[13px] narrow:px-2.5 narrow:text-[12px] ${
                selectedSport === sport.label
                  ? "border-white-100 bg-white-20 hover:bg-white-20"
                  : "border-white-60 bg-transparent hover:bg-white-12"
              }`}
              key={sport.label}
              onClick={() => {
                const next = selectedSport === sport.label ? "" : sport.label;
                setSelectedSport(next);
                applySearch(next, location);
              }}
              aria-pressed={selectedSport === sport.label}
            >
              <Icon src={pillIcons[sport.icon]} width={16} className="size-4 flex-[0_0_16px]" />
              <span>{sport.label}</span>
            </button>
          ))}
        </div>

      </div>
    </section>

    <div className="hidden tablet:mx-auto tablet:mt-10 tablet:block tablet:w-[calc(100%-48px)]">
      <select
        className="tablet:h-10 tablet:w-full tablet:cursor-pointer tablet:appearance-none tablet:rounded-3xl tablet:border tablet:border-black-20 tablet:pr-11 tablet:pl-4 tablet:font-bold tablet:text-primary-200 tablet:hero-select-bg"
        aria-label="Filter by sport"
        value={selectedSport}
        onChange={(event) => {
          setSelectedSport(event.target.value);
          applySearch(event.target.value, location);
        }}
      >
        <option value="">Sports</option>
        {sports.map((sport) => (
          <option key={sport.id} value={sport.label}>
            {sport.label}
          </option>
        ))}
      </select>
    </div>
    </>
  );
}
