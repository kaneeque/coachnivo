import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import AppPhone from "./AppPhone";
import styles from "./PageSections.module.css";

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
