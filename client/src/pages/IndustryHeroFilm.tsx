import { useEffect, useRef, useState } from "react";
import agricultureField from "@/assets/industry/agriculture-field.jpg";
import energyNetwork from "@/assets/industry/energy-network.jpg";
import factoryLine from "@/assets/industry/factory-line.jpg";
import fieldCrew from "@/assets/industry/field-crew.jpg";
import retailCommerce from "@/assets/industry/retail-commerce.jpg";
import transportDepot from "@/assets/industry/transport-depot.jpg";
import venueEvent from "@/assets/industry/venue-event.jpg";

export type IndustryHeroScene = {
  industry: string;
  headline: string;
  solves: string;
  href: string;
  video: string;
  poster: string;
};

export const industryHeroScenes: IndustryHeroScene[] = [
  {
    industry: "Retail & warehousing",
    headline: "Promise what your operation can fulfil.",
    solves: "Bring available stock, reservations and the teams handling each order into view.",
    href: "/industries/retail",
    video: "/industry-videos/warehouse-tablet.mp4",
    poster: retailCommerce,
  },
  {
    industry: "Field services",
    headline: "Send the right person with the right job.",
    solves: "Connect assignments, qualifications and close-out evidence for teams working away from a desk.",
    href: "/industries/construction",
    video: "/industry-videos/workforce-tablet.mp4",
    poster: fieldCrew,
  },
  {
    industry: "Energy & utilities",
    headline: "Get the right crew to the right asset.",
    solves: "Link faults, places, qualifications and restoration evidence across the network.",
    href: "/industries/energy",
    video: "/industry-videos/energy-utilities-wind.webm",
    poster: energyNetwork,
  },
  {
    industry: "Agriculture",
    headline: "Make the most of a short field window.",
    solves: "Coordinate equipment, crews and supplies across the locations that need them.",
    href: "/industries/agriculture",
    video: "/industry-videos/agri-farm.mp4",
    poster: agricultureField,
  },
  {
    industry: "Transport & logistics",
    headline: "Keep the next run ready.",
    solves: "Bring depot work, vehicle faults, parts and evidence together for the next dispatch.",
    href: "/industries/transport",
    video: "/industry-videos/metro.mp4",
    poster: transportDepot,
  },
  {
    industry: "Venues & events",
    headline: "Be ready before doors open.",
    solves: "Track readiness, staffing, defects and approvals in one operating workflow.",
    href: "/industries/sports",
    video: "/industry-videos/stadium.mp4",
    poster: venueEvent,
  },
  {
    industry: "Manufacturing",
    headline: "Keep production moving when an asset stops.",
    solves: "Bring the job, qualified person, reserved part and sign-off together.",
    href: "/industries/manufacturing",
    video: "/industry-videos/plant-aerial.mp4",
    poster: factoryLine,
  },
];

export function IndustryHeroFilm({ scene, reducedMotion }: { scene: IndustryHeroScene; reducedMotion: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [readySrc, setReadySrc] = useState<string | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const updatePlayback = () => {
      if (document.hidden) video.pause();
      else video.play().catch(() => undefined);
    };
    document.addEventListener("visibilitychange", updatePlayback);
    updatePlayback();
    return () => {
      document.removeEventListener("visibilitychange", updatePlayback);
      video.pause();
    };
  }, [scene.video, reducedMotion]);

  return <div className="es-hero-film" aria-hidden="true">
    <img src={scene.poster} alt="" />
    {!reducedMotion && <video
      key={scene.video}
      ref={videoRef}
      className={readySrc === scene.video ? "is-on" : undefined}
      muted
      playsInline
      loop
      preload="auto"
      onCanPlay={() => setReadySrc(scene.video)}
      onError={() => setReadySrc(null)}
    >
      <source src={scene.video} type={scene.video.endsWith(".webm") ? "video/webm" : "video/mp4"} />
    </video>}
  </div>;
}
