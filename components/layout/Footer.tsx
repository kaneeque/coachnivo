"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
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
    <nav className={styles.footerColumn} aria-label={title}>
      <h3 className={styles.footerHeading}>
        <button
          type="button"
          className={styles.footerToggle}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          {title}
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={styles.footerChevron}>
            <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h3>

      <ul id={listId} className={`${styles.footerLinks} ${open ? styles.footerLinksOpen : ""}`}>
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href}>{link.label}</Link>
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
                <Icon src="/icons/arrow icon.svg" width={23} />
              </button>
            </form>

            <p className={styles.newsletterNote}>
              By subscribing you agree to with our Privacy Policy and provide
              consent to receive updates from our company.
            </p>
          </div>

          <span aria-hidden="true" />

          {/* Link columns */}
          <FooterColumn title="Quick links" links={quickLinks} />
          <FooterColumn title="Get started" links={getStarted} />

          {/* Social links */}
          <ul className={styles.social} aria-label="Social media">
            {socials.map((social) => (
              <li key={social.label}>
                <Link
                  href={social.href}
                  className={styles.socialLink}
                  aria-label={social.label}
                >
                  <Icon src={social.icon} width={20} />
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
