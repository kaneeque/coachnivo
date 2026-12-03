

export type SportIconType =
  | "football"
  | "netball"
  | "swimming"
  | "basketball"
  | "tennis"
  | "cricket"
  | "rugby";

export interface Coach {
  slug: string;
  category: string;
  id: number;
  name: string;
  sport: string;
  sportIcon: SportIconType;
  rating: string;
  reviews: number;
  fee: number;
  location: string;
  image: string;
  native?: boolean;
  frame?: { size: number; x: number; y: number };
}

export interface CoachCategory {
  id: string;
  title: string;
  featured: boolean;
  coaches: Coach[];
}

const baseCoach = { rating: "4.9", reviews: 132, fee: 70 } as const;

type RawCoach = Omit<Coach, "slug" | "category" | "location">;

const rawCategories: { id: string; title: string; featured: boolean; coaches: RawCoach[] }[] = [
  {
    id: "tennis",
    featured: true,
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
        image: "/images/coaches/tennis-coach-2.png",
        frame: { size: 400, x: 40, y: 0 },
      },
      {
        ...baseCoach,
        id: 3,
        name: "Martin Vaccaro",
        sport: "Football",
        sportIcon: "football",
        image: "/images/coaches/tennis-coach-3.png",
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
    featured: true,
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
    featured: true,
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

const locations = [
  "Chatswood, Sydney",
  "Bondi, Sydney",
  "Parramatta, Sydney",
  "Manly, Sydney",
  "Newtown, Sydney",
  "Surry Hills, Sydney",
  "Melbourne CBD, Melbourne",
  "Brisbane City, Brisbane",
];

const sampleCoaches = [
  { name: "Liam Hartley", rating: "4.8", reviews: 96, fee: 65 },
  { name: "Sophie Marchetti", rating: "5.0", reviews: 148, fee: 80 },
  { name: "Daniel Okafor", rating: "4.7", reviews: 74, fee: 60 },
  { name: "Chloe Reyes", rating: "4.9", reviews: 121, fee: 75 },
  { name: "Noah Whitfield", rating: "4.6", reviews: 58, fee: 55 },
  { name: "Grace Tanaka", rating: "4.9", reviews: 133, fee: 85 },
];

const featuredPhotos = rawCategories.flatMap((category) =>
  category.coaches.map(({ image, native, frame }) => ({ image, native, frame })),
);

for (const category of rawCategories) {
  const sources = category.coaches.slice(0, sampleCoaches.length);

  sampleCoaches.slice(0, 4).forEach((sample, index) => {
    const source = sources[index % sources.length];

    category.coaches.push({
      ...sample,
      id: 0,
      sport: source.sport,
      sportIcon: source.sportIcon,
      image: source.image,
      native: source.native,
      frame: source.frame,
    });
  });
}

const otherSports: { id: string; title: string; icon: SportIconType }[] = [
  { id: "football", title: "Football", icon: "football" },
  { id: "swimming", title: "Swimming", icon: "swimming" },
  { id: "netball", title: "Netball", icon: "netball" },
  { id: "cricket", title: "Cricket", icon: "cricket" },
  { id: "rugby", title: "Rugby League", icon: "rugby" },
];

otherSports.forEach((sport, sportIndex) => {
  rawCategories.push({
    id: sport.id,
    title: sport.title,
    featured: false,
    coaches: sampleCoaches.map((sample, index) => ({
      ...sample,
      id: 0,
      sport: sport.title,
      sportIcon: sport.icon,
      ...featuredPhotos[(sportIndex * 2 + index * 3) % featuredPhotos.length],
    })),
  });
});

let nextCoachId = 1;
let locationCursor = 0;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const categories: CoachCategory[] = rawCategories.map((category) => ({
  ...category,
  coaches: category.coaches.map((coach) => {
    const id = coach.id || 100 + nextCoachId++;

    return {
      ...coach,
      id,
      category: category.id,
      slug: `${category.id}-${slugify(coach.name)}`,
      location: locations[locationCursor++ % locations.length],
    };
  }),
}));

export const allCoaches: Coach[] = categories.flatMap((category) => category.coaches);

export function getCoachBySlug(slug: string): Coach | undefined {
  return allCoaches.find((coach) => coach.slug === slug);
}

export function getCategory(id: string): CoachCategory | undefined {
  return categories.find((category) => category.id === id);
}
