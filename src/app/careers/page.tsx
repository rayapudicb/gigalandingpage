import { CareersClient } from "@/components/pages/CareersClient";

export const metadata = {
  title: "Careers",
  description:
    "Build reliable enterprise software, MaaS telemetry systems, frontline mobile workflows, and applied AI at Gigasys Technologies.",
};

export default function CareersPage() {
  return (
    <CareersClient
      heroVideoSrc="/media/videos/careers-hero.mp4"
      cultureImageSrc="/media/images/careers-life.jpg"
    />
  );
}
