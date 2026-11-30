import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CoachProfile from "@/components/profile/CoachProfile";
import { allCoaches, getCoachBySlug } from "@/lib/coaches";
import { buildProfile } from "@/lib/profile";

type PageProps = { params: Promise<{ slug: string }> };

/**
 * Every coach is prerendered through generateStaticParams. A blocking route (instead of a
 * Suspense shell) lets an unknown slug return a real 404 status.
 */
export const instant = false;

export function generateStaticParams() {
  return allCoaches.map((coach) => ({ slug: coach.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const coach = getCoachBySlug(slug);

  if (!coach) return { title: "Coach not found | CoachNivo" };

  const sport = coach.category === "afl" ? "AFL" : coach.category;

  return {
    title: `${coach.name} | CoachNivo`,
    description: `Book ${coach.name}, a verified ${sport} coach on CoachNivo.`,
  };
}

export default async function CoachProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const coach = getCoachBySlug(slug);

  if (!coach) notFound();

  return <CoachProfile profile={buildProfile(coach)} />;
}
