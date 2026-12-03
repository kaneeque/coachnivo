import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import AppPhone from "./AppPhone";
import styles from "./PageSections.module.css";

export default function AppDownload({ variant = "listing" }: { variant?: "listing" | "profile" }) {
  return (
    <section
      className={`${styles.app} ${variant === "profile" ? styles.appProfile : ""}`}
      aria-labelledby="app-title"
    >
      <div className={`${styles.container} ${styles.appGrid}`}>
        <div className={styles.appCopy}>
          <h2 className={styles.title} id="app-title">
            <span className={variant === "profile" ? undefined : styles.desktopOnly}>
              Find Your Coach.
              <br />
              Anywhere. Anytime.
            </span>
            {variant !== "profile" && (
              <span className={styles.mobileOnly}>
                Find. Connect. Train. Progress. Anytime. Anywhere.
              </span>
            )}
          </h2>
          <p className={styles.lead}>
            <span className={variant === "profile" ? undefined : styles.desktopOnly}>
              Discover coaches, check availability, and book your next session
              wherever you are. Download our app and get started today.
            </span>
            {variant !== "profile" && (
              <span className={styles.mobileOnly}>
                Your coaching journey, wherever you go. Stay connected to coaches,
                athletes, sessions and opportunities through CoachNivo.
              </span>
            )}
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
              <Icon src="/icons/applecard.apple logo.svg" width={15} height={18} />
              App Store
            </Link>
            <Link href="#play-store" className={styles.button}>
              <Icon src="/icons/google-play logo.svg" width={18} />
              Play Store
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
