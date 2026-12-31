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
  url: string;
  youtubeId?: string;
  whyItMatters: string;
  gigaopsAngle: string;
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
 * Curated external signals linking directly to original publishers and public talks.
 * Every URL here was verified HTTP 200. Do not republish full third-party articles.
 * Run `npm run radar:fetch` to pull candidate draft items into `src/data/radar-drafts.json`
 * for human review before promoting entries into this list.
 */
export const RADAR_ITEMS: RadarItem[] = [
  {
    id: "wef-industrial-ops-2026",
    sector: "Manufacturing",
    formatLabel: "Report",
    formatGroup: "read",
    source: "World Economic Forum",
    title: "Intelligent Industrial Operations Outlook 2026",
    url: "https://www.weforum.org/publications/intelligent-industrial-operations-outlook-2026/",
    whyItMatters:
      "Asset-heavy manufacturers are shifting from isolated plant pilots toward connected maintenance, planning, quality, and frontline human-machine workflows.",
    gigaopsAngle:
      "GigaOps unifies maintenance orders, spares ATP, workforce qualifications, and ERP sync on one configurable plant record.",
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
    url: "https://news.mit.edu/2026/mit-designed-educational-factory-embraces-modern-manufacturing-0708",
    whyItMatters:
      "Modern factory reliability relies on pairing hands-on floor execution with clean sensor data, structured work cells, and trained operators.",
    gigaopsAngle:
      "Frontline Mobile guides technicians step-by-step through inspection rounds, QR parts issues, and dual close-out sign-off.",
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
    url: "https://www.youtube.com/watch?v=p_70O0TdJLM",
    youtubeId: "p_70O0TdJLM",
    whyItMatters:
      "Supply disruptions compound when demand signals, production capacity, and spare inventories sit in disconnected trackers with slow manual triage.",
    gigaopsAngle:
      "Giga AI grounds operator queries strictly in approved SOPs and live stock data while keeping human approval on every record commit.",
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
    url: "https://extranet.who.int/prequal/immunization-devices/e006-temperature-monitoring-devices",
    whyItMatters:
      "Vaccine and biologic storage demands calibrated continuous monitoring and fast excursion alerting before irreversible potency loss occurs.",
    gigaopsAngle:
      "MaaS pairs read-only remote cold-room telemetry with store-and-forward edge buffering and automatic deviation tickets.",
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
    url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/part-11-electronic-records-electronic-signatures-scope-and-application",
    whyItMatters:
      "Regulated life sciences teams need attributable electronic records, timestamped audit trails, and verified sign-offs across calibration and QA release.",
    gigaopsAngle:
      "GigaOps captures dual e-signatures, calibration records, and SPEED synthesis safety dossiers in one traceable audit trail.",
    relatedHref: "/industries/life-sciences-clinical",
    relatedLabel: "SPEED & Pharma",
    curatedDate: "2026-12",
  },
  {
    id: "fda-fsma-traceability",
    sector: "Pharma & Food",
    formatLabel: "Regulation",
    formatGroup: "standard",
    source: "U.S. FDA",
    title: "FSMA Final Rule on Additional Traceability Records for Certain Foods",
    url: "https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods",
    whyItMatters:
      "Food processors and cold-chain distributors face tighter lot-level tracking from receiving and cold storage through shipping and recalls.",
    gigaopsAngle:
      "Barcode lot custody, QA quarantine holds, and cold-chain excursion alerts keep food stock traceable across depots.",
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
    url: "https://www.energy.gov/gmi/grid-modernization-initiative",
    whyItMatters:
      "Distributed energy assets and aging substations depend on interoperable sensing, situational awareness, and safe switching workflows.",
    gigaopsAngle:
      "MaaS monitors distributed substations read-only while GigaOps gates crew dispatch behind LOTO permits and high-voltage credentials.",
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
    url: "https://www.itu.int/initiatives/green-digital-action/",
    whyItMatters:
      "Telecom operators face rising energy OPEX and uptime targets across distributed towers, battery banks, solar hybrids, and backup generators.",
    gigaopsAngle:
      "Adjacent fit: MaaS separates backhaul drops from true DG/battery faults and routes offline field crews to verified tower tickets.",
    relatedHref: "/products#maas",
    relatedLabel: "MaaS Telemetry",
    curatedDate: "2026-12",
  },
  {
    id: "nasa-egs",
    sector: "Aerospace",
    formatLabel: "Program",
    formatGroup: "standard",
    source: "NASA",
    title: "Exploration Ground Systems",
    url: "https://www.nasa.gov/exploration-ground-systems/",
    whyItMatters:
      "Launch complexes rely on multi-user ground infrastructure where facility readiness, strict permits, and asset configuration control are mission-critical.",
    gigaopsAngle:
      "Ground-ops lens (not flight software): GigaOps fits ground support maintenance, calibration tracking, spares control, and dual handback.",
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
    url: "https://www.esa.int/Science_Exploration/Space_Science/Building_and_testing_spacecraft",
    whyItMatters:
      "Cleanroom integration, vibration rigs, and thermal-vacuum test cells demand calibrated instruments and zero-gap verification logs.",
    gigaopsAngle:
      "Ground-ops lens: calibration schedules, cleanroom rounds, barcode component custody, and supervisor release signatures on one record.",
    relatedHref: "/services/cyber-assurance-governance",
    relatedLabel: "Governance & Assurance",
    curatedDate: "2026-12",
  },
  {
    id: "fao-e-agriculture",
    sector: "Agriculture",
    formatLabel: "Portal",
    formatGroup: "read",
    source: "Food and Agriculture Organization (FAO)",
    title: "Digital Agriculture & e-Agriculture Knowledge Hub",
    url: "https://www.fao.org/e-agriculture/",
    whyItMatters:
      "Remote farms need practical telemetry for water pumps and storage plus resilient tools that survive patchy rural connectivity.",
    gigaopsAngle:
      "GigaOps pairs rural offline crew rounds and geofenced attendance with remote irrigation pump and cold-silo MaaS monitoring.",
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
    url: "https://www.pwc.com/m1/en/publications/digital-stadiums.html",
    whyItMatters:
      "Live venues swing rapidly from empty to tens of thousands of attendees, stressing HVAC, backup power, lighting, and contractor rosters.",
    gigaopsAngle:
      "Venue-ops lens (not sports media): preventive pre-event checklists, facility fault monitoring, contractor gate safety, and shift coordination.",
    relatedHref: "/products#gigaops",
    relatedLabel: "GigaOps Platform",
    curatedDate: "2026-12",
  },
];
