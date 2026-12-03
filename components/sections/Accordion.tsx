"use client";

import { useId, useState } from "react";

export interface AccordionEntry {
  title: string;
  body: string;
}

type Variant = "default" | "faq" | "faqPink";

function PlusMinusIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="block size-5 phone:size-4">
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {!open && (
        <path d="M12 5v14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      )}
    </svg>
  );
}

const itemClass = {
  default: "border-b border-b-[#cfd3d6] last:border-b-transparent",
  faq: "relative [border-bottom:none] not-first:before:absolute not-first:before:top-0 not-first:before:left-1/2 not-first:before:h-px not-first:before:w-screen not-first:before:[transform:translateX(-50%)] not-first:before:bg-[#e8eaeb] not-first:before:content-['']",
  faqPink:
    "relative [border-bottom:none] not-first:before:absolute not-first:before:top-0 not-first:before:left-1/2 not-first:before:h-px not-first:before:w-screen not-first:before:[transform:translateX(-50%)] not-first:before:bg-black-20 not-first:before:content-['']",
};

const triggerBase =
  "group flex w-full cursor-pointer items-center justify-between gap-4 border-none text-left font-heading font-bold focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary-200";
const triggerClass = {
  default: {
    closed: `${triggerBase} py-6 text-[28px] leading-9 text-primary-200 tablet:text-[22px] tablet:leading-[30px] phone:text-xl phone:leading-6`,
    open: `${triggerBase} pt-6 pb-[15px] text-[28px] leading-9 text-secondary-200 tablet:text-[22px] tablet:leading-[30px] phone:text-xl phone:leading-6 phone:pb-2`,
  },
  faq: {
    closed: `${triggerBase} py-6 text-2xl leading-8 text-primary-200 phone:gap-10 phone:py-4 phone:text-xl phone:leading-6`,
    open: `${triggerBase} pt-6 pb-3 text-2xl leading-8 text-secondary-200 phone:gap-10 phone:pt-4 phone:text-xl phone:leading-6 phone:pb-2`,
  },
};

const toggleClass =
  "inline-flex size-[38px] flex-[0_0_38px] items-center justify-center rounded-[50%] bg-secondary-200 text-white-100 transition-[background,transform] duration-[180ms,240ms] ease-[ease] group-hover:bg-secondary-hover motion-reduce:transition-none phone:size-8 phone:flex-[0_0_32px]";

export default function Accordion({
  items,
  className,
  variant = "default",
}: {
  items: AccordionEntry[];
  className?: string;
  variant?: Variant;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const triggers = triggerClass[variant === "default" ? "default" : "faq"];
  const textClass =
    variant === "default" ? "pb-6" : "pb-6 phone:pb-4";

  return (
    <ul className={className}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const triggerId = `${baseId}-trigger-${index}`;

        return (
          <li key={item.title} className={itemClass[variant]}>
            <h3>
              <button
                type="button"
                id={triggerId}
                className={isOpen ? triggers.open : triggers.closed}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{item.title}</span>
                <span className={toggleClass}>
                  <PlusMinusIcon open={isOpen} />
                </span>
              </button>
            </h3>

            <div
              className={`grid transition-[grid-template-rows] duration-[260ms] ease-[ease] motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
            >
              <div className="min-h-0 overflow-hidden">
                <p className={`max-w-[560px] text-base ${textClass}`}>{item.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
