"use client";

import Image from "next/image";
import Link from "@/components/ui/ScrollLink";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { container } from "../sections/parts";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "FAQs", href: "#faqs" },
  { label: "Blog", href: "#blog" },
];

const linkClass =
  "text-[14.5px] leading-6 text-white-80 transition-[color] duration-[160ms] ease-[ease] hover:text-white-100";

const getStarted = [
  { label: "Find A Coach", href: "#coach-listing" },
  { label: "Become A Coach", href: "#become-a-coach" },
  { label: "Business Solutions", href: "#business-solutions" },
  { label: "How It Works", href: "#how-it-works" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);
  const listId = `footer-${title.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <nav className="-mt-0.5 min-w-0 tablet:mt-0" aria-label={title}>
      <h3 className="mb-4 text-xl leading-7 font-semibold text-white-100 tablet:mb-0">
        <button
          type="button"
          className="group inline-flex cursor-default items-center gap-2 border-none bg-transparent p-0 text-inherit pointer-events-none tablet:w-full tablet:cursor-pointer tablet:py-3 tablet:pointer-events-auto phone:py-[17px] phone:text-[18px] phone:leading-6"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          {title}
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="hidden size-5 tablet:block tablet:transition-[transform] tablet:duration-[160ms] tablet:ease-[ease] tablet:group-aria-expanded:[transform:rotate(180deg)]">
            <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h3>

      <ul id={listId} className={`flex flex-col gap-2 tablet:pb-2 ${open ? "" : "tablet:hidden"}`}>
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const socials = [
  { label: "Facebook", href: "#facebook", icon: "/icons/ri_facebook-fill.svg" },
  { label: "LinkedIn", href: "#linkedin", icon: "/icons/ri_linkedin-fill.svg" },
  { label: "Instagram", href: "#instagram", icon: "/icons/ri_instagram-fill.svg" },
  { label: "X", href: "#x", icon: "/icons/ri_twitter-x-line.svg" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    console.log({ newsletterEmail: email.trim() });
    setEmail("");
  }

  return (
    <footer className="-mt-px bg-footer-background pt-[102px] text-white-100 phone:pt-[131px]">
      <div className={container}>
        <div className="grid grid-cols-[minmax(0,438px)_1fr_202px_223px_32px] gap-x-0 [align-items:start] nav:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_32px] nav:gap-y-10 tablet:grid-cols-[minmax(0,1fr)] tablet:gap-y-0">
          <div className="nav:col-span-full tablet:mb-10 phone:mb-12">
            <h2 className="max-w-[438px] text-2xl leading-8 font-bold text-white-100 tablet:w-full tablet:max-w-full phone:text-base phone:leading-6 phone:font-semibold">
              Join our newsletter to stay up to date on features and releases.
            </h2>

            <form
              className="mt-8 flex h-14 w-[438px] max-w-full items-center gap-2 rounded-xl bg-white-100 pr-2 pl-6 focus-within:[box-shadow:0_0_0_2px_var(--color-secondary-200)] tablet:w-full"
              onSubmit={handleSubmit}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="min-w-0 flex-1 border-none bg-transparent text-base text-primary-200 outline-none placeholder:text-primary-80"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button
                type="submit"
                className="inline-flex size-10 items-center justify-center rounded-lg border-none bg-secondary-200 text-white-100 hover:bg-secondary-hover"
                aria-label="Subscribe to the newsletter"
              >
                <Icon src="/icons/arrow icon.svg" width={23} />
              </button>
            </form>

            <p className="mt-4 max-w-[438px] text-sm text-white-80 tablet:w-full tablet:max-w-full">
              By subscribing you agree to with our Privacy Policy and provide
              consent to receive updates from our company.
            </p>
          </div>

          <span aria-hidden="true" className="nav:hidden" />

          <FooterColumn title="Quick links" links={quickLinks} />
          <FooterColumn title="Get started" links={getStarted} />

          <ul className="flex flex-col gap-2 nav:items-center tablet:mt-4 tablet:flex-row tablet:gap-3 phone:gap-2" aria-label="Social media">
            {socials.map((social) => (
              <li key={social.label}>
                <Link
                  href={social.href}
                  className="group inline-flex size-8 items-center justify-center rounded-[100px] bg-white-100 text-secondary-200 transition-[background-color,transform] duration-400 ease-[ease-out] hover:bg-secondary-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-secondary-200 motion-reduce:transition-none"
                  aria-label={social.label}
                >
                  <Icon
                    src={social.icon}
                    width={20}
                    className="block size-5 transition-[filter] duration-400 ease-[ease-out] group-hover:[filter:brightness(0)_invert(1)] group-focus-visible:[filter:brightness(0)_invert(1)]"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Image
          className="mt-[146px] block h-auto w-full tablet:mt-16 phone:mt-[69px]"
          src="/images/sections/footer-logo.png"
          alt="CoachNivo — Reach your next level"
          width={1312}
          height={290}
        />

        <div className="mt-[33px] flex items-center justify-between border-t border-t-[rgba(255,255,255,0.2)] pt-6 pb-[23px] text-base leading-6 text-white-80 tablet:flex-col tablet:items-start tablet:gap-3 phone:mt-1 phone:gap-5">
          <p className="text-inherit">© Copyright 2026. All Rights Reserved.</p>

          <ul className="flex gap-4 text-[14.5px]">
            <li>
              <Link href="#privacy" className="hover:text-white-100">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#terms" className="hover:text-white-100">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
