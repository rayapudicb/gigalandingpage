import { notFound } from "next/navigation";
import { IndustryDetailClient } from "@/components/pages/IndustryDetailClient";
import { INDUSTRY_SECTORS } from "@/data/industriesData";

export function generateStaticParams() {
  return INDUSTRY_SECTORS.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = INDUSTRY_SECTORS.find((i) => i.slug === slug);
  if (!industry) return {};
  return {
    title: industry.title,
    description: industry.heroSubtitle,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = INDUSTRY_SECTORS.find((i) => i.slug === slug);
  if (!industry) notFound();

  return <IndustryDetailClient slug={slug} />;
}
