import { notFound } from "next/navigation";
import { ServiceDetailClient } from "@/components/pages/ServiceDetailClient";
import { SERVICE_PRACTICES } from "@/data/servicesData";

export function generateStaticParams() {
  return SERVICE_PRACTICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_PRACTICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.heroSubtitle,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_PRACTICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return <ServiceDetailClient slug={slug} />;
}
