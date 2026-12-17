export type Locale = "en" | "ja" | "de" | "es" | "zh";

export interface LocaleOption {
  code: Locale;
  shortLabel: string;
  nativeName: string;
  englishName: string;
}

export type ServiceSlug =
  | "ai-cognitive-engineering"
  | "digital-core-modernization"
  | "industrial-robotics-automation"
  | "cloud-sovereign-infrastructure"
  | "supply-chain-digital-twins"
  | "cyber-assurance-governance";

export type IndustrySlug =
  | "smart-manufacturing"
  | "precision-agriculture"
  | "financial-core-banking"
  | "autonomous-logistics"
  | "clean-energy-utilities"
  | "life-sciences-clinical";

export type ProductId =
  | "maas"
  | "gigaops"
  | "mobile"
  | "speed"
  | "gigaai"
  | "commerce";

export type CaseStudyId =
  | "connected-order-cut-dispatch"
  | "maas-telemetry-dispatch"
  | "cmms-loto-workforce-handback"
  | "frontline-offline-field-execution"
  | "speed-pharma-route-safety"
  | "self-service-erp-connectors";

export type BlogSlug =
  | "maas-monitoring-strategic-capability"
  | "skill-gated-safety-execution"
  | "honest-offline-frontline-sync"
  | "four-eyes-equipment-handback"
  | "unifying-plant-maintenance-and-production"
  | "grounded-voice-ai-enterprise-ops";

export type ResearchPaperId =
  | "maas-condition-vs-freshness"
  | "configurable-industry-packs"
  | "frontline-offline-integrity"
  | "speed-process-safety-desk"
  | "unified-order-to-cash-mrp"
  | "bounded-voice-ai-ops";

export type JobId = "mern" | "qa" | "ba" | "hr" | "sales" | "aiml";

export interface TranslationBundle {
  meta: {
    siteTitle: string;
    pageTitles: Record<string, string>;
  };
  nav: {
    brandName: string;
    links: {
      products: string;
      services: string;
      industries: string;
      solutions: string;
      blog: string;
      careers: string;
      about: string;
      contact: string;
    };
    mobileProductsLabel: string;
    contactUsCta: string;
    theme: {
      light: string;
      dark: string;
      lightTheme: string;
      darkTheme: string;
      switchToLight: string;
      switchToDark: string;
    };
    languageAria: string;
    menuAria: string;
    mega: {
      productsEyebrow: string;
      productsHeadline: string;
      productsSummary: string;
      productsCta: string;
      productItems: { title: string; tag: string; summary: string }[];
      servicesEyebrow: string;
      servicesHeadline: string;
      servicesSummary: string;
      servicesCta: string;
      serviceItems: { title: string; tag: string; summary: string }[];
      industriesEyebrow: string;
      industriesHeadline: string;
      industriesSummary: string;
      industriesCta: string;
      industryItems: { title: string; tag: string }[];
    };
  };
  ticker: string[];
  clients: {
    ariaLabel: string;
    eyebrow: string;
    headline: string;
    subcopy: string;
    regions: {
      "United States": string;
      Japan: string;
      China: string;
    };
  };
  footer: {
    eyebrow: string;
    headline: string;
    description: string;
    cta: string;
    brandName: string;
    usEntity: string;
    usAddress: string;
    inEntity: string;
    inAddress: string;
    followUs: string;
    columns: {
      heading: string;
      links: string[];
    }[];
    copyright: string;
    slaBadge: string;
    securityBadge: string;
  };
  heroControls: {
    pauseHero: string;
    playHero: string;
    pauseAmbient: string;
    playAmbient: string;
    selectMandate: string;
  };
  home: {
    topStrip: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    chapterNav: {
      maas: string;
      core: string;
      mobile: string;
      industries: string;
      safetyAi: string;
      scrollToExplore: string;
    };
    mandate: {
      eyebrow: string;
      quote: string;
      attribution: string;
      headlineLines: string[];
      body: string;
      stats: { value: string; label: string }[];
    };
    stickySectionSubtitle: string;
    stickyInspectCta: string;
    heroPhrases: { eyebrow: string; headline: string[]; descriptor: string }[];
    videoChapters: {
      chapterCode: string;
      domainLabel: string;
      headline: string[];
      summary: string;
      metrics: { label: string; value: string }[];
      ctaLabel: string;
    }[];
    stickyPractices: {
      code: string;
      pillar: string;
      headline: string;
      description: string;
      deliverables: string[];
      impactMetric: string;
      impactLabel: string;
    }[];
    blueprintsSection: {
      eyebrow: string;
      headlineLines: string[];
      cta: string;
      dispatches: {
        code: string;
        title: string;
        summary: string;
        metric: string;
      }[];
    };
  };
  productsPage: {
    hero: {
      eyebrow: string;
      headline: string[];
      subtitle: string;
      ctaLabel: string;
      stats: { value: string; label: string }[];
    };
    portfolioSection: {
      eyebrow: string;
      headline: string[];
    };
    products: Record<
      ProductId,
      {
        tag: string;
        name: string;
        headline: string;
        summary: string;
        highlights: string[];
        ctaLabel: string;
      }
    >;
    maasChapter: {
      chapterCode: string;
      domainLabel: string;
      headline: string[];
      summary: string;
      metrics: { value: string; label: string }[];
      ctaLabel: string;
    };
    maasSection: {
      eyebrow: string;
      headline: string[];
      subcopy: string;
      capabilities: {
        pillar: string;
        title: string;
        description: string;
        specs: string[];
      }[];
    };
    mobileChapter: {
      chapterCode: string;
      domainLabel: string;
      headline: string[];
      summary: string;
      metrics: { value: string; label: string }[];
      ctaLabel: string;
    };
    mobileSection: {
      eyebrow: string;
      headline: string;
      ctaLabel: string;
      journeys: {
        step: string;
        title: string;
        detail: string;
        outcome: string;
      }[];
    };
    speedChapter: {
      chapterCode: string;
      domainLabel: string;
      headline: string[];
      summary: string;
      metrics: { value: string; label: string }[];
      ctaLabel: string;
    };
  };
  servicesPage: {
    hero: {
      eyebrow: string;
      headline: string[];
      subtitle: string;
      ctaLabel: string;
      stats: { value: string; label: string }[];
    };
    directory: {
      eyebrow: string;
      headline: string[];
      benchmarkLabel: string;
      inspectLabel: string;
    };
    showcaseChapter: {
      chapterCode: string;
      domainLabel: string;
      headline: string[];
      summary: string;
      metrics: { value: string; label: string }[];
      ctaLabel: string;
    };
    methodology: {
      eyebrow: string;
      headline: string;
      phasePrefix: string;
      stages: { step: string; title: string; detail: string }[];
    };
    detail: {
      backLink: string;
      scopeEyebrow: string;
      scopeHeadline: string;
      governanceHeading: string;
      capabilitiesEyebrow: string;
      capabilitiesHeadline: string;
      activationEyebrow: string;
      activationHeadline: string;
      discussCtaTemplate: string;
      scheduleCtaTemplate: string;
    };
    items: Record<
      ServiceSlug,
      {
        code: string;
        title: string;
        shortTitle: string;
        heroHeadline: string[];
        heroSubtitle: string;
        overview: string;
        architecturalApproach: string;
        slaHighlight: string;
        slaLabel: string;
        engagementPhases: { phase: string; duration: string; summary: string }[];
        capabilities: { name: string; detail: string }[];
        governanceStandards: string[];
      }
    >;
  };
  industriesPage: {
    hero: {
      eyebrow: string;
      headline: string[];
      subtitle: string;
      ctaLabel: string;
      stats: { value: string; label: string }[];
    };
    grid: {
      eyebrow: string;
      headline: string[];
      coreFocusLabel: string;
      explorePackLabel: string;
    };
    showcaseChapter: {
      chapterCode: string;
      domainLabel: string;
      headline: string[];
      summary: string;
      metrics: { value: string; label: string }[];
      ctaLabel: string;
    };
    detail: {
      backLink: string;
      contextEyebrow: string;
      contextHeadline: string;
      governanceHeading: string;
      workflowsEyebrow: string;
      workflowsHeadline: string;
      discussCtaTemplate: string;
      scheduleCtaTemplate: string;
    };
    items: Record<
      IndustrySlug,
      {
        code: string;
        title: string;
        shortTitle: string;
        heroHeadline: string[];
        heroSubtitle: string;
        sectorContext: string;
        transformationThesis: string;
        benchmarks: { value: string; label: string }[];
        fieldSolutions: { title: string; detail: string }[];
        regulatoryFocus: string[];
      }
    >;
  };
  workPage: {
    hero: {
      eyebrow: string;
      headline: string[];
      subtitle: string;
      ctaLabel: string;
      stats: { value: string; label: string }[];
    };
    filterEyebrow: string;
    filterHeadline: string;
    allSectorsLabel: string;
    sectorLabels: Record<string, string>;
    frictionLabel: string;
    workflowLabel: string;
    bottomEyebrow: string;
    bottomHeadline: string;
    bottomCta: string;
    caseStudies: Record<
      CaseStudyId,
      {
        code: string;
        clientProfile: string;
        title: string;
        duration: string;
        region: string;
        challenge: string;
        execution: string;
        outcomes: { value: string; label: string }[];
      }
    >;
  };
  blogPage: {
    hero: {
      eyebrow: string;
      headline: string[];
      subtitle: string;
      ctaLabel: string;
      stats: { value: string; label: string }[];
    };
    eyebrow: string;
    headline: string;
    allCategoriesLabel: string;
    categoryLabels: Record<string, string>;
    takeawaysHeading: string;
    hideSummary: string;
    showSummary: string;
    bottomEyebrow: string;
    bottomHeadline: string;
    bottomCta: string;
    posts: Record<
      BlogSlug,
      {
        publishedDate: string;
        readTime: string;
        title: string;
        excerpt: string;
        keyTakeaways: string[];
        author: string;
      }
    >;
  };
  insightsPage: {
    hero: {
      eyebrow: string;
      headline: string[];
      subtitle: string;
      ctaLabel: string;
      stats: { value: string; label: string }[];
    };
    eyebrow: string;
    headline: string;
    allCategoriesLabel: string;
    categoryLabels: Record<string, string>;
    guaranteesHeading: string;
    hideGuarantees: string;
    showGuarantees: string;
    bottomEyebrow: string;
    bottomHeadline: string;
    bottomCta: string;
    papers: Record<
      ResearchPaperId,
      {
        issueCode: string;
        publishedDate: string;
        readTime: string;
        title: string;
        thesisQuote: string;
        abstract: string;
        keyFindings: string[];
        authors: string;
      }
    >;
  };
  careersPage: {
    hero: {
      eyebrow: string;
      headline: string[];
      subtitle: string;
      ctaLabel: string;
      stats: { value: string; label: string }[];
    };
    culture: {
      eyebrow: string;
      headline: string[];
      body: string;
      points: string[];
      imageAlt: string;
    };
    areas: { name: string; detail: string }[];
    openingsSection: {
      eyebrow: string;
      headline: string;
      emailGeneralCv: string;
      applyNow: string;
      bottomHeadline: string;
      bottomPrefix: string;
      bottomCta: string;
      emailSubjectGeneral: string;
      applySubjectPrefix: string;
      applyBodyGreeting: string;
    };
    openings: Record<
      JobId,
      {
        title: string;
        team: string;
        location: string;
        type: string;
        summary: string;
      }
    >;
  };
  aboutPage: {
    hero: {
      eyebrow: string;
      headline: string[];
      subtitle: string;
      ctaLabel: string;
      stats: { value: string; label: string }[];
    };
    principles: {
      eyebrow: string;
      headline: string[];
      body: string;
    };
    metrics: { value: string; label: string }[];
    hubs: { title: string; location: string; focus: string }[];
    charterChapter: {
      chapterCode: string;
      domainLabel: string;
      headline: string[];
      summary: string;
      metrics: { value: string; label: string }[];
      ctaLabel: string;
    };
    orgSection: {
      eyebrow: string;
      headline: string;
      engageTeam: string;
    };
    teams: { name: string; role: string; focus: string }[];
  };
  contactPage: {
    hero: {
      eyebrow: string;
      headline: string[];
      subtitle: string;
    };
    form: {
      eyebrow: string;
      headline: string;
      focusLabel: string;
      practiceOptions: string[];
      nameLabel: string;
      namePlaceholder: string;
      orgLabel: string;
      orgPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      scopeLabel: string;
      scopePlaceholder: string;
      submitBtn: string;
      submitted: {
        badge: string;
        thankYouPrefix: string;
        bodyPart1: string;
        bodyForOrgPrefix: string;
        bodyPart2: string;
        bodyPart3: string;
        resetBtn: string;
        emailSubjectPrefix: string;
      };
    };
    hubs: {
      region: string;
      city: string;
      entity: string;
      address: string;
      officeSuffix: string;
    }[];
  };
}
