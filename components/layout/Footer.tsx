"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "../sections/PageSections.module.css";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "FAQs", href: "#faqs" },
  { label: "Blog", href: "#blog" },
];

const getStarted = [
  { label: "Find A Coach", href: "#coach-listing" },
  { label: "Become A Coach", href: "#become-a-coach" },
  { label: "Business Solutions", href: "#business-solutions" },
  { label: "How It Works", href: "#how-it-works" },
];

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const socials = [
  {
    label: "Facebook",
    href: "#facebook",
    icon: (
      <path
        d="M13.5 21v-7.500h2.500l.5-3h-3V8.600c0-.9.300-1.500 1.600-1.500h1.500V4.400c-.3 0-1.200-.1-2.200-.1-2.300 0-3.900 1.400-3.900 4v2.200H8v3h2.500V21h3Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "LinkedIn",
    href: "#linkedin",
    icon: (
      <path
        d="M5 9.500h3V20H5V9.500Zm1.500-5a1.700 1.700 0 1 1 0 3.400 1.700 1.700 0 0 1 0-3.400ZM10.500 9.500h2.900v1.400c.5-.9 1.600-1.700 3.200-1.700 3 0 3.900 1.900 3.900 4.700V20h-3v-5.300c0-1.300-.1-2.700-1.700-2.700s-1.900 1.200-1.900 2.600V20h-3.400V9.500Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "Instagram",
    href: "#instagram",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.500" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="3.600" stroke="currentColor" strokeWidth="2" />
        <circle cx="16.800" cy="7.200" r="1.100" fill="currentColor" />
      </>
    ),
  },
  {
    label: "X",
    href: "#x",
    icon: (
      <>
        <path
          d="M5 4.500h3.600l10.400 15h-3.600L5 4.500Z"
          stroke="currentColor"
          strokeWidth="1.800"
          strokeLinejoin="round"
        />
        <path d="M18.500 4.500 5.500 19.500" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />
      </>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Connect to the newsletter provider when it is available.
    console.log({ newsletterEmail: email.trim() });
    setEmail("");
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerTop}>
          {/* Newsletter */}
          <div>
            <h2 className={styles.newsletterTitle}>
              Join our newsletter to stay up to date on features and releases.
            </h2>

            <form className={styles.newsletterForm} onSubmit={handleSubmit}>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button
                type="submit"
                className={styles.newsletterSubmit}
                aria-label="Subscribe to the newsletter"
              >
                <ArrowRightIcon />
              </button>
            </form>

            <p className={styles.newsletterNote}>
              By subscribing you agree to with our Privacy Policy and provide
              consent to receive updates from our company.
            </p>
          </div>

          <span aria-hidden="true" />

          {/* Link columns */}
          <nav className={styles.footerColumn} aria-label="Quick links">
            <h3 className={styles.footerHeading}>Quick links</h3>
            <ul className={styles.footerLinks}>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.footerColumn} aria-label="Get started">
            <h3 className={styles.footerHeading}>Get started</h3>
            <ul className={styles.footerLinks}>
              {getStarted.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social links */}
          <ul className={styles.social} aria-label="Social media">
            {socials.map((social) => (
              <li key={social.label}>
                <Link
                  href={social.href}
                  className={styles.socialLink}
                  aria-label={social.label}
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    {social.icon}
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Image
          className={styles.footerLogo}
          src="/images/sections/footer-logo.png"
          alt="CoachNivo — Reach your next level"
          width={1312}
          height={290}
        />

        <div className={styles.footerBottom}>
          <p>© Copyright 2026. All Rights Reserved.</p>

          <ul>
            <li>
              <Link href="#privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="#terms">Terms of Service</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
