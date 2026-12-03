
export const container =
  "mx-auto w-[min(1312px,calc(100%-128px))] nav:w-[calc(100%-64px)] tablet:w-[calc(100%-32px)] phone:w-[calc(100%-48px)]";

export const header = "flex flex-col items-center gap-0 text-center";

export const eyebrow = "mb-2 text-[15px] leading-4 font-medium text-secondary-200 uppercase";

export const title =
  "text-[48px] leading-[56px] font-bold tracking-[-0.02em] nav:text-[40px] nav:leading-[48px] tablet:text-[32px] tablet:leading-[40px] phone:leading-[38px] phone:tracking-[0]";
export const titleDark = `${title} text-white-100`;

export const lead = "mt-4 text-base";
export const leadDark = `${lead} text-white-80`;

const buttonBase =
  "h-14 items-center justify-center gap-2 border-none bg-secondary-200 px-8 text-base font-semibold whitespace-nowrap text-white-100 transition-[background,transform] duration-[180ms] ease-[ease] hover:bg-secondary-hover active:[transform:scale(0.98)] focus-visible:outline-2 focus-visible:outline-offset-[3px] motion-reduce:transition-none";
export const button = `inline-flex rounded-lg phone:rounded-xl focus-visible:outline-primary-200 ${buttonBase}`;
export const buttonOnDark = `inline-flex rounded-lg phone:rounded-xl focus-visible:outline-white-100 ${buttonBase}`;
export const buttonStore = `inline-flex rounded-xl focus-visible:outline-primary-200 tablet:w-full ${buttonBase}`;
export const buttonHidden = `hidden rounded-lg phone:rounded-xl focus-visible:outline-primary-200 ${buttonBase}`;

export const cardTitle = "text-2xl leading-8 font-bold";
export const cardBody = "text-base";

export const centerAction = "mt-10 flex justify-center phone:mt-[41px]";

export const carousel =
  "phone:grid-cols-none phone:grid-flow-col phone:auto-cols-[100%] phone:mt-10 phone:-mr-6 phone:overflow-x-auto phone:pr-6 phone:[scroll-snap-type:x_mandatory] phone:[scrollbar-width:none] phone:[&::-webkit-scrollbar]:hidden";

export const desktopOnly = "phone:hidden";
export const mobileOnly = "hidden phone:inline";
