"use client";

import Image from "next/image";
import { useState } from "react";
import Icon from "@/components/ui/Icon";

const circleBtn =
  "focus-ring inline-flex size-10 items-center justify-center rounded-[50%] border-none bg-white-100 p-0 text-primary-200 transition-[transform] duration-[160ms] ease-[ease] hover:[transform:scale(1.06)] motion-reduce:transition-none";

export default function ProfileHero({
  name,
  avatar,
}: {
  name: string;
  avatar: { src: string };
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
    }
  }

  return (
    <section className="relative h-[459px] bg-[#1c3a4a] tablet:h-[300px] phone:h-[381px]" aria-label={`${name} cover photo`}>
      <Image
        className="object-cover object-top phone:hidden"
        src="/images/profile/cover.webp"
        alt=""
        fill
        priority
        unoptimized
        sizes="100vw"
      />
      <Image
        className="hidden object-cover phone:block"
        src="/images/profile/cover-mobile.webp"
        alt=""
        fill
        unoptimized
        sizes="100vw"
      />

      <div className="profile-container relative h-full">
        <div className="absolute top-[120px] right-0 z-3 flex gap-3 tablet:top-24 phone:top-[74px]">
          <button
            type="button"
            className={circleBtn}
            aria-label={saved ? `Remove ${name} from saved coaches` : `Save ${name}`}
            aria-pressed={saved}
            onClick={() => setSaved((value) => !value)}
          >
            <Icon
              src="/icons/heart.svg"
              width={18}
              className={saved ? "size-[18px] icon-saved" : "size-[18px]"}
            />
          </button>

          <button
            type="button"
            className={circleBtn}
            aria-label={`Share ${name}'s profile`}
            onClick={handleShare}
          >
            <Icon src="/icons/share-2.svg" width={18} className="size-[18px]" />
          </button>

          <span className="sr-only [clip-path:none]" role="status">
            {shareNote}
          </span>
        </div>

        <div className="absolute top-[335px] left-0 z-3 size-[150px] tablet:top-[220px] tablet:size-28 phone:top-[304px] phone:size-30">
          <span className="relative block size-[150px] overflow-hidden rounded-[50%] border-[6px] border-white-100 bg-[#e8ecf1] tablet:size-28 phone:size-30">
            <Image
              src={avatar.src}
              alt={name}
              fill
              sizes="150px"
              className="object-cover object-[50%_18%]"
            />
          </span>
        </div>
      </div>
    </section>
  );
}
