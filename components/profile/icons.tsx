import type { SVGProps } from "react";

/** Stroke icons for the coach profile (24px grid, currentColor). */
function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const StarFilled = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21.1 7 14.2 2 9.300l6.9-1L12 2Z" />
  </svg>
);

export const PinFilled = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 1.500a8 8 0 0 0-8 8c0 5.600 8 13 8 13s8-7.400 8-13a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"
      fill="currentColor"
    />
  </svg>
);

export const PinOutline = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);

export const Clock = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </Icon>
);

export const TrendingUp = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="m22 7-8.500 8.500-5-5L2 17" />
    <path d="M16 7h6v6" />
  </Icon>
);

export const Repeat = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="m17 2 4 4-4 4" />
    <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
    <path d="m7 22-4-4 4-4" />
    <path d="M21 13v1a4 4 0 0 1-4 4H3" />
  </Icon>
);

export const ShieldCheck = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M12 2.500 4 5.500v6c0 5 3.400 8.700 8 10 4.600-1.300 8-5 8-10v-6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);

export const Activity = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </Icon>
);

export const Medal = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <circle cx="12" cy="9" r="6" />
    <path d="m8.500 14-1.500 8 5-3 5 3-1.500-8" />
  </Icon>
);

export const Heart = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M19 14c1.500-1.500 3-3.200 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7Z" />
  </Icon>
);

export const Share = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.600 13.500 6.800 4M15.400 6.500l-6.800 4" />
  </Icon>
);

export const Basketball = (p: SVGProps<SVGSVGElement>) => (
  <Icon strokeWidth={1.5} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M4.900 4.900c4.500 3 9.700 8.200 14.200 14.200M19.100 4.900C14.600 7.900 9.400 13.100 4.900 19.100M12 2v20M2 12h20" />
  </Icon>
);

export const Users = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <circle cx="9" cy="8" r="3.500" />
    <path d="M2.500 20a6.500 6.500 0 0 1 13 0" />
    <circle cx="17" cy="9" r="2.500" />
    <path d="M17.500 14.200A5.500 5.500 0 0 1 21.500 19.500" />
  </Icon>
);

export const Calendar = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
    <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
  </Icon>
);

export const ChevronRight = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="m9 18 6-6-6-6" />
  </Icon>
);

export const CheckCircle = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m8 12.500 2.800 2.800L16 9.500" />
  </Icon>
);

export const MessageSquare = (p: SVGProps<SVGSVGElement>) => (
  <Icon {...p}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
  </Icon>
);
