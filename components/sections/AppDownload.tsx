import Image from "next/image";
import Link from "next/link";
import AppPhone from "./AppPhone";
import styles from "./PageSections.module.css";

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.100 2.8-2.200.9-1.300 1.300-2.500 1.300-2.600-.1 0-2.500-1-2.500-3.800ZM14.200 5.800c.6-.8 1.100-1.900.9-3-.9 0-2.100.6-2.700 1.400-.6.700-1.100 1.800-1 2.900 1 .1 2.100-.5 2.800-1.300Z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 3.500v17l15-8.500L5 3.500Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="m5 3.500 10 10M5 20.500l10-10" stroke="currentColor" strokeWidth="1.600" />
    </svg>
  );
}

export default function AppDownload() {
  return (
    <section className={styles.app} aria-labelledby="app-title">
      <div className={`${styles.container} ${styles.appGrid}`}>
        <div className={styles.appCopy}>
          <h2 className={styles.title} id="app-title">
            Find Your Coach.
            <br />
            Anywhere. Anytime.
          </h2>
          <p className={styles.lead}>
            Discover coaches, check availability, and book your next session
            wherever you are. Download our app and get started today.
          </p>
        </div>

        <AppPhone />

        <div className={styles.appCard}>
          <div className={styles.qrRow}>
            <Image
              className={styles.qrImage}
              src="/images/sections/qr-code.png"
              alt="QR code linking to the app download page"
              width={130}
              height={130}
            />
            <p className={styles.qrText}>
              Scan with your phone camera to open the download page.
            </p>
          </div>

          <p className={styles.storeNote}>
            Or use the links below to download the app.
          </p>

          <div className={styles.storeButtons}>
            <Link href="#app-store" className={styles.button}>
              <AppleIcon />
              App Store
            </Link>
            <Link href="#play-store" className={styles.button}>
              <PlayIcon />
              Play Store
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
