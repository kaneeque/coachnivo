
"use client";

import { useRouter, useSearchParams } from "next/navigation";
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
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

function SearchIcon() {
  return (
    <svg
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

// Custom searchable sport dropdown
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

  // Close dropdown when clicking outside.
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

  // Close dropdown with Escape.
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
      className={`sport-dropdown ${isOpen ? "is-open" : ""}`}
      ref={dropdownRef}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        className="sport-dropdown-trigger"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select sport category"
      >
        <span className="sport-dropdown-value">
          {selectedSport || "Select sport category"}
        </span>

        <span className="field-chevron">
          <ChevronDownIcon />
        </span>
      </button>

      {selectedSport && (
        <button
          type="button"
          className="sport-dropdown-clear"
          aria-label={`Clear ${selectedSport} filter`}
          onClick={onClear}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      )}

      {isOpen && (
        <div className="sport-dropdown-menu">
          <div className="sport-dropdown-search">
            <SearchIcon />
            <input
              type="search"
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

          <div className="sport-dropdown-options" role="listbox" aria-label="Sports">
            {filteredSports.length > 0 ? (
              filteredSports.map((sport) => (
                <button
                  type="button"
                  role="option"
                  aria-selected={selectedSport === sport.label}
                  className={`sport-dropdown-option ${
                    selectedSport === sport.label ? "selected" : ""
                  }`}
                  key={sport.label}
                  onClick={() => handleSelect(sport.label)}
                >
                  <span className="sport-option-icon">
                    <SportIcon type={sport.icon} />
                  </span>

                  <span>{sport.label}</span>

                  {selectedSport === sport.label && (
                    <span className="sport-option-check">
                      <CheckIcon />
                    </span>
                  )}
                </button>
              ))
            ) : (
              <p className="sport-dropdown-empty">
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
    router.push(`/${search ? `?${search}` : ""}#coach-listing`);
  }

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    applySearch(selectedSport, location);
  }

  return (
    <>
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-container container">

        {/* Hero heading */}
        <div className="hero-heading">
          <p className="hero-eyebrow">COACH DIRECTORY</p>

          <h1 id="hero-title">FIND THE RIGHT COACH</h1>

          <p className="hero-description">
            Discover sports coaches across every sport, age and level.
          </p>
        </div>

        {/* Coach search form */}
        <form
          className="coach-search"
          role="search"
          onSubmit={handleSearch}
        >
          <div className="search-field category-field">
            <Icon src="/icons/DribbbleLogo.svg" width={24} className="category-icon" />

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

          <div className="search-divider" aria-hidden="true" />

          <div className="search-field location-field">
            <span className="coach-location-icon" aria-hidden="true">
              <Icon src="/icons/MapPin.svg" width={22} className="location-icon-svg" />
            </span>

            <label htmlFor="coach-location" className="sr-only">
              Enter your location
            </label>

            <input
              id="coach-location"
              type="text"
              placeholder="Enter your location"
              autoComplete="address-level2"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            />

            <button
              type="button"
              className="current-location-button"
              aria-label="Use current location"
              title="Use current location"
            >
              <Icon src="/icons/fa7-solid_location.svg" width={48} />
            </button>
          </div>

          <button type="submit" className="coach-search-button">
            <span className="desktop-search-label">Search</span>
            <span className="mobile-search-icon">
              <SearchIcon />
            </span>
          </button>
        </form>

        {/* Popular sports filters */}
        <div className="sports-filters" aria-label="Popular sports">
          {sports.map((sport) => (
            <button
              type="button"
              className={`sport-filter ${
                selectedSport === sport.label ? "active" : ""
              }`}
              key={sport.label}
              onClick={() => {
                const next = selectedSport === sport.label ? "" : sport.label;
                setSelectedSport(next);
                applySearch(next, location);
              }}
              aria-pressed={selectedSport === sport.label}
            >
              <Icon src={pillIcons[sport.icon]} width={16} />
              <span>{sport.label}</span>
            </button>
          ))}
        </div>

      </div>
    </section>

    <div className="hero-sports-select">
      <select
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
