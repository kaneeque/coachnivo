import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import AppDownload from "@/components/sections/AppDownload";
import Faq from "@/components/sections/Faq";
import type { CoachProfileData } from "@/lib/profile";
import FeaturedCoaches from "./FeaturedCoaches";
import Icon from "@/components/ui/Icon";
import ProfileHero from "./ProfileHero";
import ProfileTabs from "./ProfileTabs";

const bookingBtn =
  "focus-ring flex h-14 w-full items-center justify-center gap-2 rounded-xl text-base font-semibold transition-[background,border-color] duration-[160ms] ease-[ease] motion-reduce:transition-none";

export default function CoachProfile({ profile }: { profile: CoachProfileData }) {
  const { coach } = profile;

  const stats = [
    { icon: <Icon src="/icons/tdesign_time.svg" width={20} className="size-5" />, value: profile.responseTime, label: "Response" },
    { icon: <Icon src="/icons/streamline_graph-arrow-increase.svg" width={20} className="size-5" />, value: profile.acceptance, label: "Acceptance" },
    { icon: <Icon src="/icons/hugeicons_repost.svg" width={20} className="size-5" />, value: profile.repeatClients, label: "Repeat clients" },
  ];

  return (
    <>
      <Navbar variant="overlay" />

      <main className="bg-white-100">
        <ProfileHero name={coach.name} avatar={profile.avatar} />

        <div className="relative z-2 -mt-8 rounded-t-[32px] bg-white-100 pt-[76px] pb-16 tablet:pt-20 phone:mt-0 phone:rounded-none phone:pt-[57px] phone:pb-24">
          <div className="profile-container">
            <header className="flex items-stretch justify-between gap-6 tablet:flex-col phone:grid phone:grid-cols-[minmax(0,1fr)_auto] phone:grid-rows-[32px_auto_auto] phone:[align-items:start] phone:gap-x-4 phone:gap-y-0">
              <div className="min-w-0 phone:contents">
                <h1 className="text-[32px]/10 font-bold tracking-[-0.01em] phone:col-start-1 phone:row-start-1 phone:text-2xl">{coach.name}</h1>

                <p className="mt-[7px] flex items-center gap-4 text-base phone:col-start-1 phone:row-start-2 phone:mt-2 phone:flex-col phone:items-start phone:gap-2">
                  <span className="font-bold text-[#9a9a9a]">{profile.handle}</span>
                  <span className="inline-flex items-center gap-[5px] text-primary-80 phone:text-sm">
                    <Icon src="/icons/map-pin-outline.svg" width={14} className="size-3.5" />
                    {profile.location}
                  </span>
                </p>

                <ul className="mt-3 flex flex-wrap gap-2 phone:col-[1/-1] phone:row-start-3 phone:mt-[25px]" aria-label="Sports">
                  {profile.tags.map((tag) => (
                    <li key={tag.label} className="inline-flex h-7 items-center gap-1.5 rounded-[100px] bg-[#fdeee9] pr-[13px] pl-3 text-xs font-semibold whitespace-nowrap text-secondary-200">
                      <Icon src={tag.icon === "activity" ? "/icons/activity.svg" : "/icons/award.svg"} width={14} className="size-3.5" />
                      {tag.label}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex shrink-0 flex-col items-end tablet:items-start phone:col-start-2 phone:row-[1/span_2] phone:items-end phone:text-right">
                <p
                  className="flex items-center gap-2 font-heading text-[28px]/10 font-bold text-primary-200 phone:text-[22px]/7"
                  aria-label={`${profile.rating} out of 5 stars`}
                >
                  <Icon src="/icons/material-symbols-light_star-2.svg" width={26} height={23} className="-mr-0.5 h-[23px] w-[26px]" />
                  {profile.rating}
                </p>
                <p className="mt-[3px] text-base text-ash">{profile.reviewCount} reviews</p>

                <p className="mt-auto inline-flex h-9 items-center gap-[4.5px] rounded-lg bg-[#fef4ee] px-2.5 text-sm font-semibold text-secondary-200 phone:mt-[7px]">
                  <Icon src="/icons/boxicons_check-shield-1.svg" width={24} className="size-6" />
                  Verified
                  <span className="inline-flex size-5 items-center justify-center rounded-[50%] bg-secondary-200 text-xs font-bold text-white-100">{profile.verifiedChecks}</span>
                </p>
              </div>
            </header>

            <ul className="mt-6 grid grid-cols-3 gap-2 tablet:grid-cols-1 phone:mt-[25px]">
              {stats.map((stat) => (
                <li key={stat.label} className="flex h-[66px] flex-col items-center justify-center rounded-xl bg-mist phone:h-16">
                  <p className="flex items-center gap-1.5 font-heading text-[20px]/6 font-bold text-primary-200">
                    {stat.icon}
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-sm text-ash">{stat.label}</p>
                </li>
              ))}
            </ul>

            <div className="mt-16 grid grid-cols-[minmax(0,931px)_minmax(0,349px)] [align-items:start] justify-between nav:grid-cols-[minmax(0,1fr)] nav:gap-y-8 tablet:mt-10">
              <ProfileTabs packages={profile.packages} name={coach.name} />

              <aside className="rounded-2xl border border-black-20 bg-white-100 px-[23px] pt-[23px] pb-6 nav:-order-1 phone:hidden" aria-label="Book this coach">
                <p className="flex items-center gap-[3px] text-[14px]/6 text-ash">
                  <Icon src="/icons/material-symbols-light_star.svg" width={16} height={14} className="h-3.5 w-4" />
                  <strong className="font-bold text-primary-200">{profile.sidebarRating}</strong>
                  <span>({profile.sidebarReviews} reviews)</span>
                </p>

                <p className="mt-3 inline-flex h-8 items-center gap-1 rounded-lg bg-[#e6f7f0] pr-[10.5px] pl-[7.5px] text-sm font-semibold text-[#12b76a]">
                  <Icon src="/icons/CheckCircle.svg" width={20} className="size-5" />
                  Verified coach
                </p>

                <p className="mt-3 flex h-7 items-center gap-1 rounded-md bg-[#f8f9fb] px-2 text-sm text-primary-80">
                  <Icon src="/icons/map-pin-outline.svg" width={14} className="size-3.5" />
                  {profile.location}
                </p>

                <div className="mt-[19px] border-t border-t-[#eaecef] pt-5">
                  <p className="text-sm text-ash">Starting from</p>
                  <p className="mt-2 font-heading text-[32px]/10 font-bold tracking-[-0.01em] text-primary-200">${profile.startingFrom}</p>
                  <p className="mt-2.5 flex items-center gap-[3.5px] text-[16px]/5 font-semibold text-primary-80">
                    <Icon src="/icons/CalendarDots-1.svg" width={18} className="size-4.5" />
                    Next: Tomorrow
                  </p>
                </div>

                <button type="button" className={`${bookingBtn} mt-[22px] border-none bg-primary-200 text-white-100 hover:bg-primary-hover`}>
                  <Icon src="/icons/CalendarDots.svg" width={20} className="size-5" />
                  Book A Session
                </button>

                <button type="button" className={`${bookingBtn} mt-3 border border-black-20 bg-white-100 text-primary-200 hover:border-primary-200`}>
                  <Icon src="/icons/message-square.svg" width={16} className="size-4" />
                  Message {profile.firstName}
                </button>
              </aside>
            </div>
          </div>
        </div>

        <Faq tone="pink" />
        <FeaturedCoaches />
        <AppDownload variant="profile" />
      </main>

      <Footer />
    </>
  );
}
