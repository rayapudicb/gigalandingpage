export interface JobOpening {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
}

export const CAREER_AREAS = [
  {
    name: "Platform Engineering",
    detail: "Build scalable, auditable enterprise systems covering maintenance, inventory, workforce, and financial integrity.",
  },
  {
    name: "MaaS & Edge Telemetry",
    detail: "Engineer high-reliability sensor ingestion, fault correlation, and remote operations command workflows.",
  },
  {
    name: "Quality Engineering",
    detail: "Validate mission-critical business invariants spanning stock accuracy, safety sign-offs, and compliance workflows.",
  },
  {
    name: "Product & Analysis",
    detail: "Translate real plant, depot, and laboratory bottlenecks into straightforward, high-adoption operational workflows.",
  },
  {
    name: "Enterprise Solutions",
    detail: "Partner directly with industrial operations leaders to modernize equipment reliability and site execution.",
  },
  {
    name: "Applied AI",
    detail: "Deliver grounded voice agents, procedure retrieval, and bounded automation layered directly onto trusted records.",
  },
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "mern",
    title: "MERN Stack Engineer",
    team: "Engineering",
    location: "Hyderabad · Hybrid",
    type: "Full-time",
    summary:
      "Architect core operational modules spanning maintenance execution, scheduling, stock control, and verifiable audit trails.",
  },
  {
    id: "qa",
    title: "QA Engineer",
    team: "Quality",
    location: "Hyderabad · Hybrid",
    type: "Full-time",
    summary:
      "Automate end-to-end validation for inventory integrity, safety checklists, SLA workflows, and enterprise mobile reliability.",
  },
  {
    id: "ba",
    title: "Business Analyst",
    team: "Product",
    location: "Hyderabad · Hybrid",
    type: "Full-time",
    summary:
      "Partner with operations leaders across manufacturing, utilities, and life sciences to structure clear digital workflows.",
  },
  {
    id: "hr",
    title: "HR Generalist",
    team: "People Operations",
    location: "Hyderabad",
    type: "Full-time",
    summary:
      "Lead technical talent acquisition, onboarding, and organizational operations across our growing engineering hubs.",
  },
  {
    id: "sales",
    title: "Enterprise Account Executive",
    team: "Go-to-Market",
    location: "Hyderabad · Regional Travel",
    type: "Full-time",
    summary:
      "Drive enterprise adoption across manufacturing, energy, and multi-site asset operations centered on measurable uptime outcomes.",
  },
  {
    id: "aiml",
    title: "AI / ML Engineer",
    team: "Applied AI",
    location: "Hyderabad · Hybrid",
    type: "Full-time",
    summary:
      "Build grounded enterprise retrieval, conversational voice triage, and fault-classification capabilities anchored in approved SOPs.",
  },
];
