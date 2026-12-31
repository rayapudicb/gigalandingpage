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
    detail: "Build auditable software covering maintenance, stock control, workforce, and financial integrity.",
  },
  {
    name: "MaaS Telemetry",
    detail: "Engineer resilient edge ingestion, condition rule evaluation, and remote operations workflows.",
  },
  {
    name: "Quality Engineering",
    detail: "Automate verification of stock integrity, permit gates, offline queues, and mobile execution.",
  },
  {
    name: "Product & Analysis",
    detail: "Turn real plant, utility, and lab bottlenecks into clear operational workflows.",
  },
  {
    name: "Customer Implementation",
    detail: "Partner with site teams to configure GigaOps templates and connect corporate ledgers.",
  },
  {
    name: "Applied AI",
    detail: "Build grounded SOP retrieval and triage assistants layered cleanly over core records.",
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
      "Build core operations modules spanning maintenance execution, scheduling, stock control, and audit logs.",
  },
  {
    id: "qa",
    title: "QA Engineer",
    team: "Quality",
    location: "Hyderabad · Hybrid",
    type: "Full-time",
    summary:
      "Validate inventory integrity, safety checklists, permission gates, and offline mobile synchronization.",
  },
  {
    id: "ba",
    title: "Business Analyst",
    team: "Product",
    location: "Hyderabad · Hybrid",
    type: "Full-time",
    summary:
      "Work with operations teams across manufacturing, utilities, and pharma to configure site workflows.",
  },
  {
    id: "hr",
    title: "HR Generalist",
    team: "People Operations",
    location: "Hyderabad",
    type: "Full-time",
    summary:
      "Coordinate recruiting, onboarding, and engineering hub operations in Hyderabad.",
  },
  {
    id: "sales",
    title: "Enterprise Account Executive",
    team: "Go-to-Market",
    location: "Hyderabad · Regional Travel",
    type: "Full-time",
    summary:
      "Lead technical evaluations with plant and operations teams exploring GigaOps and MaaS.",
  },
  {
    id: "aiml",
    title: "AI / ML Engineer",
    team: "Applied AI",
    location: "Hyderabad · Hybrid",
    type: "Full-time",
    summary:
      "Build grounded procedure retrieval and intake classification grounded in approved documentation.",
  },
];
