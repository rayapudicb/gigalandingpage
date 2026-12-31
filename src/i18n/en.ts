import { CORE_PRODUCTS, MAAS_CAPABILITIES, MOBILE_JOURNEYS } from "@/data/productsData";
import { SERVICE_PRACTICES } from "@/data/servicesData";
import { INDUSTRY_SECTORS } from "@/data/industriesData";
import { WORKFLOW_BLUEPRINTS } from "@/data/workData";
import { BLOG_POSTS } from "@/data/blogData";
import { RESEARCH_PAPERS } from "@/data/insightsData";
import { CAREER_AREAS, JOB_OPENINGS } from "@/data/careersData";
import {
  ABOUT_CAMPUS_HUBS,
  ABOUT_TEAMS,
  CONTACT_HUBS,
  INDIA_REGISTRATION,
} from "@/data/aboutData";
import {
  HOME_FIELD_DISPATCHES,
  HOME_HERO_PHRASES,
  HOME_STICKY_PRACTICES,
  HOME_VIDEO_CHAPTERS,
} from "@/data/homeData";
import type {
  BlogSlug,
  CaseStudyId,
  IndustrySlug,
  JobId,
  ProductId,
  ResearchPaperId,
  ServiceSlug,
  TranslationBundle,
} from "./types";

function indexByKey<T, K extends string, V>(
  list: T[],
  getKey: (item: T) => K,
  mapVal: (item: T) => V
): Record<K, V> {
  return list.reduce((acc, item) => {
    acc[getKey(item)] = mapVal(item);
    return acc;
  }, {} as Record<K, V>);
}

export const en: TranslationBundle = {
  meta: {
    siteTitle: "Gigasys Technologies — GigaOps Platform, MaaS & Enterprise Operations",
    pageTitles: {
      "/": "Gigasys Technologies — GigaOps Platform, MaaS & Enterprise Operations",
      "/products": "Products & MaaS | Gigasys Technologies",
      "/services": "Services & Capabilities | Gigasys Technologies",
      "/industries": "Industries | Gigasys Technologies",
      "/work": "Operational Workflows | Gigasys Technologies",
      "/blog": "Notes & Perspectives | Gigasys Technologies",
      "/insights": "Architecture Notes | Gigasys Technologies",
      "/careers": "Careers | Gigasys Technologies",
      "/about": "About | Gigasys Technologies",
      "/contact": "Contact | Gigasys Technologies",
    },
  },
  nav: {
    brandName: "Gigasys Technologies",
    links: {
      products: "Products",
      services: "Services",
      industries: "Industries",
      solutions: "Workflows",
      blog: "Blog",
      careers: "Careers",
      about: "About",
      contact: "Contact",
    },
    mobileProductsLabel: "Products & MaaS",
    contactUsCta: "Contact Us",
    theme: {
      light: "Light",
      dark: "Dark",
      lightTheme: "Light Theme",
      darkTheme: "Dark Theme",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
    },
    languageAria: "Select language",
    menuAria: "Toggle navigation menu",
    mega: {
      productsEyebrow: "Platform & Capabilities",
      productsHeadline: "One operational foundation for physical industry.",
      productsSummary:
        "Maintenance, telemetry, offline mobile execution, and process safety in one system.",
      productsCta: "Explore products",
      productItems: [
        {
          title: "GigaOps Operations Platform",
          tag: "Core Platform",
          summary: "Maintenance, workforce, inventory, production, and site compliance.",
        },
        {
          title: "MaaS Remote Monitoring",
          tag: "Telemetry",
          summary: "Read-only equipment signals separated from link dropouts.",
        },
        {
          title: "Frontline Mobile App",
          tag: "Field App",
          summary: "Online and offline rounds, spares issues, and e-signatures.",
        },
        {
          title: "SPEED Process Safety",
          tag: "Life Sciences",
          summary: "Early synthesis route hazard and thermal risk screening.",
        },
        {
          title: "Giga AI & Voice Agents",
          tag: "Assisted AI",
          summary: "SOP-grounded procedure lookup under human approval.",
        },
        {
          title: "GigaCommerce, CRM & TextFly",
          tag: "Digital Suite",
          summary: "B2B ordering, pipeline tracking, and auditable messaging.",
        },
      ],
      servicesEyebrow: "Implementation & MaaS",
      servicesHeadline: "Configure cleanly. Integrate what you keep.",
      servicesSummary:
        "Operational discovery, multi-site configuration, edge telemetry, and ERP sync.",
      servicesCta: "Explore services",
      serviceItems: [
        {
          title: "Monitoring-as-a-Service (MaaS)",
          tag: "Telemetry",
          summary: "Standalone condition monitoring or automated work order dispatch.",
        },
        {
          title: "Applied AI & Assisted Triage",
          tag: "Giga AI",
          summary: "Grounded procedure lookup and call supervision with human sign-off.",
        },
        {
          title: "Operations Core & Integration",
          tag: "Unified Core",
          summary: "Site workflows aligned cleanly with existing financial systems.",
        },
        {
          title: "Asset Maintenance & Mobile",
          tag: "EAM & App",
          summary: "Preventive meters, LOTO permits, QR intake, and offline mobile.",
        },
        {
          title: "Inventory, MRP & Fulfillment",
          tag: "Supply Chain",
          summary: "Stock reservations, cut-shop schedules, and purchasing control.",
        },
        {
          title: "Process Safety & Assurance",
          tag: "Governance",
          summary: "SPEED chemistry screening, geofenced checks, and dual sign-off.",
        },
      ],
      industriesEyebrow: "Industry Solutions",
      industriesHeadline: "Structured for plants, fields, depots, and labs.",
      industriesSummary:
        "Sector templates adapting terminology, permits, and rules cleanly per facility.",
      industriesCta: "View all industries",
      industryItems: [
        { title: "Discrete & Process Manufacturing", tag: "Manufacturing" },
        { title: "Precision Agriculture & Agri-Tech", tag: "Agriculture" },
        { title: "E-Commerce & Multi-Site Retail", tag: "Retail & Stock" },
        { title: "Transport, Fleet & Cold Chain", tag: "Logistics" },
        { title: "Energy, Grid & Distributed Utilities", tag: "Energy" },
        { title: "Pharmaceuticals & Healthcare", tag: "Life Sciences" },
      ],
    },
  },
  ticker: [
    "GigaOps Operations Platform · Maintenance, Workforce, Inventory & Production",
    "Monitoring-as-a-Service (MaaS) · Edge Telemetry & Fault Triage",
    "Frontline Mobile · Online & Offline Field Execution",
    "SPEED Process Safety · Early Route Hazard Screening",
    "Giga AI · Grounded Operational Assistance Under Human Review",
    "Enterprise Integration · Synchronized Multi-Site Governance",
  ],
  footer: {
    eyebrow: "Gigasys Technologies",
    headline: "Unified software for industrial operations.",
    description:
      "Connect maintenance, edge telemetry, mobile field work, process safety, and inventory across global sites.",
    cta: "Schedule Walkthrough",
    brandName: "Gigasys Technologies",
    usEntity: "United States — Gigasys Technologies Inc",
    usAddress: "8 The Green, Suite B, Dover, DE 19901, USA",
    inEntity: "India — Gigasys Technologies Pvt Ltd",
    inAddress:
      "103, New Mark House, Patrika Nagar, HITEC City, Hyderabad, Telangana 500081, India",
    inCin: `CIN: ${INDIA_REGISTRATION.cin}`,
    columns: [
      {
        heading: "Platform & Products",
        links: [
          "GigaOps Operations Platform",
          "MaaS Remote Monitoring",
          "Frontline Mobile App",
          "SPEED Process Safety",
          "Giga AI & Digital Suite",
        ],
      },
      {
        heading: "Capabilities & Sectors",
        links: [
          "Monitoring-as-a-Service (MaaS)",
          "Operations Core & Connectors",
          "Asset Maintenance & Mobile",
          "Smart Manufacturing",
          "Life Sciences & Pharma",
        ],
      },
      {
        heading: "Company",
        links: ["About", "Workflows", "Blog", "Careers", "Contact"],
      },
    ],
    copyright:
      "Gigasys Technologies Inc · Gigasys Technologies Pvt Ltd. All rights reserved.",
    securityBadge: "Enterprise Security & Governance",
  },
  recognition: {
    eyebrow: "Registrations & Recognitions",
    entityLabel: "Gigasys Technologies Pvt Ltd · India",
    startupIndiaTitle: "Startup India",
    startupIndiaSubtitle: "DPIIT Recognized Startup",
    msmeTitle: "MSME",
    msmeSubtitle: "Udyam Registered Enterprise",
  },
  heroControls: {
    pauseHero: "Pause hero video",
    playHero: "Play hero video",
    pauseAmbient: "Pause video",
    playAmbient: "Play video",
    selectMandate: "Select view",
  },
  home: {
    topStrip: "GigaOps · MaaS · Frontline Mobile · SPEED Safety",
    heroCtaPrimary: "Explore GigaOps",
    heroCtaSecondary: "View Capabilities",
    chapterNav: {
      maas: "MaaS Monitoring",
      core: "Operations Core",
      mobile: "Maintenance & Mobile",
      industries: "Industries",
      safetyAi: "SPEED & AI",
      scrollToExplore: "Scroll to explore",
    },
    mandate: {
      eyebrow: "Design Principle",
      quote:
        "“Run one shared operational record across assets, crews, inventory, and finance—configured cleanly for each site.”",
      attribution: "— Gigasys Technologies · Dover & Hyderabad",
      headlineLines: [
        "Operational software built",
        "for plants, fields,",
        "and laboratories.",
      ],
      body: "GigaOps brings equipment maintenance, remote MaaS monitoring, offline frontline mobility, supply reservations, and process safety together while keeping your existing financial systems synchronized.",
    },
    stickySectionSubtitle:
      "Every capability runs on a shared data core with clear permissions, audit history, and site-level configuration.",
    stickyInspectCta: "Inspect Capability",
    heroPhrases: HOME_HERO_PHRASES,
    videoChapters: HOME_VIDEO_CHAPTERS.map((c) => ({
      chapterCode: c.chapterCode,
      domainLabel: c.domainLabel,
      headline: c.headline,
      summary: c.summary,
      capabilities: c.capabilities,
      ctaLabel: c.ctaLabel,
    })),
    stickyPractices: HOME_STICKY_PRACTICES.map((s) => ({
      code: s.code,
      pillar: s.pillar,
      headline: s.headline,
      description: s.description,
      deliverables: s.deliverables,
      focusNote: s.focusNote,
    })),
    blueprintsSection: {
      eyebrow: "Operational Workflows",
      headlineLines: ["Connected execution from", "signal to close-out."],
      cta: "View All Workflows",
      dispatches: HOME_FIELD_DISPATCHES.map((d) => ({
        code: d.code,
        title: d.title,
        summary: d.summary,
        flow: d.flow,
      })),
    },
  },
  productsPage: {
    hero: {
      eyebrow: "Products & Platform Architecture",
      headline: ["Built for continuous", "operational control."],
      subtitle:
        "Explore GigaOps modules spanning MaaS remote telemetry, maintenance, offline mobile, SPEED safety screening, and integrated B2B tools.",
      ctaLabel: "Request Walkthrough",
    },
    portfolioSection: {
      eyebrow: "Product Portfolio",
      headline: ["Focused systems working", "from a single core."],
    },
    products: indexByKey(
      CORE_PRODUCTS,
      (p) => p.id as ProductId,
      (p) => ({
        tag: p.tag,
        name: p.name,
        headline: p.headline,
        summary: p.summary,
        highlights: p.highlights,
        ctaLabel: p.ctaLabel,
      })
    ),
    maasChapter: {
      chapterCode: "MaaS",
      domainLabel: "Monitoring-as-a-Service",
      headline: ["Separate true faults from", "network interference."],
      summary:
        "Read-only edge collection buffers local signal outages, evaluates sustained rules, and keeps emergency interlocks untouched inside site controllers.",
      capabilities: [
        "Store-and-forward edge buffering preserves event traces across WAN drops",
        "Operate standalone or escalate confirmed faults straight into maintenance orders",
      ],
      ctaLabel: "Inspect MaaS Practice",
    },
    maasSection: {
      eyebrow: "MaaS Architecture",
      headline: ["Condition intelligence across", "distributed facilities."],
      subcopy:
        "Non-intrusive collection leaves safety hardware autonomous while giving engineering teams unified visibility.",
      capabilities: MAAS_CAPABILITIES,
    },
    mobileChapter: {
      chapterCode: "Frontline Mobile",
      domainLabel: "Online & Offline Execution",
      headline: ["Field workflows built for", "zero-signal zones."],
      summary:
        "Log inspections, verify permits, issue spare parts, and record dual signatures online or offline on one device.",
      capabilities: [
        "Rounds, permits, barcode stores, and meters in one workflow",
        "Pending-sync status stays explicit until the core server confirms receipt",
      ],
      ctaLabel: "Request Mobile Demo",
    },
    mobileSection: {
      eyebrow: "Field Capabilities",
      headline: "Four pillars of mobile execution.",
      ctaLabel: "Inspect Maintenance Practice",
      journeys: MOBILE_JOURNEYS,
    },
    speedChapter: {
      chapterCode: "SPEED Safety",
      domainLabel: "Pharmaceutical Route Screening",
      headline: ["Screen thermal hazards", "before scale-up begins."],
      summary:
        "Evaluate energetics, material balances, and pair incompatibilities at the desk before committing lab or pilot runs.",
      capabilities: [
        "Structured hazard scoring and synthesis economics side by side",
        "Tamper-evident dossiers connected cleanly to calibration and QA records",
      ],
      ctaLabel: "Explore Life Sciences",
    },
  },
  servicesPage: {
    hero: {
      eyebrow: "Capabilities & Implementation",
      headline: ["Configure cleanly.", "Operate with evidence."],
      subtitle:
        "From edge telemetry and mobile rollouts to corporate ERP connectors, every practice configures around real site workflows.",
      ctaLabel: "Schedule Review",
    },
    directory: {
      eyebrow: "Service Directory",
      headline: ["Engineering capabilities across", "core, field, and telemetry."],
      inspectLabel: "Inspect",
    },
    showcaseChapter: {
      chapterCode: "Connector Hub",
      domainLabel: "Enterprise Integration",
      headline: ["Keep trusted accounting", "systems synchronized."],
      summary:
        "Exchange data over APIs, flat files, webhooks, and local plant agents with mapped previews and full message replay.",
      capabilities: [
        "Metadata rules adapt workflows per site without cloning deployments",
        "Every inbound and outbound message logged for clean audit replay",
      ],
      ctaLabel: "View Workflows",
    },
    methodology: {
      eyebrow: "Rollout Structure",
      headline: "From site discovery to daily execution.",
      phasePrefix: "Phase",
      stages: [
        {
          step: "01",
          title: "Operational Discovery",
          detail:
            "Map active work orders, rosters, spares, and corporate ledgers across facilities.",
        },
        {
          step: "02",
          title: "Site Configuration",
          detail:
            "Establish asset hierarchies, credential gates, approvals, and sector templates cleanly.",
        },
        {
          step: "03",
          title: "Connector & Edge Sync",
          detail:
            "Wire ERP connectors and read-only MaaS edge buffers with replay logging.",
        },
        {
          step: "04",
          title: "Floor Execution",
          detail:
            "Activate offline mobile workflows, permit controls, and dual close-out signatures.",
        },
      ],
    },
    detail: {
      backLink: "All services",
      scopeEyebrow: "Practice Scope",
      scopeHeadline: "Built for direct operational execution.",
      governanceHeading: "Control Standards",
      capabilitiesEyebrow: "Capabilities",
      capabilitiesHeadline: "Core mechanisms included.",
      activationEyebrow: "Rollout Path",
      activationHeadline: "Structured activation.",
      discussCtaTemplate: "Discuss {name}",
      scheduleCtaTemplate: "Schedule {name} Review",
    },
    items: indexByKey(
      SERVICE_PRACTICES,
      (s) => s.slug as ServiceSlug,
      (s) => ({
        code: s.code,
        title: s.title,
        shortTitle: s.shortTitle,
        heroHeadline: s.heroHeadline,
        heroSubtitle: s.heroSubtitle,
        overview: s.overview,
        engagementPhases: s.engagementPhases,
        capabilities: s.capabilities,
        governanceStandards: s.governanceStandards,
      })
    ),
  },
  industriesPage: {
    hero: {
      eyebrow: "Industry Packs",
      headline: ["Adapted by sector.", "Unified on one core."],
      subtitle:
        "Configure asset trees, permit rules, terminology, and MaaS telemetry cleanly across manufacturing, agriculture, pharma, retail, energy, and logistics.",
      ctaLabel: "View Workflows",
    },
    grid: {
      eyebrow: "Supported Sectors",
      headline: ["Industry configurations shaped", "by operational reality."],
      explorePackLabel: "Explore",
    },
    showcaseChapter: {
      chapterCode: "Adaptable Core",
      domainLabel: "Plants · Depots · Clinical · Venues",
      headline: ["Consistent controls across", "specialized environments."],
      summary:
        "GigaOps adjusts labels, compliance prerequisites, and inventory rules per sector without fragmenting core governance.",
      capabilities: [
        "Extends smoothly to clinical equipment rooms, utility corridors, and contractor fleets",
        "Unified authorization and close-out proof across every configured site",
      ],
      ctaLabel: "Explore Products",
    },
    detail: {
      backLink: "All industries",
      contextEyebrow: "Sector Scope",
      contextHeadline: "Tailored terminology on one shared architecture.",
      governanceHeading: "Control & Safety Focus",
      workflowsEyebrow: "Workflows",
      workflowsHeadline: "Configured capabilities.",
      discussCtaTemplate: "Discuss {name}",
      scheduleCtaTemplate: "Schedule {name} Review",
    },
    items: indexByKey(
      INDUSTRY_SECTORS,
      (i) => i.slug as IndustrySlug,
      (i) => ({
        code: i.code,
        title: i.title,
        shortTitle: i.shortTitle,
        heroHeadline: i.heroHeadline,
        heroSubtitle: i.heroSubtitle,
        sectorContext: i.sectorContext,
        fieldSolutions: i.fieldSolutions,
        regulatoryFocus: i.regulatoryFocus,
      })
    ),
  },
  workPage: {
    hero: {
      eyebrow: "Operational Workflows",
      headline: ["End-to-end execution", "on a single record."],
      subtitle:
        "Inspect how GigaOps connects condition signals, maintenance tasks, warehouse stock, process safety, and finance.",
      ctaLabel: "Request Walkthrough",
    },
    filterEyebrow: "Filter by Sector",
    filterHeadline: "Core operational flows.",
    allSectorsLabel: "All Sectors",
    sectorLabels: {
      "Smart Manufacturing": "Smart Manufacturing",
      "Energy & Utilities": "Energy & Utilities",
      "Precision Agriculture": "Precision Agriculture",
      "Life Sciences": "Life Sciences",
      "Logistics & Infrastructure": "Logistics & Infrastructure",
    },
    frictionLabel: "Operational Gap",
    workflowLabel: "GigaOps Execution",
    bottomEyebrow: "Technical Briefing",
    bottomHeadline: "Bring a site workflow or disconnected toolset to review.",
    bottomCta: "Contact Engineering",
    workflows: indexByKey(
      WORKFLOW_BLUEPRINTS,
      (c) => c.id as CaseStudyId,
      (c) => ({
        code: c.code,
        title: c.title,
        challenge: c.challenge,
        execution: c.execution,
        controls: c.controls,
      })
    ),
  },
  blogPage: {
    hero: {
      eyebrow: "Industry Radar & Engineering Notes",
      headline: ["Live industry signals.", "Operational perspective."],
      subtitle:
        "Curated articles, public talks, and standards across manufacturing, AI, energy, telecom, aerospace, pharma, food, agriculture, and venues—mapped honestly to GigaOps.",
      ctaLabel: "Explore MaaS",
    },
    eyebrow: "Perspectives",
    headline: "Operational notes.",
    allCategoriesLabel: "All",
    categoryLabels: {
      "MaaS & Telemetry": "MaaS & Telemetry",
      "Plant Reliability": "Plant Reliability",
      "Field Mobility": "Field Mobility",
      "Enterprise AI": "Enterprise AI",
    },
    takeawaysHeading: "Key Points",
    hideSummary: "Hide Summary",
    showSummary: "Read Points",
    bottomEyebrow: "Platform Review",
    bottomHeadline: "See how GigaOps maps to your equipment and floor workflows.",
    bottomCta: "Contact Team",
    posts: indexByKey(
      BLOG_POSTS,
      (p) => p.slug as BlogSlug,
      (p) => ({
        title: p.title,
        excerpt: p.excerpt,
        keyTakeaways: p.keyTakeaways,
      })
    ),
    radar: {
      tabRadar: "Industry Radar",
      tabNotes: "Engineering Notes",
      eyebrow: "Curated Signals",
      headline: "What's happening across physical industries.",
      subcopy:
        "External reports, standards, and public talks linked directly to their original sources—paired with an honest note on where GigaOps, MaaS, Frontline Mobile, SPEED, or Giga AI fits.",
      allSectorsLabel: "All Sectors",
      sectorLabels: {
        Manufacturing: "Manufacturing",
        "Applied AI": "Applied AI",
        "Pharma & Food": "Pharma & Food",
        "Infra & Energy": "Infra & Energy",
        Telecom: "Telecom",
        Aerospace: "Aerospace",
        Agriculture: "Agriculture",
        "Venues & Events": "Venues & Events",
      },
      formatLabels: {
        all: "All Formats",
        read: "Articles & Reports",
        video: "Talks & Video",
        standard: "Standards & Programs",
      },
      whyItMattersLabel: "Why it matters",
      gigaopsAngleLabel: "GigaOps angle",
      openSourceLabel: "Open Source",
      watchInlineLabel: "Watch Talk",
      hideVideoLabel: "Hide Video",
      relatedPrefix: "Related:",
      emptyLabel: "No items match this sector and format filter yet.",
      disclaimer:
        "External items link out to original publishers and public talks. Gigasys shares brief operational commentary only and does not republish third-party content.",
      pipelineHint:
        "Candidate links are reviewed by Gigasys engineering for operational relevance before appearing here.",
    },
  },
  insightsPage: {
    hero: {
      eyebrow: "Architecture Notes",
      headline: ["Design decisions behind", "GigaOps and MaaS."],
      subtitle:
        "Technical principles governing read-only edge collection, transparent offline queues, inventory reservations, and safety gates.",
      ctaLabel: "View Products",
    },
    eyebrow: "Architecture",
    headline: "System design notes.",
    allCategoriesLabel: "All",
    categoryLabels: {
      "MaaS & Telemetry": "MaaS & Telemetry",
      "Mobile & Field": "Mobile & Field",
      "Unified Operations": "Unified Operations",
      "Safety & AI": "Safety & AI",
    },
    guaranteesHeading: "Architectural Controls",
    hideGuarantees: "Hide Controls",
    showGuarantees: "View Controls",
    bottomEyebrow: "Architecture Briefing",
    bottomHeadline: "Schedule a technical walkthrough tailored to your site stack.",
    bottomCta: "Schedule Walkthrough",
    papers: indexByKey(
      RESEARCH_PAPERS,
      (p) => p.id as ResearchPaperId,
      (p) => ({
        issueCode: p.issueCode,
        title: p.title,
        thesisQuote: p.thesisQuote,
        abstract: p.abstract,
        keyFindings: p.keyFindings,
      })
    ),
  },
  careersPage: {
    hero: {
      eyebrow: "Careers",
      headline: ["Build software for", "physical operations."],
      subtitle:
        "Join engineering teams in Hyderabad building telemetry, offline mobile apps, enterprise workflows, and process safety tools.",
      ctaLabel: "View Open Roles",
    },
    culture: {
      eyebrow: "Engineering Focus",
      headline: ["Clarity of architecture", "and direct ownership."],
      body: "Our systems serve plant technicians, operations managers, and laboratory teams. We focus on clear engineering contracts, resilient offline workflows, and direct customer collaboration.",
      points: [
        "Direct collaboration across engineering, product, and site teams",
        "Focused ownership across GigaOps core, MaaS, and mobile tracks",
        "Applications reviewed directly by engineering leads",
      ],
      imageAlt: "Gigasys engineering collaboration",
    },
    areas: CAREER_AREAS,
    openingsSection: {
      eyebrow: "Open Positions",
      headline: "Current roles in Hyderabad.",
      emailGeneralCv: "Email General CV",
      applyNow: "Apply Now",
      bottomHeadline: "Interested in another engineering track?",
      bottomPrefix: "Send your background directly to",
      bottomCta: "Contact Team",
      emailSubjectGeneral: "Career Inquiry — Gigasys Technologies",
      applySubjectPrefix: "Application — ",
      applyBodyGreeting: "Hello Gigasys Hiring Team,",
    },
    openings: indexByKey(
      JOB_OPENINGS,
      (j) => j.id as JobId,
      (j) => ({
        title: j.title,
        team: j.team,
        location: j.location,
        type: j.type,
        summary: j.summary,
      })
    ),
  },
  aboutPage: {
    hero: {
      eyebrow: "About Gigasys",
      headline: ["Focused operational software", "from the US and India."],
      subtitle:
        "Gigasys Technologies Inc (Dover, DE) and Gigasys Technologies Pvt Ltd (Hyderabad) build GigaOps, MaaS telemetry, frontline mobile, and SPEED safety.",
      ctaLabel: "Explore Products",
    },
    principles: {
      eyebrow: "Approach",
      headline: ["Start with the core record", "each site depends on."],
      body: "Plants, depots, and labs often split maintenance, rosters, spares, procurement, and process safety across separate trackers. Gigasys consolidates execution cleanly on one platform while keeping trusted corporate accounting ledgers connected.",
    },
    hubs: ABOUT_CAMPUS_HUBS.map((h) => ({
      title: h.title,
      location: h.location,
      focus: h.focus,
    })),
    charterChapter: {
      chapterCode: "Operating Model",
      domainLabel: "United States & India Engineering",
      headline: ["Configured per facility.", "Connected across sites."],
      summary:
        "Every implementation starts by simplifying fragmented trackers, connecting corporate accounting, and deploying mobile and telemetry capabilities cleanly.",
      capabilities: [
        "US corporate headquarters in Dover paired with engineering teams in Hyderabad",
        "Metadata configuration scaling consistently as facilities come online",
      ],
      ctaLabel: "Contact Our Team",
    },
    orgSection: {
      eyebrow: "Engineering Teams",
      headline: "Organized around operators, planners, and plant engineers.",
      engageTeam: "Get in Touch",
    },
    teams: ABOUT_TEAMS,
  },
  contactPage: {
    hero: {
      eyebrow: "Contact",
      headline: ["Share a workflow or site", "to simplify."],
      subtitle:
        "Reach Gigasys Technologies in Dover, Delaware or HITEC City, Hyderabad at connect@gigasystech.com or +91-6303162096.",
    },
    form: {
      eyebrow: "Technical Walkthrough",
      headline: "Request a demo or scoping call.",
      focusLabel: "Focus Area",
      practiceOptions: [
        "GigaOps Operations Platform",
        "Monitoring-as-a-Service (MaaS)",
        "Frontline Mobile Offline App",
        "SPEED Process Safety",
        "Core & ERP Integration",
        "Giga AI & Digital Suite",
      ],
      nameLabel: "Name *",
      namePlaceholder: "Full Name",
      orgLabel: "Organization",
      orgPlaceholder: "Company / Facility",
      emailLabel: "Work Email *",
      emailPlaceholder: "you@company.com",
      scopeLabel: "Sites & Goals",
      scopePlaceholder:
        "Note which capabilities or operational workflows you want to review...",
      submitBtn: "Prepare Inquiry",
      submitted: {
        badge: "Inquiry Ready",
        thankYouPrefix: "Thank you, ",
        bodyPart1: "Your request covering ",
        bodyForOrgPrefix: "for ",
        bodyPart2: "is prepared. You can email our team directly at ",
        bodyPart3: "or call ",
        resetBtn: "Prepare Another",
        emailSubjectPrefix: "Inquiry: ",
      },
    },
    hubs: CONTACT_HUBS.map((h) => ({
      region: h.region,
      city: h.city,
      entity: h.entity,
      address: h.address,
      officeSuffix: " office",
    })),
  },
};
