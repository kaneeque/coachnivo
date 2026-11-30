
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const sports = [
  { label: "Football", icon: "football" },
  { label: "Swimming", icon: "swimming" },
  { label: "Basketball", icon: "basketball" },
  { label: "Netball", icon: "netball" },
  { label: "AFL", icon: "afl" },
  { label: "Tennis", icon: "tennis" },
  { label: "Cricket", icon: "cricket" },
  { label: "Rugby League", icon: "rugby" },
];

function CategoryIcon() {
  return (
    <svg
      className="category-icon"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M5.1 5.8c4.8 2.5 8.2 6.7 10.1 12.8M3 11.2c5.5-.9 11.2.2 16.1 3.1M8.2 2.8c3.1 4.2 5.2 9.6 5.6 17.7M17.8 4.6c-4.1 2.4-7.2 6.2-9.2 11.5"
        stroke="#FFFFFF"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      className="location-icon-svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="10"
        r="2.5"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function CurrentLocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <path
        d="M12 2v3M12 19v3M2 12h3M19 12h3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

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
}: {
  selectedSport: string;
  onSelect: (sport: string) => void;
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

      {isOpen && (
        <div className="sport-dropdown-menu">
          <div className="sport-dropdown-search">
            <SearchIcon />
            <input
              type="search"
              placeholder="Search sports..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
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
  const [selectedSport, setSelectedSport] = useState("");
  const [location, setLocation] = useState("");

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Connect this to your coach directory search when the listing API is ready.
    console.log({
      sport: selectedSport,
      location: location.trim(),
    });
  }

  return (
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
            <CategoryIcon />

            <SportDropdown
              selectedSport={selectedSport}
              onSelect={setSelectedSport}
            />
          </div>

          <div className="search-divider" aria-hidden="true" />

          <div className="search-field location-field">
            <span className="coach-location-icon" aria-hidden="true">
              <LocationIcon />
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
              <CurrentLocationIcon />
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
              onClick={() => setSelectedSport(sport.label)}
              aria-pressed={selectedSport === sport.label}
            >
              <SportIcon type={sport.icon} />
              <span>{sport.label}</span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
