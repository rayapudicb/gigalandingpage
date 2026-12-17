import { ServicesClient } from "@/components/pages/ServicesClient";

export const metadata = {
  title: "Enterprise Services & Consulting",
  description:
    "Platform implementation, Monitoring-as-a-Service (MaaS), offline Frontline mobile activation, ERP integration, SPEED safety, and Giga AI.",
};

export default function ServicesPage() {
  return (
    <ServicesClient
      heroVideoSrc="/media/videos/services-hero.mp4"
      showcaseVideoSrc="/media/videos/services-showcase.mp4"
    />
  );
}
