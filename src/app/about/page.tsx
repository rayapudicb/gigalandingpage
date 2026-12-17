import { AboutClient } from "@/components/pages/AboutClient";

export const metadata = {
  title: "Who We Are",
  description:
    "Gigasys Technologies Inc (USA) and Gigasys Technologies Pvt Ltd (India): Monitoring-as-a-Service (MaaS), GigaOps, offline mobile, and SPEED safety.",
};

export default function AboutPage() {
  return (
    <AboutClient
      heroVideoSrc="/media/videos/about-hero.mp4"
      charterVideoSrc="/media/videos/about-footprint.mp4"
    />
  );
}
