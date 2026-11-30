/**
 * Coach data shared by the listing carousels and the coach profile pages.
 * Mirrors the Figma "Coach page-desktop" frame. Images live in public/images/coaches/.
 */

export type SportIconType = "football" | "netball";

export interface Coach {
  /** URL slug, e.g. "tennis-isla-ferguson" */
  slug: string;
  /** category id the coach is listed under */
  category: string;
  id: number;
  name: string;
  sport: string;
  sportIcon: SportIconType;
  rating: string;
  reviews: number;
  fee: number;
  image: string;
  /** true when the file is already cropped to the 322×400 card (no extra framing) */
  native?: boolean;
  /** optional tighter framing: rendered square size and top-left offset in card pixels (322×400) */
  frame?: { size: number; x: number; y: number };
}

export interface CoachCategory {
  id: string;
  title: string;
  coaches: Coach[];
}

/* =========================================
   COACH DATA
   Mirrors the Figma "Coach page-desktop" frame.
   Images: public/images/coaches/
========================================= */

const baseCoach = { rating: "4.9", reviews: 132, fee: 70 } as const;

type RawCoach = Omit<Coach, "slug" | "category">;

const rawCategories: { id: string; title: string; coaches: RawCoach[] }[] = [
  {
    id: "tennis",
    title: "Tennis",
    coaches: [
      {
        ...baseCoach,
        id: 1,
        name: "Isla Ferguson",
        sport: "Football",
        sportIcon: "football",
        image: "/images/coaches/tennis-coach-1.png",
        native: true,
      },
      {
        ...baseCoach,
        id: 2,
        name: "Alfonso Stanton",
        sport: "Football",
        sportIcon: "football",
        // TODO: Figma shows a woman in a teal jacket here — asset not in repo yet.
        image: "/images/coaches/tennis-coach-3.png",
      },
      {
        ...baseCoach,
        id: 3,
        name: "Martin Vaccaro",
        sport: "Football",
        sportIcon: "football",
        image: "/images/coaches/tennis-coach-2.png",
      },
      {
        ...baseCoach,
        id: 4,
        name: "Kierra Baptista",
        sport: "Football",
        sportIcon: "football",
        image: "/images/coaches/tennis-coach-4.png",
      },
    ],
  },
  {
    id: "basketball",
    title: "Basketball",
    coaches: [
      {
        ...baseCoach,
        id: 5,
        name: "Isla Ferguson",
        sport: "Netball",
        sportIcon: "netball",
        image: "/images/coaches/basketball-coach-4.png",
        frame: { size: 480, x: 80, y: 56 },
      },
      {
        ...baseCoach,
        id: 6,
        name: "Alfonso Stanton",
        sport: "Netball",
        sportIcon: "netball",
        image: "/images/coaches/basketball-coach-3.png",
      },
      {
        ...baseCoach,
        id: 7,
        name: "Martin Vaccaro",
        sport: "Netball",
        sportIcon: "netball",
        image: "/images/coaches/basketball-coach-2.png",
        frame: { size: 470, x: 84, y: 48 },
      },
      {
        ...baseCoach,
        id: 8,
        name: "Kierra Baptista",
        sport: "Netball",
        sportIcon: "netball",
        image: "/images/coaches/basketball-coach-1.png",
      },
    ],
  },
  {
    id: "afl",
    title: "AFL - Australian Football",
    coaches: [
      {
        ...baseCoach,
        id: 9,
        name: "Isla Ferguson",
        sport: "Netball",
        sportIcon: "netball",
        image: "/images/coaches/afl-coach-4.png",
      },
      {
        ...baseCoach,
        id: 10,
        name: "Alfonso Stanton",
        sport: "Netball",
        sportIcon: "netball",
        image: "/images/coaches/afl-coach-2.png",
      },
      {
        ...baseCoach,
        id: 11,
        name: "Martin Vaccaro",
        sport: "Netball",
        sportIcon: "netball",
        image: "/images/coaches/afl-coach-1.png",
        frame: { size: 550, x: 116, y: 24 },
      },
      {
        ...baseCoach,
        id: 12,
        name: "Kierra Baptista",
        sport: "Netball",
        sportIcon: "netball",
        image: "/images/coaches/afl-coach-3.png",
      },
    ],
  },
];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Categories with every coach given a slug and its category id. */
export const categories: CoachCategory[] = rawCategories.map((category) => ({
  ...category,
  coaches: category.coaches.map((coach) => ({
    ...coach,
    category: category.id,
    slug: `${category.id}-${slugify(coach.name)}`,
  })),
}));

export const allCoaches: Coach[] = categories.flatMap((category) => category.coaches);

export function getCoachBySlug(slug: string): Coach | undefined {
  return allCoaches.find((coach) => coach.slug === slug);
}

export function getCategory(id: string): CoachCategory | undefined {
  return categories.find((category) => category.id === id);
}
