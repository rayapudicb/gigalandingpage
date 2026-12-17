import { IndustriesClient } from "@/components/pages/IndustriesClient";

export const metadata = {
  title: "Industries",
  description:
    "Configured solutions across manufacturing, pharmaceuticals, agriculture, utilities, logistics, retail commerce, healthcare, and venues.",
};

export default function IndustriesPage() {
  return (
    <IndustriesClient
      heroVideoSrc="/media/videos/industries-hero.mp4"
      showcaseVideoSrc="/media/videos/industries-showcase.mp4"
    />
  );
}
