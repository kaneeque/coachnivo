import { categories, type CoachCategory } from "@/lib/coaches";

export function findCategories(sportId: string, location: string): CoachCategory[] {
  const place = location.trim().toLowerCase();

  if (!sportId && !place) return categories.filter((category) => category.featured);

  return categories
    .filter((category) => !sportId || category.id === sportId)
    .map((category) => ({
      ...category,
      coaches: category.coaches.filter(
        (coach) => !place || coach.location.toLowerCase().includes(place),
      ),
    }))
    .filter((category) => category.coaches.length > 0);
}
