"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart, Share } from "./icons";
import styles from "./Profile.module.css";

export default function ProfileHero({
  name,
  avatar,
}: {
  name: string;
  avatar: { src: string; circle: boolean };
}) {
  const [saved, setSaved] = useState(false);
  const [shareNote, setShareNote] = useState("");

  async function handleShare() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({ title: `${name} on CoachNivo`, url });
        return;
      }

      await navigator.clipboard.writeText(url);
      setShareNote("Link copied");
      window.setTimeout(() => setShareNote(""), 2000);
    } catch {
      // The share sheet was dismissed or clipboard access was refused.
    }
  }

  return (
    <section className={styles.hero} aria-label={`${name} cover photo`}>
      <Image
        className={styles.cover}
        src="/images/profile/cover.webp"
        alt=""
        fill
        priority
        unoptimized
        sizes="100vw"
      />

      <div className={styles.heroInner}>
        <div className={styles.heroActions}>
          <button
            type="button"
            className={styles.circleButton}
            aria-label={saved ? `Remove ${name} from saved coaches` : `Save ${name}`}
            aria-pressed={saved}
            onClick={() => setSaved((value) => !value)}
          >
            <Heart
              className={styles.circleIcon}
              fill={saved ? "#ec5728" : "none"}
              stroke={saved ? "#ec5728" : "currentColor"}
            />
          </button>

          <button
            type="button"
            className={styles.circleButton}
            aria-label={`Share ${name}'s profile`}
            onClick={handleShare}
          >
            <Share className={styles.circleIcon} />
          </button>

          <span className={styles.srOnly} role="status">
            {shareNote}
          </span>
        </div>

        <div className={styles.avatar}>
          {avatar.circle ? (
            <Image src={avatar.src} alt={name} width={150} height={150} unoptimized priority />
          ) : (
            <span className={styles.avatarRing}>
              <Image
                src={avatar.src}
                alt={name}
                fill
                sizes="150px"
                className={styles.avatarPhoto}
              />
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
