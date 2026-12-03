"use client";

import Image from "next/image";
import Link from "@/components/ui/ScrollLink";
import { useState } from "react";

const navigationLinks = [
  { label: "Find A Coach", href: "/#coach-listing" },
  { label: "Become A Coach", href: "/#become-a-coach" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Resources", href: "/#resources" },
];

const cls = {
  link: "text-[16px] leading-6 font-bold whitespace-nowrap text-white-100 transition-opacity duration-200 ease-[ease] hover:opacity-75 nav:text-[11px]",
  button:
    "inline-flex h-12 min-w-[95px] items-center justify-center rounded-xl border-[1.5px] border-white-100 px-6 py-4 text-[12px] leading-4 font-semibold whitespace-nowrap [transition:background_200ms_ease,color_200ms_ease,opacity_200ms_ease] nav:min-w-[80px] nav:px-4 desktop:min-w-0 desktop:p-0 desktop:text-[16px] desktop:leading-6",
  mobileLink:
    "tablet:border-b tablet:border-b-white-60 tablet:py-[13px] tablet:text-[14px] tablet:font-semibold tablet:text-white-100",
};

const bars = [
  "group-aria-expanded:[transform:translateY(7px)_rotate(45deg)]",
  "group-aria-expanded:opacity-0",
  "group-aria-expanded:[transform:translateY(-7px)_rotate(-45deg)]",
];

export default function Navbar({
  variant = "solid",
}: {
  variant?: "solid" | "overlay";
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`z-100 w-full ${
        variant === "overlay"
          ? "absolute inset-x-0 top-0 bg-transparent"
          : "relative bg-secondary-200"
      }`}
    >
      <nav
        className="site-container flex min-h-[98px] items-center justify-between gap-6 nav:gap-4 tablet:min-h-[51px] tablet:w-[calc(100%-48px)]"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex h-[50px] w-[232px] shrink-0 items-center nav:w-[180px] tablet:h-8 tablet:w-[148px]"
          aria-label="CoachNivo home"
          onClick={closeMenu}
        >
          <Image
            src="/icons/coachnivo-logo.svg"
            alt="CoachNivo"
            width={232}
            height={50}
            priority
            className="h-auto max-h-[50px] w-full object-contain object-left desktop:[transform:translateX(2px)] tablet:max-h-none"
          />
        </Link>

        <div className="flex items-center gap-8 nav:gap-4 tablet:hidden desktop:[transform:translate(-1px,1px)]">
          {navigationLinks.map((link) => (
            <Link key={link.label} href={link.href} className={cls.link}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2 tablet:hidden desktop:gap-2.5">
          <Link
            href="#login"
            className={`${cls.button} bg-transparent text-white-100 hover:bg-white-60 desktop:w-[93px]`}
          >
            Login
          </Link>

          <Link
            href="#signup"
            className={`${cls.button} bg-white-100 text-secondary-200 hover:opacity-85 desktop:w-[108px]`}
          >
            Sign Up
          </Link>
        </div>

        <button
          type="button"
          className="group hidden size-10 flex-col items-center justify-center gap-[5px] rounded-lg border-none px-2 py-2.5 tablet:flex tablet:shrink-0 tablet:p-2.5"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((previous) => !previous)}
        >
          {bars.map((bar) => (
            <span
              key={bar}
              className={`block h-0.5 w-6 rounded-[2px] bg-white-100 [transition:transform_300ms_ease,opacity_200ms_ease] ${bar}`}
            />
          ))}
        </button>

        <div
          className={`hidden tablet:absolute tablet:inset-x-0 tablet:top-full tablet:flex tablet:flex-col tablet:gap-0 tablet:border-t tablet:border-t-white-60 tablet:bg-secondary-200 tablet:px-6 tablet:pt-3 tablet:pb-5 tablet:[box-shadow:0_8px_16px_rgb(0_0_0/10%)] tablet:[transition:opacity_200ms_ease,transform_200ms_ease,visibility_200ms_ease] ${
            isMenuOpen
              ? "tablet:visible tablet:opacity-100 tablet:pointer-events-auto tablet:[transform:translateY(0)]"
              : "tablet:invisible tablet:opacity-0 tablet:pointer-events-none tablet:[transform:translateY(-8px)]"
          }`}
          id="mobile-navigation"
          aria-hidden={!isMenuOpen}
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cls.mobileLink}
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="#login"
            className={cls.mobileLink}
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            Login
          </Link>

          <Link
            href="#signup"
            className={cls.mobileLink}
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  );
}
