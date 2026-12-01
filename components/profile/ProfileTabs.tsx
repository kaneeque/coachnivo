"use client";

import { useId, useState } from "react";
import type { CoachPackage } from "@/lib/profile";
import Icon from "@/components/ui/Icon";
import styles from "./Profile.module.css";

const tabs = ["Packages", "About", "Reels", "Reviews"] as const;
type Tab = (typeof tabs)[number];

function PackageCard({ item }: { item: CoachPackage }) {
  return (
    <article className={styles.package}>
      <div className={styles.packageHead}>
        <span className={styles.packageTile}>
          <Icon src="/icons/streamline-plump_ball.svg" width={29} />
        </span>

        <div className={styles.packageText}>
          <h3 className={styles.packageTitle}>{item.title}</h3>
          <p className={styles.packageMeta}>
            {item.sport} • {item.format}
          </p>
        </div>

        <div className={styles.packagePrice}>
          <p className={styles.priceValue}>${item.price}</p>
          <p className={styles.priceLabel}>package</p>
        </div>
      </div>

      <ul className={styles.packageFacts}>
        <li>
          <Icon src="/icons/bx_time-five-1.svg" width={24} />
          {item.duration}
        </li>
        <li>
          <Icon src="/icons/bx_time-five.svg" width={24} />
          {item.group}
        </li>
        <li>
          <Icon src="/icons/boxicons_location.svg" width={24} />
          {item.mode}
        </li>
      </ul>

      <div className={styles.packageFoot}>
        <span className={styles.nextPill}>
          <Icon src="/icons/boxicons_calendar-alt.svg" width={24} />
          Next: {item.next}
        </span>

        <button type="button" className={styles.bookButton}>
          Book session
          <Icon src="/icons/dashicons_arrow-right-alt2.svg" width={8} height={14} />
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
        className={styles.tabList}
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
            className={`${styles.tab} ${active === tab ? styles.tabActive : ""}`}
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
          className={styles.tabPanel}
        >
          {tab === "Packages" ? (
            <>
              <div className={styles.availableRow}>
                <span className={styles.availableChip}>
                  <Icon src="/icons/boxicons_check-shield.svg" width={24} />
                  {packages.length} available
                </span>
                <span className={styles.availableHint}>
                  Tap a package to see everything included
                </span>
              </div>

              <div className={styles.packageList}>
                {packages.map((item) => (
                  <PackageCard key={item.id} item={item} />
                ))}
              </div>
            </>
          ) : (
            <p className={styles.emptyPanel}>
              {tab} for {name} are coming soon.
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
