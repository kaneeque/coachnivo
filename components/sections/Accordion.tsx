"use client";

import { useId, useState } from "react";
import styles from "./PageSections.module.css";

export interface AccordionEntry {
  title: string;
  body: string;
}

function PlusMinusIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {!open && (
        <path d="M12 5v14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      )}
    </svg>
  );
}

/** Single-open accordion shared by "How to choose" and the FAQ. */
export default function Accordion({
  items,
  className,
  itemClassName,
}: {
  items: AccordionEntry[];
  className?: string;
  itemClassName?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <ul className={className}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const triggerId = `${baseId}-trigger-${index}`;

        return (
          <li
            key={item.title}
            className={`${styles.accordionItem} ${itemClassName ?? ""} ${
              isOpen ? styles.isOpen : ""
            }`}
          >
            <h3>
              <button
                type="button"
                id={triggerId}
                className={styles.accordionTrigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{item.title}</span>
                <span className={styles.toggle}>
                  <PlusMinusIcon open={isOpen} />
                </span>
              </button>
            </h3>

            <div
              className={styles.accordionPanel}
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
            >
              <div className={styles.accordionPanelInner}>
                <p>{item.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
