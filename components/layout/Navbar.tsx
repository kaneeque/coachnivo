
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navigationLinks = [
  { label: "Find A Coach", href: "/#coach-listing" },
  { label: "Become A Coach", href: "/#become-a-coach" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Resources", href: "/#resources" },
];

export default function Navbar({
  variant = "solid",
}: {
  /** "overlay" floats transparently above a hero image (coach profile) */
  variant?: "solid" | "overlay";
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`site-header ${variant === "overlay" ? "site-header-overlay" : ""}`}
    >
      <nav className="navbar container" aria-label="Main navigation">

        {/* Brand logo */}
        <Link
          href="/"
          className="navbar-logo"
          aria-label="CoachNivo home"
          onClick={closeMenu}
        >
          <Image
            src="/icons/coachnivo-logo.svg"
            alt="CoachNivo"
            width={232}
            height={50}
            priority
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </Link>

        {/* Desktop navigation */}
        <div className="navbar-links">
          {navigationLinks.map((link) => (
            <Link key={link.label} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Authentication actions */}
        <div className="navbar-actions">
          <Link href="#login" className="nav-login">
            Login
          </Link>

          <Link href="#signup" className="nav-signup">
            Sign Up
          </Link>
        </div>

        {/* Accessible mobile menu toggle */}
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((previous) => !previous)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Mobile navigation */}
        <div
          className={`mobile-navigation ${
            isMenuOpen ? "is-open" : ""
          }`}
          id="mobile-navigation"
          aria-hidden={!isMenuOpen}
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="#login"
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            Login
          </Link>

          <Link
            href="#signup"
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
