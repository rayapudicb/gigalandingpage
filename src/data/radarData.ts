export type RadarSector =
  | "Manufacturing"
  | "Applied AI"
  | "Pharma & Food"
  | "Infra & Energy"
  | "Telecom"
  | "Aerospace"
  | "Agriculture"
  | "Venues & Events";

export type RadarFormatGroup = "read" | "video" | "standard";

export interface RadarItem {
  id: string;
  sector: RadarSector;
  formatLabel: string;
  formatGroup: RadarFormatGroup;
  source: string;
  title: string;
  summary: string;
  url: string;
  image: string;
  youtubeId?: string;
  relatedHref: string;
  relatedLabel: string;
  curatedDate: string;
}

export const RADAR_SECTORS: RadarSector[] = [
  "Manufacturing",
  "Applied AI",
  "Pharma & Food",
  "Infra & Energy",
  "Telecom",
  "Aerospace",
  "Agriculture",
  "Venues & Events",
];

/**
 * Curated external articles, standards, and public talks linking directly to
 * original publishers. Run `npm run radar:fetch` to pull candidate drafts into
 * `src/data/radar-drafts.json` for review before adding entries here.
 */
export const RADAR_ITEMS: RadarItem[] = [
  {
    id: "wef-industrial-ops-2026",
    sector: "Manufacturing",
    formatLabel: "Report",
    formatGroup: "read",
    source: "World Economic Forum",
    title: "Intelligent Industrial Operations Outlook 2026",
    summary:
      "Asset-heavy manufacturers are shifting from isolated plant pilots toward connected maintenance, planning, quality, and frontline human-machine workflows.",
    url: "https://www.weforum.org/publications/intelligent-industrial-operations-outlook-2026/",
    image: "/media/images/radar-wef-ops.jpg",
    relatedHref: "/industries/smart-manufacturing",
    relatedLabel: "Smart Manufacturing",
    curatedDate: "2026-12",
  },
  {
    id: "mit-educational-factory",
    sector: "Manufacturing",
    formatLabel: "Article",
    formatGroup: "read",
    source: "MIT News",
    title: "MIT-Designed Educational Factory Embraces Modern Manufacturing",
    summary:
      "Modern factory reliability relies on pairing hands-on floor execution with clean sensor data, structured work cells, and trained operators.",
    url: "https://news.mit.edu/2026/mit-designed-educational-factory-embraces-modern-manufacturing-0708",
    image: "/media/images/radar-mit-factory.jpg",
    relatedHref: "/services/digital-core-modernization",
    relatedLabel: "Operations Core",
    curatedDate: "2026-12",
  },
  {
    id: "tedx-ai-supply-chains",
    sector: "Applied AI",
    formatLabel: "Talk / Video",
    formatGroup: "video",
    source: "TEDx Talks · École Polytechnique",
    title: "How AI Could Reshape Global Supply Chains — Thomas Larrieu",
    summary:
      "Supply disruptions compound when demand signals, production capacity, and spare inventories sit in disconnected trackers with slow manual triage.",
    url: "https://www.youtube.com/watch?v=p_70O0TdJLM",
    image: "/media/images/radar-tedx-supply.jpg",
    youtubeId: "p_70O0TdJLM",
    relatedHref: "/services/ai-cognitive-engineering",
    relatedLabel: "Applied AI",
    curatedDate: "2026-12",
  },
  {
    id: "who-e006-cold-chain",
    sector: "Pharma & Food",
    formatLabel: "Standard",
    formatGroup: "standard",
    source: "World Health Organization",
    title: "E006: Temperature Monitoring Devices (Cold Chain PQS)",
    summary:
      "Vaccine and biologic storage demands calibrated continuous monitoring and fast excursion alerting before irreversible potency loss occurs.",
    url: "https://extranet.who.int/prequal/immunization-devices/e006-temperature-monitoring-devices",
    image: "/media/images/radar-who-coldchain.jpg",
    relatedHref: "/industries/life-sciences-clinical",
    relatedLabel: "Life Sciences",
    curatedDate: "2026-12",
  },
  {
    id: "fda-part-11",
    sector: "Pharma & Food",
    formatLabel: "Guidance",
    formatGroup: "standard",
    source: "U.S. FDA",
    title: "Part 11, Electronic Records; Electronic Signatures — Scope and Application",
    summary:
      "Regulated life sciences teams need attributable electronic records, timestamped audit trails, and verified sign-offs across calibration and QA release.",
    url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/part-11-electronic-records-electronic-signatures-scope-and-application",
    image: "/media/images/radar-fda-part11.jpg",
    relatedHref: "/industries/life-sciences-clinical",
    relatedLabel: "Life Sciences",
    curatedDate: "2026-12",
  },
  {
    id: "fda-fsma-traceability",
    sector: "Pharma & Food",
    formatLabel: "Regulation",
    formatGroup: "standard",
    source: "U.S. FDA",
    title: "FSMA Final Rule on Additional Traceability Records for Certain Foods",
    summary:
      "Food processors and cold-chain distributors face tighter lot-level tracking from receiving and cold storage through shipping and recalls.",
    url: "https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods",
    image: "/media/images/radar-fda-fsma.jpg",
    relatedHref: "/industries/autonomous-logistics",
    relatedLabel: "Cold-Chain & Logistics",
    curatedDate: "2026-12",
  },
  {
    id: "doe-grid-modernization",
    sector: "Infra & Energy",
    formatLabel: "Initiative",
    formatGroup: "standard",
    source: "U.S. Department of Energy",
    title: "Grid Modernization Initiative",
    summary:
      "Distributed energy assets and aging substations depend on interoperable sensing, situational awareness, and safe switching workflows.",
    url: "https://www.energy.gov/gmi/grid-modernization-initiative",
    image: "/media/images/radar-doe-grid.jpg",
    relatedHref: "/industries/clean-energy-utilities",
    relatedLabel: "Energy & Utilities",
    curatedDate: "2026-12",
  },
  {
    id: "itu-green-digital-action",
    sector: "Telecom",
    formatLabel: "Initiative",
    formatGroup: "standard",
    source: "ITU (United Nations)",
    title: "Green Digital Action",
    summary:
      "Telecom operators face rising energy OPEX and uptime targets across distributed towers, battery banks, solar hybrids, and backup generators.",
    url: "https://www.itu.int/initiatives/green-digital-action/",
    image: "/media/images/radar-itu-telecom.jpg",
    relatedHref: "/products#maas",
    relatedLabel: "Telemetry",
    curatedDate: "2026-12",
  },
  {
    id: "nasa-egs",
    sector: "Aerospace",
    formatLabel: "Program",
    formatGroup: "standard",
    source: "NASA",
    title: "Exploration Ground Systems",
    summary:
      "Launch complexes rely on multi-user ground infrastructure where facility readiness, strict permits, and asset configuration control are mission-critical.",
    url: "https://www.nasa.gov/exploration-ground-systems/",
    image: "/media/images/radar-nasa-egs.jpg",
    relatedHref: "/services/industrial-robotics-automation",
    relatedLabel: "Asset Maintenance",
    curatedDate: "2026-12",
  },
  {
    id: "esa-building-testing-spacecraft",
    sector: "Aerospace",
    formatLabel: "Guide",
    formatGroup: "read",
    source: "European Space Agency (ESA)",
    title: "Building and Testing Spacecraft",
    summary:
      "Cleanroom integration, vibration rigs, and thermal-vacuum test cells demand calibrated instruments and zero-gap verification logs.",
    url: "https://www.esa.int/Science_Exploration/Space_Science/Building_and_testing_spacecraft",
    image: "/media/images/radar-esa-spacecraft.jpg",
    relatedHref: "/services/cyber-assurance-governance",
    relatedLabel: "Governance",
    curatedDate: "2026-12",
  },
  {
    id: "fao-e-agriculture",
    sector: "Agriculture",
    formatLabel: "Portal",
    formatGroup: "read",
    source: "Food and Agriculture Organization (FAO)",
    title: "Digital Agriculture & e-Agriculture Knowledge Hub",
    summary:
      "Remote farms need practical telemetry for water pumps and storage plus resilient tools that survive patchy rural connectivity.",
    url: "https://www.fao.org/e-agriculture/",
    image: "/media/images/radar-fao-agri.jpg",
    relatedHref: "/industries/precision-agriculture",
    relatedLabel: "Precision Agriculture",
    curatedDate: "2026-12",
  },
  {
    id: "pwc-digital-stadiums",
    sector: "Venues & Events",
    formatLabel: "Report",
    formatGroup: "read",
    source: "PwC Middle East",
    title: "Digital Stadiums — Operating Modern Mega-Venues",
    summary:
      "Live venues swing rapidly from empty to tens of thousands of attendees, stressing HVAC, backup power, lighting, and contractor rosters.",
    url: "https://www.pwc.com/m1/en/publications/digital-stadiums.html",
    image: "/media/images/radar-pwc-stadium.jpg",
    relatedHref: "/industries",
    relatedLabel: "Industries",
    curatedDate: "2026-12",
  },
];
