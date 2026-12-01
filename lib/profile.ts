import { getCategory, type Coach } from "@/lib/coaches";

export interface CoachPackage {
  id: string;
  title: string;
  sport: string;
  format: string;
  price: number;
  duration: string;
  group: string;
  mode: string;
  next: string;
}

export interface CoachProfileData {
  coach: Coach;
  firstName: string;
  handle: string;
  location: string;
  tags: { label: string; icon: "activity" | "medal" }[];
  rating: string;
  reviewCount: number;
  responseTime: string;
  acceptance: string;
  repeatClients: string;
  verifiedChecks: number;
  sidebarRating: string;
  sidebarReviews: number;
  startingFrom: number;
  /** avatar image, same photo as the coach card */
  avatar: { src: string };
  packages: CoachPackage[];
}

const sportTags: Record<string, string[]> = {
  tennis: ["Tennis", "Badminton"],
  basketball: ["Basketball", "Netball"],
  afl: ["AFL", "Football"],
};

const categoryTitle = (id: string) => getCategory(id)?.title ?? id;

/**
 * Builds the profile view-model. Values for Isla Ferguson (tennis) are the ones shown in
 * the Figma "Coach Profile-desktop" frame; every other coach reuses the same layout.
 */
export function buildProfile(coach: Coach): CoachProfileData {
  const isFigmaCoach = coach.slug === "tennis-isla-ferguson";
  const firstName = isFigmaCoach ? "Leo" : coach.name.split(" ")[0];
  const handleBase = isFigmaCoach
    ? "leo.tabletennis"
    : `${coach.name.split(" ")[0].toLowerCase()}.${coach.category}`;
  const tags = isFigmaCoach
    ? ["Table Tennis", "Badminton"]
    : (sportTags[coach.category] ?? [categoryTitle(coach.category)]);

  const pkg = (id: string): CoachPackage => ({
    id,
    title: "1:1 Court Session Basic Ball Control",
    sport: isFigmaCoach ? "Basketball" : categoryTitle(coach.category),
    format: "1:1 Coaching",
    price: 72,
    duration: "60 min",
    group: "Private session",
    mode: "In-person",
    next: "Tomorrow",
  });

  return {
    coach,
    firstName,
    handle: `@${handleBase}`,
    location: coach.location,
    tags: tags.map((label, index) => ({
      label,
      icon: index === 0 ? "activity" : "medal",
    })),
    rating: "5.0",
    reviewCount: 138,
    responseTime: "1 hour",
    acceptance: "95%",
    repeatClients: "72%",
    verifiedChecks: 3,
    sidebarRating: "4.9",
    sidebarReviews: 62,
    startingFrom: 62,
    avatar: { src: coach.image },
    packages: [pkg("pkg-1"), pkg("pkg-2")],
  };
}
