import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import AppPhone from "./AppPhone";
import {
  buttonStore,
  container,
  desktopOnly,
  leadDark,
  mobileOnly,
  titleDark,
} from "./parts";

export default function AppDownload({ variant = "listing" }: { variant?: "listing" | "profile" }) {
  const profile = variant === "profile";

  return (
    <section
      className={`overflow-hidden bg-footer-background pt-[83px] ${
        profile ? "phone:pt-[102px]" : "phone:pt-16"
      }`}
      aria-labelledby="app-title"
    >
      <div
        className={`${container} relative grid grid-cols-[1fr_350px_1fr] items-center gap-x-6 nav:grid-cols-[minmax(0,1fr)] nav:justify-items-center nav:gap-y-10 nav:text-center tablet:justify-items-stretch tablet:text-left phone:gap-y-[17px]`}
      >
        <div className="-mt-[46px] nav:mt-0">
          <h2 className={`${titleDark} max-w-[440px]`} id="app-title">
            <span className={profile ? undefined : desktopOnly}>
              Find Your Coach.
              <br />
              Anywhere. Anytime.
            </span>
            {!profile && (
              <span className={mobileOnly}>
                Find. Connect. Train. Progress. Anytime. Anywhere.
              </span>
            )}
          </h2>
          <p className={`${leadDark} max-w-[440px]`}>
            <span className={profile ? undefined : desktopOnly}>
              Discover coaches, check availability, and book your next session
              wherever you are. Download our app and get started today.
            </span>
            {!profile && (
              <span className={mobileOnly}>
                Your coaching journey, wherever you go. Stay connected to coaches,
                athletes, sessions and opportunities through CoachNivo.
              </span>
            )}
          </p>
        </div>

        <AppPhone />

        <div className="-mt-[46px] w-[431px] [justify-self:end] rounded-2xl bg-white-100 p-6 nav:mt-0 nav:justify-self-center tablet:w-full">
          <div className="flex items-start gap-4 border-b border-b-[#d9dcdf] pb-[31px] tablet:pb-4">
            <Image
              className="box-border size-[130px] flex-[0_0_130px] rounded-md border border-[#d9dcdf] p-3 tablet:mt-1.5 tablet:size-[84px] tablet:flex-[0_0_84px] tablet:p-2"
              src="/images/sections/qr-code.png"
              alt="QR code linking to the app download page"
              width={130}
              height={130}
            />
            <p className="mt-[38px] text-base tablet:mt-0">
              Scan with your phone camera to open the download page.
            </p>
          </div>

          <p className="mt-8 mr-0 mb-6 ml-[5px] text-base tablet:my-4 tablet:ml-0">
            Or use the links below to download the app.
          </p>

          <div className="flex gap-2 tablet:flex-col">
            <Link href="#app-store" className={buttonStore}>
              <Icon src="/icons/applecard.apple logo.svg" width={15} height={18} className="flex-none" />
              App Store
            </Link>
            <Link href="#play-store" className={buttonStore}>
              <Icon src="/icons/google-play logo.svg" width={18} className="flex-none" />
              Play Store
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
