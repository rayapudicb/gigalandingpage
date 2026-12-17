import type { TranslationBundle } from "./types";

export const de: TranslationBundle = {
  meta: {
    siteTitle:
      "Gigasys Technologies — GigaOps-Plattform, MaaS, Frontline Mobile & Enterprise Consulting",
    pageTitles: {
      "/": "Gigasys Technologies — GigaOps-Plattform, MaaS, Frontline Mobile & Enterprise Consulting",
      "/products": "Produkte & MaaS-Plattform | Gigasys Technologies",
      "/services": "Enterprise Services & Beratung | Gigasys Technologies",
      "/industries": "Branchenlösungen | Gigasys Technologies",
      "/work": "Lösungsarchitekturen & Blaupausen | Gigasys Technologies",
      "/blog": "Blog & Perspektiven | Gigasys Technologies",
      "/insights": "Fähigkeiten & Architektur-Briefings | Gigasys Technologies",
      "/careers": "Karriere | Gigasys Technologies",
      "/about": "Über uns | Gigasys Technologies",
      "/contact": "Kontakt | Gigasys Technologies",
    },
  },
  nav: {
    brandName: "Gigasys Technologies",
    links: {
      products: "Produkte",
      services: "Services",
      industries: "Branchen",
      solutions: "Lösungen",
      blog: "Blog",
      careers: "Karriere",
      about: "Über uns",
      contact: "Kontakt",
    },
    mobileProductsLabel: "Produkte & MaaS",
    contactUsCta: "Kontakt aufnehmen",
    theme: {
      light: "Hell",
      dark: "Dunkel",
      lightTheme: "Helles Design",
      darkTheme: "Dunkles Design",
      switchToLight: "Zum hellen Modus wechseln",
      switchToDark: "Zum dunklen Modus wechseln",
    },
    languageAria: "Sprache auswählen",
    menuAria: "Navigationsmenü umschalten",
    mega: {
      productsEyebrow: "Betriebsplattform & MaaS",
      productsHeadline:
        "Durchgängige Zuverlässigkeit über Werke, Anlagen und Teams hinweg.",
      productsSummary:
        "Integrierte Betriebssoftware kombiniert mit kontinuierlichem MaaS-Monitoring, offline-fähiger mobiler Ausführung und Prozesssicherheit.",
      productsCta: "Alle Produkte entdecken",
      productItems: [
        {
          title: "GigaOps Betriebsplattform",
          tag: "Kernplattform",
          summary:
            "Vereinheitlichte Instandhaltung, Schichtplanung, Lagerhaltung, Fertigung und operatives Finanzwesen.",
        },
        {
          title: "MaaS Remote-Monitoring",
          tag: "Flaggschiff-Lösung",
          summary:
            "Kontinuierliche Anlagentelemetrie, automatische Störungskorrelation und 24/7-Einsatzsteuerung.",
        },
        {
          title: "Frontline Mobile Ausführung",
          tag: "Feld-App",
          summary:
            "Offline-robuste Inspektionsrundgänge, Arbeitsaufträge, Barcode-Lagerentnahme und Vier-Augen-Abnahme.",
        },
        {
          title: "SPEED Prozesssicherheit",
          tag: "Life Sciences",
          summary:
            "Frühzeitiges Screening chemischer Syntheserouten auf thermische und energetische Risiken vor dem Scale-up.",
        },
        {
          title: "Giga AI & Sprachagenten",
          tag: "Assistierte KI",
          summary:
            "SOP-fundierte Sprachassistenz unter 500 ms mit Live-Aufsicht und menschlichen Freigabeschranken.",
        },
        {
          title: "GigaCommerce & CRM-Suite",
          tag: "Digitale Produkte",
          summary:
            "Katalogpreisgestaltung, Auftragsabwicklung, Umsatzsteuerung und revisionssichere Kundenkommunikation.",
        },
      ],
      servicesEyebrow: "Wertschöpfung & MaaS-Betrieb",
      servicesHeadline:
        "Schneller konfigurieren. Kontinuierlich überwachen. Messbare Verfügbarkeit liefern.",
      servicesSummary:
        "Von der Standorterfassung über Multi-Site-Konfiguration und gemanagtes Remote-Monitoring bis zur nahtlosen ERP-Integration.",
      servicesCta: "Alle Services ansehen",
      serviceItems: [
        {
          title: "MaaS & Remote-Betrieb",
          tag: "MaaS-Fähigkeit",
          summary:
            "Eigenständige Fernüberwachung oder direkte Einbindung in Instandhaltung und Einsatzplanung.",
        },
        {
          title: "Giga AI & Assistierte Intelligenz",
          tag: "Enterprise AI",
          summary:
            "Private Wissensabfrage und Echtzeit-Sprachtriage unter 500 ms, strikt verankert in geprüften SOPs.",
        },
        {
          title: "Enterprise Core & Integration",
          tag: "Einheitlicher Kern",
          summary:
            "Konfigurierbare Branchenpakete mit sauberer Synchronisation zu führenden Konzernsystemen.",
        },
        {
          title: "Instandhaltung & Frontline Mobile",
          tag: "Werk & Feld",
          summary:
            "Präventive Pläne, Sicherheitsfreigaben, LOTO-Kontrollen, QR-Störungsmeldung und mobile Workflows.",
        },
        {
          title: "Lagerbestand, MRP & Auftragsabwicklung",
          tag: "Supply Chain",
          summary:
            "Echtzeit-ATP-Reservierungen, Umlagerungen, Produktionsplanung und verifizierte Auslieferung.",
        },
        {
          title: "Sicherheit, Compliance & Nachweis",
          tag: "Governance",
          summary:
            "SPEED-Chemiesicherheitsprüfungen, Geofencing-Kontrollen, E-Signaturen und fälschungssichere Audit-Logs.",
        },
      ],
      industriesEyebrow: "Branchenlösungen",
      industriesHeadline:
        "Gezielt konfiguriert für industrielle Standorte und kritische Sektoren.",
      industriesSummary:
        "Fertigung, Agrarwirtschaft, Versorgungswirtschaft, Logistik, Einzelhandel und Life Sciences auf einem einheitlichen Enterprise-Kern.",
      industriesCta: "Alle Branchen ansehen",
      industryItems: [
        { title: "Diskrete & Prozessfertigung", tag: "Flaggschiff-Paket" },
        { title: "Präzisionslandwirtschaft & Agri-Tech", tag: "Verteilte Flächen" },
        { title: "E-Commerce & Filialhandel", tag: "Filial- & Lagerbetrieb" },
        { title: "Transport, Flotte & Kühlkette", tag: "Flotte & Depots" },
        { title: "Energie & Verteilte Versorger", tag: "Netz & MaaS" },
        { title: "Pharma & Life Sciences", tag: "SPEED & Qualität" },
      ],
    },
  },
  ticker: [
    "Monitoring-as-a-Service (MaaS) · Kontinuierliche Anlagentransparenz & SLA-Einsatzsteuerung",
    "GigaOps Betriebsplattform · Instandhaltung, Personal, Bestand & MRP",
    "Frontline Mobile App · Belastbare Online- & Offline-Ausführung im Feld",
    "SPEED Prozesssicherheit · Frühes Route-Hazard-Screening für Life Sciences",
    "Giga AI · SOP-verankerte Sprachassistenz & Störungstriage unter 500 ms",
    "Enterprise Integration · Synchronisierte Multi-Site-Governance · 99,99 % SLA",
  ],
  clients: {
    ariaLabel: "Globale Industriestandards in den USA, Japan und China",
    eyebrow: "Globale Industriepraxis · USA · Japan · China",
    headline: "Gebaut für internationale Industrie- und Konzernstandards.",
    subcopy:
      "Zuverlässige Architekturen für hochverfügbare Produktion, Energienetze und werksübergreifende Industriekorridore.",
    regions: {
      "United States": "Vereinigte Staaten",
      Japan: "Japan",
      China: "China",
    },
  },
  footer: {
    eyebrow: "Gigasys Technologies",
    headline:
      "Operative Transparenz, MaaS-Telemetrie und vernetzte Enterprise-Bereitstellung.",
    description:
      "Skalierbares Anlagenmonitoring, mobile Ausführung, Prozesssicherheit und einheitliche Betriebssoftware für globale Standorte.",
    cta: "Executive Briefing vereinbaren",
    brandName: "Gigasys Technologies",
    usEntity: "Vereinigte Staaten — Gigasys Technologies Inc",
    usAddress: "8 The Green, Suite B, Dover, DE 19901, USA",
    inEntity: "Indien — Gigasys Technologies Pvt Ltd",
    inAddress:
      "103, New Mark House, Patrika Nagar, HITEC City, Hyderabad, Telangana 500081, India",
    followUs: "Folgen Sie uns",
    columns: [
      {
        heading: "Plattform & Produkte",
        links: [
          "GigaOps Betriebsplattform",
          "MaaS Remote-Monitoring",
          "Frontline Mobile App",
          "SPEED Prozesssicherheit",
          "Giga AI & Digital-Suite",
        ],
      },
      {
        heading: "Fähigkeiten & Branchen",
        links: [
          "Monitoring-as-a-Service (MaaS)",
          "Enterprise Core & Konnektoren",
          "Instandhaltung & Mobilbetrieb",
          "Smarte Fertigung",
          "Life Sciences & Pharma",
        ],
      },
      {
        heading: "Unternehmen",
        links: ["Über Gigasys", "Lösungen", "Blog", "Karriere", "Kontakt"],
      },
    ],
    copyright:
      "Gigasys Technologies Inc · Gigasys Technologies Pvt Ltd. Alle Rechte vorbehalten.",
    slaBadge: "99,99 % Verfügbarkeits-SLA",
    securityBadge: "Enterprise Security & Governance",
  },
  heroControls: {
    pauseHero: "Hero-Video pausieren",
    playHero: "Hero-Video abspielen",
    pauseAmbient: "Hintergrundvideo pausieren",
    playAmbient: "Hintergrundvideo abspielen",
    selectMandate: "Thema auswählen",
  },
  home: {
    topStrip:
      "GigaOps-Plattform · MaaS-Monitoring · Frontline Mobile · Enterprise Integration",
    heroCtaPrimary: "GigaOps & Produkte entdecken",
    heroCtaSecondary: "Beratung & MaaS ansehen",
    chapterNav: {
      maas: "MaaS-Monitoring",
      core: "Betriebskern",
      mobile: "Wartung & Mobil",
      industries: "Branchenlösungen",
      safetyAi: "SPEED & Giga AI",
      scrollToExplore: "Zum Entdecken scrollen",
    },
    mandate: {
      eyebrow: "Unser Betriebsleitbild",
      quote:
        "„Einmal sauber konfigurieren. Zwingen Sie kein Werk, kein Team und kein Depot, für eine gemeinsame Aufgabe vier getrennte Tools zu nutzen.“",
      attribution: "— Gigasys Technologies · Dover & Hyderabad",
      headlineLines: [
        "Echtzeit-Monitoring und",
        "operative Disziplin für",
        "essenzielle Unternehmen.",
      ],
      body: "Gigasys Technologies liefert Monitoring-as-a-Service (MaaS), die Betriebsplattform GigaOps, offline-fähige mobile Ausführung sowie SPEED-Prozesssicherheit in den USA und Indien – sauber verbunden mit bestehenden Kernsystemen bei voller operativer Transparenz.",
      stats: [
        { value: "MaaS 24/7", label: "Zustandsüberwachung aus der Ferne" },
        { value: "99,99 %", label: "Plattform-Verfügbarkeits-SLA" },
        { value: "Offline-bereit", label: "Feldmobilität & E-Abnahme" },
        { value: "USA · Indien", label: "Lieferzentren Dover & Hyderabad" },
      ],
    },
    stickySectionSubtitle:
      "Messbarer operativer Mehrwert durch MaaS-Fernüberwachung, Anlagenzuverlässigkeit, mobile Workflows und Systemintegration.",
    stickyInspectCta: "Fähigkeit prüfen",
    heroPhrases: [
      {
        eyebrow: "Monitoring-as-a-Service (MaaS)",
        headline: ["Lückenlose Telemetrie.", "Verlässliche Reaktion vor Ort."],
        descriptor:
          "Hardware-agnostische Anlagenüberwachung eigenständig einsetzen oder direkt mit Wartungsdisposition, Ersatzteilverfügbarkeit und SLA-Eskalation verknüpfen.",
      },
      {
        eyebrow: "GigaOps Betriebsplattform",
        headline: ["Ein einheitlicher Datensatz", "für Werke und Flotten."],
        descriptor:
          "Gigasys Technologies vereint Instandhaltung, Schichtplanung, Bestandsführung, Fertigung, Prozesssicherheit und Finanzen auf einer konfigurierbaren Plattform.",
      },
      {
        eyebrow: "Frontline Mobile & Angewandte KI",
        headline: ["Gebaut für die Teams", "direkt an der Anlage."],
        descriptor:
          "Online- und Offline-Ausführung, SOP-gestützte KI-Assistenz und digitale Vier-Augen-Abnahme sorgen für revisionssichere Verantwortlichkeit.",
      },
    ],
    videoChapters: [
      {
        chapterCode: "MaaS-Monitoring",
        domainLabel: "Monitoring-as-a-Service (MaaS)",
        headline: ["Laufende Telemetrie.", "Präzise Ursachenanalyse."],
        summary:
          "Überwachen Sie Anlagenzustand, Versorgungstechnik und Kühlketten ohne Eingriff in lokale Sicherheitssteuerungen. Korrelierte Anomalien fließen direkt in Techniker-Warteschlangen.",
        metrics: [
          {
            value: "Store & Forward",
            label: "Ausfallsichere Zwischenspeicherung bei Netzunterbrechung",
          },
          {
            value: "24/7 ROC",
            label: "Unterscheidet präzise zwischen Anlagenschaden und Verbindungsabbruch",
          },
        ],
        ctaLabel: "MaaS-Funktionen entdecken",
      },
      {
        chapterCode: "Betriebskern",
        domainLabel: "GigaOps-Plattform & Enterprise Integration",
        headline: ["Ausführung vereinheitlichen.", "Hauptbücher synchron halten."],
        summary:
          "Bieten Sie verteilten Werken und Depots eine gemeinsame Plattform für Instandhaltung, Lager und Einsatzplanung – sauber angebunden an bestehende ERP-Systeme.",
        metrics: [
          {
            value: "Ein Datensatz",
            label: "Anlagen, Personal, Teile und Kosten pro Auftrag verknüpft",
          },
          {
            value: "99,99 % SLA",
            label: "Hochverfügbare Enterprise-Cloud mit strikter Mandantentrennung",
          },
        ],
        ctaLabel: "Enterprise Core ansehen",
      },
      {
        chapterCode: "Feldausführung",
        domainLabel: "Instandhaltung, EAM & Frontline Mobile",
        headline: ["Keine Papierbrüche zwischen", "Alarm und Wiederanlauf."],
        summary:
          "Rüsten Sie Techniker mit geführten Rundgängen, Freigabe-Gates, QR-Teileentnahme und Vier-Augen-Abnahmen aus – voll funktionsfähig auch in Funklöchern.",
        metrics: [
          {
            value: "Offline-bereit",
            label: "Zuverlässige lokale Ausführung mit verifizierter Server-Bestätigung",
          },
          {
            value: "Vier-Augen-Prinzip",
            label: "Digitale Abschlussfotos, Messwerte und Vorgesetzten-Freigabe",
          },
        ],
        ctaLabel: "Frontline Mobile entdecken",
      },
      {
        chapterCode: "Branchenlösungen",
        domainLabel: "Maßgeschneiderte Branchenpakete",
        headline: ["Branchenspezifisch konfiguriert.", "Werksübergreifend standardisiert."],
        summary:
          "Passen Sie Anlagenstrukturen, Qualitätsfreigaben und Planungsregeln für Fertigung, Agrarflotten, Pharmalabore und Logistik ohne Software-Wildwuchs an.",
        metrics: [
          {
            value: "Schneller Rollout",
            label: "Neue Standorte per Metadatenkonfiguration schnell in Betrieb nehmen",
          },
          {
            value: "Multi-Site-Steuerung",
            label: "Einheitliche Kennzahlen und lückenlose Audit-Trails weltweit",
          },
        ],
        ctaLabel: "Branchenlösungen entdecken",
      },
      {
        chapterCode: "Sicherheit & KI",
        domainLabel: "SPEED Prozesssicherheit & Giga AI",
        headline: ["Frühe Gefährdungsprüfung", "und fundierte KI-Assistenz."],
        summary:
          "SPEED bewertet thermische Syntheserisiken vor dem Scale-up, während KI-Sprachassistenten geprüfte Prozeduren unter menschlicher Aufsicht in Echtzeit bereitstellen.",
        metrics: [
          {
            value: "SPEED Sicherheit",
            label: "Energetische und thermische Risikobewertung am Labortisch",
          },
          {
            value: "< 500 ms",
            label: "Echtzeit-Sprachstreaming verankert in freigegebenen SOPs",
          },
        ],
        ctaLabel: "Sicherheit & KI entdecken",
      },
    ],
    stickyPractices: [
      {
        code: "MaaS-Monitoring",
        pillar: "Monitoring-as-a-Service",
        headline:
          "Verwandeln Sie laufende Anlagensignale in schnellere Störungsbehebung und höhere Laufzeit.",
        description:
          "Verbinden Sie Industriesensoren, Zähler und Gateways werksübergreifend. Unsere MaaS-Schicht filtert Fehlalarme, trennt Netzstörungen von Maschinendefekten und eskaliert gemäß SLA.",
        deliverables: [
          "Nur-Lese-Datenerfassung am Edge mit Store-and-Forward",
          "Regeln für Dauer, Änderungsrate & Mehrsignalkorrelation",
          "Ereignisbündelung gegen Alarmfluten",
          "Multi-Site-SLA-Überwachung & automatischer Einsatz",
        ],
        impactMetric: "MaaS 24/7",
        impactLabel: "Eigenständig oder nativ mit GigaOps Instandhaltung verknüpft",
      },
      {
        code: "Betriebskern",
        pillar: "GigaOps Unified Core",
        headline:
          "Ein gemeinsamer Arbeitsbereich für Instandhaltung, Personal, Lager und Finanzen.",
        description:
          "Ersetzen Sie verstreute Tabellen und Insellösungen durch ein gesteuertes System. Jede Prüfung, Teilebuchung, Arbeitszeit und Rechnung bleibt eindeutig rückverfolgbar.",
        deliverables: [
          "Präventive Instandhaltung, LOTO-Freigaben & Kalibrierung",
          "Qualifikationsgeprüfte Einsatzplanung & Geofence-Zeiterfassung",
          "Echtzeit-ATP-Bestand, Reservierungen & permanente Inventur",
          "Bidirektionale Synchronisation mit Konzern-ERP & Lohnbuchhaltung",
        ],
        impactMetric: "Ein Kern",
        impactLabel: "Je Standort konfigurierbar bei gewahrter Konzern-Governance",
      },
      {
        code: "Frontline Mobile",
        pillar: "Offline-Teamausführung",
        headline:
          "Praxisnahe mobile Workflows für Techniker und Anlagenfahrer direkt vor Ort.",
        description:
          "Teams scannen Anlagencodes, arbeiten Checklisten ab, entnehmen Ersatzteile und erfassen E-Signaturen auf Smartphone oder Tablet – selbst tief im Untergeschoss.",
        deliverables: [
          "QR-Störungsmeldung & Barcode-Anlagenidentifikation",
          "Qualifikations- & Sicherheitsprüfung vor Arbeitsbeginn",
          "Vorher/Nachher-Fotos, Zählerstände & digitale Rückgabe",
          "Deterministische lokale Warteschlange mit Empfangsbestätigung",
        ],
        impactMetric: "Offline-bereit",
        impactLabel: "Unterbrechungsfreier Betrieb in Funklöchern und Außenanlagen",
      },
      {
        code: "Sicherheit & KI",
        pillar: "SPEED & Giga AI",
        headline:
          "Synthesegefahren früh abfangen und den Live-Betrieb mit geprüfter KI unterstützen.",
        description:
          "Laborteams bewerten Reaktionsrisiken vor Chargenentscheidungen, während Giga AI in unter 500 ms verifizierte Handlungsanweisungen per Sprache liefert.",
        deliverables: [
          "SPEED Thermische & energetische Risikoklassifizierung",
          "Streaming-Sprach- & Telefonagenten unter 500 ms",
          "Live-Flüstermodus für Teamleiter & vollständige Transkripte",
          "GigaCommerce, GigaCRM & TextFly Enterprise-Erweiterungen",
        ],
        impactMetric: "Geprüfter Wert",
        impactLabel: "Schnellere Triage, sicherere Chemie und volle menschliche Kontrolle",
      },
    ],
    blueprintsSection: {
      eyebrow: "Lösungsblaupausen",
      headlineLines: ["Bewährte operative Pfade", "vom Alarm bis zum Hauptbuch."],
      cta: "Alle operativen Workflows",
      dispatches: [
        {
          code: "MaaS-Monitoring",
          title:
            "Maschinenzustand präzise von Netzwerkunterbrechungen in Werken trennen",
          summary:
            "Wie korrelierte Zustandsregeln Ersatzteile reservieren und qualifizierte Techniker entsenden, bevor kleine Abweichungen zum Stillstand führen.",
          metric: "Telemetrie → Triage → Maßnahme",
        },
        {
          code: "Frontline Mobile",
          title:
            "Inspektionsrundgänge, Materialentnahmen & verifizierte Abnahmen in einer App",
          summary:
            "Ersetzen Sie Laufzettel und Chat-Nachrichten durch Barcode-Scans, Qualifikationsprüfungen, Fotonachweise und formale E-Signaturen.",
          metric: "Online- & Offline-Ausführung",
        },
        {
          code: "Fertigung & Supply",
          title:
            "Kundenversprechen direkt mit realer Anlagen- & Zuschnittkapazität abgleichen",
          summary:
            "Vereinen Sie Echtzeit-Materialverfügbarkeit, Maschinenbelegung, Qualitätssperren und Lieferbelege in einem transparenten Ablauf.",
          metric: "Auftrag → Produktion → Lieferung",
        },
        {
          code: "Verteilte Standorte",
          title:
            "Saisonale Agrarflotten und Pumpstationen planmäßig einsatzbereit halten",
          summary:
            "Koordinieren Sie Wartungsstunden, Gerätekalibrierung und regionale Ersatzteillager über räumlich getrennte Flächen hinweg.",
          metric: "Standortübergreifende Zuverlässigkeit",
        },
      ],
    },
  },
  productsPage: {
    hero: {
      eyebrow: "MaaS-Monitoring & Enterprise-Plattform",
      headline: ["Kontinuierlich überwachen.", "Messbare Laufzeit liefern."],
      subtitle:
        "Gigasys Technologies verbindet hardware-agnostisches Monitoring-as-a-Service (MaaS), einheitliches Betriebsmanagement, offline-fähige mobile Workflows und Prozesssicherheit auf einer Enterprise-Basis.",
      ctaLabel: "Produktdemo anfragen",
      stats: [
        {
          value: "MaaS 24/7",
          label: "Eigenständige oder direkt an Wartung gekoppelte Überwachung",
        },
        {
          value: "Offline-bereit",
          label: "Verlässliche mobile Ausführung selbst ohne Netzabdeckung",
        },
      ],
    },
    portfolioSection: {
      eyebrow: "Produktarchitektur-Portfolio",
      headline: [
        "Systeme gebaut für Betrieb,",
        "Telemetrie und Team-Geschwindigkeit.",
      ],
    },
    products: {
      maas: {
        tag: "Flaggschiff-Lösung",
        name: "Monitoring-as-a-Service (MaaS)",
        headline:
          "Durchgehende Anlagentransparenz, präzise Diagnose und garantierte SLA-Reaktionszeiten.",
        summary:
          "Setzen Sie MaaS eigenständig an verteilten Anlagen ein oder koppeln Sie es nativ an die Instandhaltung in GigaOps – Verbindungsabbrüche werden sauber von Störungen getrennt.",
        highlights: [
          "Eigenständige Telemetrie oder workflowgestützte Disposition",
          "Lokale Store-and-Forward Edge-Zwischenspeicherung",
          "Mehrsignalregeln gegen unnötige Alarmfluten",
          "24/7-Portfolioübersicht & SLA-Reaktionsuhren",
        ],
        ctaLabel: "MaaS-Funktionen prüfen",
      },
      gigaops: {
        tag: "Betriebsplattform",
        name: "GigaOps",
        headline:
          "Eine gemeinsame Betriebsbasis für Anlagen, Teams, Lagerbestand und Finanzen.",
        summary:
          "Führen Sie Instandhaltung, Schichtplanung, Ersatzteilsteuerung, Produktionspläne, Sicherheit und Buchhaltung zusammen – sauber zugeschnitten auf jedes Werk.",
        highlights: [
          "Anlagenwartung, Arbeitserlaubnisse & Kalibrierung",
          "Qualifikationsgeprüfte Schichtplanung & Zeiterfassung",
          "Echtzeit-ATP-Verfügbarkeit & Lagerplatzverfolgung",
          "Strukturierte Konnektoren zu Konzern-Finanzsystemen",
        ],
        ctaLabel: "Architektur & Integration ansehen",
      },
      mobile: {
        tag: "Frontline Mobile",
        name: "GigaOps Frontline App",
        headline:
          "Online- und Offline-Workflows speziell für Techniker direkt in der Werkshalle.",
        summary:
          "Befähigen Sie Wartungsteams, Fahrer und Lagerpersonal direkt am Einsatzort. Online-Daten bestätigen sofort; Offline-Eingaben synchronisieren verlustfrei nach Wiederverbindung.",
        highlights: [
          "Geführte Inspektionsrundgänge & Arbeitsauftragsausführung",
          "Zertifikatsprüfung & digitale LOTO-Sicherheitsfreigaben",
          "QR-/Barcode-Prüfung an Maschinen und Lagerfächern",
          "Ausfallsichere Offline-Synchronisation mit klarem Status",
        ],
        ctaLabel: "Mobile Workflows ansehen",
      },
      speed: {
        tag: "Prozesssicherheit",
        name: "SPEED",
        headline:
          "Thermische und energetische Reaktionsrisiken schon vor der Pilotierung bewerten.",
        summary:
          "Geben Sie F&E-Teams in Pharma und Spezialchemie ein strukturiertes Gefährdungs-Screening mit direkter Rückverfolgbarkeit in die GMP-Qualitätssicherung.",
        highlights: [
          "Frühes Desk-Screening für Syntheserouten",
          "Berechnung von Reaktionswärme & Sauerstoffbilanz",
          "Lückenlose Verknüpfung zu Labor- und Betriebsdaten",
          "Revisionssichere, manipuliersichere Dossier-Erstellung",
        ],
        ctaLabel: "Life Sciences entdecken",
      },
      gigaai: {
        tag: "Assistierte KI",
        name: "Giga AI & Sprachagenten",
        headline:
          "SOP-gestützte Sprach- und Prozessassistenz unter 500 ms mit menschlicher Aufsicht.",
        summary:
          "Natürliche Sprachassistenten auf Basis freigegebener Handbücher und Bestandsdaten – inklusive Live-Flüstercoaching und sofortiger Übergabe an Fachpersonal.",
        highlights: [
          "Echtzeit-Sprachassistenz mit unter 500 ms Latenz",
          "Nahtlose Anbindung an Enterprise-Telefonie (PBX)",
          "Live-Mithören & lückenlose Gesprächsprotokolle",
          "Menschliche Freigabepflicht vor kritischen Systemeingriffen",
        ],
        ctaLabel: "AI Engineering entdecken",
      },
      commerce: {
        tag: "Enterprise Suite",
        name: "GigaCommerce, CRM & TextFly",
        headline:
          "Integrierte B2B-Bestellungen, Vertriebspipelines und nachvollziehbare Kundenkommunikation.",
        summary:
          "Verbinden Sie den Vertrieb mit der realen Werkskapazität – für Stück- und Maßzuschnitt-Aufträge (GigaCommerce), Kundenführung (GigaCRM) und Omnichannel-Messaging (TextFly).",
        highlights: [
          "Echtzeitbestand & maßgenaue Zuschnittabwicklung",
          "Strukturierte B2B-Pipeline & Stakeholder-Übersicht",
          "Revisionssichere Multi-Channel-Kommunikation",
          "Direkte Übergabe an Faktura und Zustellnachweis (POD)",
        ],
        ctaLabel: "Begleit-Suite besprechen",
      },
    },
    maasChapter: {
      chapterCode: "Monitoring-as-a-Service",
      domainLabel: "Remote-Anlagenintelligenz & Edge-Telemetrie",
      headline: ["Jede kritische Anlage im Blick.", "Einsatz nur bei echtem Bedarf."],
      summary:
        "Gigasys MaaS arbeitet eigenständig über verteilte Bestände hinweg oder direkt integriert in Ihre Instandhaltung – mit verschlüsselter Edge-Pufferung, Dauerregeln und 24/7-Leitwarte.",
      metrics: [
        {
          value: "Store & Forward",
          label: "Verschlüsselte lokale Edge-Pufferung über WAN-Ausfälle hinweg",
        },
        {
          value: "Eigenständig / Verknüpft",
          label: "Als reines Monitoring-Portal oder zur automatischen Auftragsdisposition",
        },
      ],
      ctaLabel: "MaaS-Servicepraxis prüfen",
    },
    maasSection: {
      eyebrow: "MaaS-Funktionsarchitektur",
      headline: ["Zustandsintelligenz gebaut für", "verteilte Anlagenparks."],
      subcopy:
        "Lokale Sicherheitssteuerungen behalten jederzeit die volle Autonomie, während Remote-Ingenieure flottenweite Transparenz und verlässliche SLA-Steuerung erhalten.",
      capabilities: [
        {
          pillar: "Edge & Erfassung",
          title: "Hardware-agnostische Telemetrie & Store-and-Forward",
          description:
            "Rückwirkungsfreie Lese-Adapter erfassen Maschinensignale über Werksnetze und Außenstationen und puffern Verbindungsabbrüche lokal ohne Datenverlust.",
          specs: [
            "Rückwirkungsfreie Erfassung gängiger Industrieprotokolle",
            "Verschlüsselte Pufferung & Out-of-Order-Wiederholung",
            "Klare Trennung von Verbindungsaktualität & Maschinengesundheit",
            "Laufende Eigendiagnose aller Gateways und Sensoren",
          ],
        },
        {
          pillar: "Anomalie & Triage",
          title: "Mehrsignalregeln & Vorfallskorrelation",
          description:
            "Bewertet Haltedauern, Totzonen und Mehrpunkt-Trends fortlaufend ohne Beeinflussung lokaler Schutzverriegelungen und bündelt Folgemeldungen zu klaren Vorfällen.",
          specs: [
            "Regeln für Haltedauer, Schwellwerte & Änderungsraten",
            "Ursachenbündelung über mehrere Messpunkte hinweg",
            "Abklingzeiten zur Vermeidung wiederholter Alarmwellen",
            "Versionierte Regelhistorie & Auslöse-Schnappschüsse",
          ],
        },
        {
          pillar: "Remote Operations Center",
          title: "Portfolio-Übersicht & SLA-Governance",
          description:
            "Überwachen Sie mehrere Standorte und Regionen mit strenger Mandantentrennung, Bestätigungsfristen, Schichtprotokollen und automatischer Wartungsübergabe.",
          specs: [
            "Portfolio-Dashboards sortiert nach Anlagenkritikalität",
            "Rollenbasierte Zugriffskontrolle je Standort & Bereich",
            "Vertragliche SLA-Reaktionsuhren & Eskalationsregeln",
            "Automatisierte Auftragsgenerierung bei verifizierten Störungen",
          ],
        },
      ],
    },
    mobileChapter: {
      chapterCode: "Frontline Mobile",
      domainLabel: "Online- & Offline-Ausführung direkt am Einsatzort",
      headline: ["Mobile Ausführung gebaut für", "Werkshallen ohne Empfang."],
      summary:
        "Techniker, Bediener und Lageristen erledigen Rundgänge, Reparaturen, Materialentnahmen und E-Signaturen auf dem Mobilgerät. Offline-Entwürfe synchronisieren deterministisch nach Netzrückkehr.",
      metrics: [
        {
          value: "Volle Rückverfolgbarkeit",
          label: "Rundgänge, Aufträge, Zeiterfassung, Lager, Zähler & Abnahme",
        },
        {
          value: "Deterministische Synchronisation",
          label: "Klare Server-Quittungen über alle Verbindungsabbrüche hinweg",
        },
      ],
      ctaLabel: "Frontline-Mobile-Demo anfordern",
    },
    mobileSection: {
      eyebrow: "Frontline-Mobilitätsfunktionen",
      headline: "Essenzielle Feld-Workflows für höchste Betriebssicherheit.",
      ctaLabel: "Instandhaltung & Mobilpraxis prüfen",
      journeys: [
        {
          step: "Inspektionen",
          title: "Bediener-Rundgänge",
          detail: "Sichtprüfungen und Zählerwerte direkt an der Anlagenakte erfassen.",
          outcome: "Abweichungen erzeugen automatisch eine zugewiesene Folgeaufgabe.",
        },
        {
          step: "Ausführung",
          title: "Arbeitsaufträge",
          detail: "Reparaturen geführt mit Prüfschritten, Freigaben und Teileliste abarbeiten.",
          outcome: "Arbeitsanweisungen, Teile und Abnahmen bleiben fest verknüpft.",
        },
        {
          step: "Disposition",
          title: "Techniker-Warteschlangen",
          detail: "Priorisierte Tagesaufgaben schichtübergreifend mobil auf einen Blick.",
          outcome: "Vermeidet Übergabelücken und doppelte Einsatzplanungen.",
        },
        {
          step: "Zeiterfassung",
          title: "Geofence-Standortstempel",
          detail: "Verifizierte Arbeitsstunden direkt auf Mitarbeiter, Auftrag und Standort buchen.",
          outcome: "Exakte Auftragsnachkalkulation und prüffeste Lohnbasis im Alltag.",
        },
        {
          step: "Compliance",
          title: "Qualifikations-Gates",
          detail: "Prüft Sicherheitszertifikate automatisch vor Freigabe geschützter Arbeiten.",
          outcome: "Verhindert unbefugte Einsätze an Hochspannung oder engen Räumen.",
        },
        {
          step: "Material",
          title: "Lagerausgabe & Rückgabe",
          detail: "Ersatzteile direkt am Lagerregal auf laufende Aufträge buchen und zurückgeben.",
          outcome: "Hält Bestände exakt und vermeidet Suchzeiten im Magazin.",
        },
        {
          step: "Identität",
          title: "Barcode- & QR-Prüfung",
          detail: "Maschinen-Tags und Lagerplätze scannen oder Defekte per QR melden.",
          outcome: "Bestätigt jederzeit zweifelsfrei die richtige Komponente.",
        },
        {
          step: "Zustand",
          title: "Zählerstandserfassung",
          detail: "Betriebsstunden, Temperaturen und Zählerstände beim Rundgang festhalten.",
          outcome: "Steuert nutzungsbasierte Wartung vor dem Komponentenausfall.",
        },
        {
          step: "Nachweis",
          title: "Abschlussdokumentation",
          detail: "Vorher-/Nachher-Fotos sowie Freigabemesswerte direkt am Auftrag speichern.",
          outcome: "Revisionsfeste Qualitätsbelege wandern direkt in die Anlagenakte.",
        },
        {
          step: "Governance",
          title: "Digitale E-Signatur-Rückgabe",
          detail: "Formale Unterschriften von Vorgesetztem und Bediener auf dem Gerät erfassen.",
          outcome: "Bestätigt sichere Wiederinbetriebnahme vor dem Produktionsstart.",
        },
        {
          step: "Triage",
          title: "Sofort-Störungsmeldung",
          detail: "Beobachtete Mängel binnen Sekunden in verfolgte Korrekturaufträge wandeln.",
          outcome: "Leitet Werkstattprobleme ohne Umweg in die offizielle Planung.",
        },
        {
          step: "Belastbarkeit",
          title: "Verlustfreie Offline-Synchronisation",
          detail: "Rundgänge, Fotos und Materialbuchungen auch ohne WLAN oder LTE erfassen.",
          outcome: "Sichere lokale Warteschlange mit Bestätigung bei Wiederverbindung.",
        },
      ],
    },
    speedChapter: {
      chapterCode: "SPEED Sicherheit",
      domainLabel: "Pharmazeutische Synthese & Route-Hazard-Screening",
      headline: ["Chemische Risiken erkennen,", "bevor das Scale-up startet."],
      summary:
        "SPEED bringt strukturierte Bewertungen für Thermik, Stöchiometrie und Reaktionskritikalität auf dieselbe Enterprise-Basis wie spätere GMP-Kalibrierungen und QA-Freigaben.",
      metrics: [
        {
          value: "Vor-Pilot-Gate",
          label: "Reaktionsgefahren erkennen, solange Syntheserouten noch flexibel sind",
        },
        {
          value: "Einheitliche Akte",
          label: "Saubere Rückverfolgbarkeit bis in Labor- und Betriebschargen",
        },
      ],
      ctaLabel: "Pharma & Sicherheit entdecken",
    },
  },
  servicesPage: {
    hero: {
      eyebrow: "Beratung, Implementierung & Managed MaaS",
      headline: ["MaaS-Telemetrie und Kernbetrieb", "für nachhaltige Verfügbarkeit."],
      subtitle:
        "Gigasys Technologies kombiniert Monitoring-as-a-Service (MaaS), offline-fähige mobile Ausführung und verlässliche ERP-Integration für schnelle Standort-Ergebnisse.",
      ctaLabel: "Beratungsgespräch buchen",
      stats: [
        { value: "MaaS 24/7", label: "Anlagenfernüberwachung & SLA-Reaktion" },
        { value: "99,99 %", label: "Ziel-Verfügbarkeit mit strikter Mandantentrennung" },
      ],
    },
    directory: {
      eyebrow: "Service-Praxisverzeichnis",
      headline: ["Fähigkeiten nahtlos verzahnt", "vom Sensor bis zum Kernsystem."],
      benchmarkLabel: "Plattform-Benchmark",
      inspectLabel: "Prüfen",
    },
    showcaseChapter: {
      chapterCode: "Self-Service-Konnektivität",
      domainLabel: "Kontrollierte Enterprise-Integration",
      headline: ["Vertraute Systeme einbinden.", "Hoheit im Haus behalten."],
      summary:
        "Unser Connector Hub verknüpft APIs, Dateiaustausch, Webhooks und lokale Werksagenten mit wiederholbaren Mapping-Flows – Aufträge, Lagerbewegungen und Rechnungen bleiben ohne Doppelerfassung synchron.",
      metrics: [
        {
          value: "Metadaten-gesteuert",
          label: "Standortregeln lassen sich sauber per Konfiguration weiterentwickeln",
        },
        {
          value: "Audit-Replay",
          label: "Jede ein- und ausgehende Nachricht protokolliert mit Fehlerwiederholung",
        },
      ],
      ctaLabel: "End-to-End-Workflows ansehen",
    },
    methodology: {
      eyebrow: "Einführungsmethodik",
      headline: "Vom Standort-Walkthrough bis zum produktiven Echtbetrieb.",
      phasePrefix: "Phase",
      stages: [
        {
          step: "01",
          title: "Operative Standortanalyse",
          detail:
            "Erfassung laufender Arbeitsaufträge, Schichtpläne, Ersatzteillager und Finanzsysteme – klare Entscheidung, was konsolidiert und was integriert wird.",
        },
        {
          step: "02",
          title: "Standort- & Branchenkonfiguration",
          detail:
            "Aufbau von Werksstrukturen, Qualifikations-Gates, Freigabewegen und Metadatenregeln auf einer gemeinsamen Plattform.",
        },
        {
          step: "03",
          title: "System- & Edge-Telemetrie-Sync",
          detail:
            "Anbindung von Self-Service-Konnektoren und schreibgeschützten MaaS-Kollektoren inklusive Edge-Pufferung und Replay-Journalen.",
        },
        {
          step: "04",
          title: "Messbarer Go-Live vor Ort",
          detail:
            "Ausstattung von Schichtleitern und Technikern mit Offline-Workflows, Vier-Augen-Abnahme und 99,99 % Betriebskontinuität.",
        },
      ],
    },
    detail: {
      backLink: "Zurück zu allen Services",
      scopeEyebrow: "Leistungsumfang",
      scopeHeadline: "Klar konfiguriert für messbare Laufzeit.",
      governanceHeading: "Governance-Garantien",
      capabilitiesEyebrow: "Gelieferte Fähigkeiten",
      capabilitiesHeadline: "Was dieses Paket konkret vor Ort umsetzt.",
      activationEyebrow: "Aktivierungspfad",
      activationHeadline: "Strukturierter Rollout.",
      discussCtaTemplate: "Gespräch zu {name}",
      scheduleCtaTemplate: "Walkthrough für {name} vereinbaren",
    },
    items: {
      "ai-cognitive-engineering": {
        code: "Giga AI",
        title: "Angewandte KI & Assistierte Intelligenz",
        shortTitle: "Angewandte KI",
        heroHeadline: ["Geprüfte Intelligenz,", "verankert in Ihren Werksakten."],
        heroSubtitle:
          "Echtzeit-Sprachagenten, SOP-Assistenz und geführte Störungstriage direkt auf Ihren Betriebsdaten – mit menschlicher Freigabe bei jedem entscheidenden Schritt.",
        overview:
          "Beliebige Chatbots erfinden Fakten oder schreiben ungeprüft Bestandsdaten. Gigasys Technologies setzt KI gezielt innerhalb definierter Grenzen ein – basierend ausschließlich auf freigegebenen technischen Unterlagen.",
        architecturalApproach:
          "Giga AI verknüpft Unternehmenstelefonie, Handbücher und freigegebene Tool-Aufrufe unter 500 ms mit Live-Aufsicht für Vorgesetzte und sofortiger Eskalation an Experten.",
        slaHighlight: "< 500 ms",
        slaLabel: "Natürliche Sprachsynthese & Abruflatenz für den Leitstand-Alltag",
        engagementPhases: [
          {
            phase: "Phase 1: Wissens- & Rechteabgrenzung",
            duration: "Analyse",
            summary:
              "Erfassung freigegebener SOPs, Teilekataloge und strikter Trennung zwischen Lesezugriff und Freigabeaktionen.",
          },
          {
            phase: "Phase 2: Sprach- & Tool-Anbindung",
            duration: "Konfiguration",
            summary:
              "Einrichtung von Telefonübergaben, Störungsklassifizierung und Transkript-Monitoring im isolierten Mandanten.",
          },
          {
            phase: "Phase 3: Kontrollierter Produktivbetrieb",
            duration: "Betrieb",
            summary:
              "Laufende Qualitätsprüfung, Eskalations-SLAs und lückenlose Protokollierung aller genutzten Quellen.",
          },
        ],
        capabilities: [
          {
            name: "Sprachagenten unter 500 ms",
            detail:
              "Natürliche Dialoge für Bestandsabfragen, Terminverschiebungen und Störungsmeldungen.",
          },
          {
            name: "Verankertes Unternehmenswissen",
            detail:
              "Antworten strikt gestützt auf eigene Konstruktionshandbücher, Wartungshistorien und SOPs.",
          },
          {
            name: "Flüstermodus & Übernahme durch Vorgesetzte",
            detail:
              "Echtzeit-Transkripte, diskrete Anleitung im Hintergrund und reibungslose Übergabe.",
          },
          {
            name: "Menschliche Freigabe-Gates",
            detail:
              "KI bereitet Anträge und Klassifizierungen vor – autorisiertes Personal gibt Anlagenänderungen frei.",
          },
        ],
        governanceStandards: [
          "Keine unbeaufsichtigten KI-Schreibzugriffe auf Anlagen- oder Finanzbücher",
          "Strikte Mandantentrennung ohne Trainingsdatenabfluss zwischen Konten",
          "Vollständige Quellenangabe und Audit-Historie bei jeder Interaktion",
        ],
      },
      "digital-core-modernization": {
        code: "Unified Core",
        title: "Einheitlicher Betriebskern & Konnektor-Integration",
        shortTitle: "Unified Core",
        heroHeadline: ["Betrieb sauber steuern.", "Bestehendes einbinden."],
        heroSubtitle:
          "Vereinen Sie Wartung, Personal, Beschaffung und Finanzen und bleiben Sie sauber mit Konzern-ERPs verbunden.",
        overview:
          "Neue Werke sollten keine neuen Software-Silos erzeugen. Gigasys Technologies bietet ein zentral steuerbares Betriebsmodell je Standort bei voller Abstimmung mit den Konzernbüchern.",
        architecturalApproach:
          "Über unseren Connector Hub konfigurieren Teams Web-APIs, Dateischnittstellen, Webhooks und sichere Werksagenten mit vollständiger Nachrichtenprotokollierung und Wiederholung bei Fehlern.",
        slaHighlight: "99,99 % SLA",
        slaLabel: "Mandantenisolierte Multi-Site-Plattform mit höchster Verfügbarkeit",
        engagementPhases: [
          {
            phase: "Phase 1: Prozess- & Systemlandkarte",
            duration: "Analyse",
            summary:
              "Abgleich bestehender Wartungs-, Schicht-, Lager- und Buchhaltungssysteme vor der Konsolidierung.",
          },
          {
            phase: "Phase 2: Branchenpaket & Konnektoren",
            duration: "Aufbau",
            summary:
              "Aufsetzen von Standorthierarchien, Freigaberouten und geprüften Integrationsflüssen per Vorschau.",
          },
          {
            phase: "Phase 3: Verifizierter Go-Live & Betrieb",
            duration: "Betrieb",
            summary:
              "Umstellung auf revisionssichere Lager- und Finanzjournale bei 99,99 % Systemverfügbarkeit.",
          },
        ],
        capabilities: [
          {
            name: "Self-Service-Konnektoren",
            detail:
              "Verwaltete API-, Datei-, Webhook- und Vor-Ort-Agenten mit verschlüsselten Schlüsseln.",
          },
          {
            name: "Konfigurierbare Standortregeln",
            detail:
              "Anpassung von Feldern, Begrifflichkeiten und Freigabegrenzen je Werk auf einem Kern.",
          },
          {
            name: "Doppelte Betriebsfinanzbuchhaltung",
            detail:
              "Direkte Auftragsnachkalkulation, Mehrwährungsjournale, Ausgabenkontrolle und Periodenabschluss.",
          },
          {
            name: "Freigabe- & Ausnahme-Routing",
            detail:
              "Prüfwarteschlangen sperren Quarantänebestände oder hohe Bestellungen bis zur Unterschrift.",
          },
        ],
        governanceStandards: [
          "Write-Once-Geheimnisschutz und strikte Outbound-Netzwerk-Allowlists",
          "Unveränderliche Hauptbücher mit sauberer Storno-Gegenbuchungslogik",
          "99,99 % Plattformverfügbarkeit über alle angebundenen Werke",
        ],
      },
      "industrial-robotics-automation": {
        code: "Wartung & Mobil",
        title: "Instandhaltung, EAM & Frontline Mobile",
        shortTitle: "Wartung & Mobil",
        heroHeadline: ["Vom Hallendefekt bis zur", "Vier-Augen-Freigabe."],
        heroSubtitle:
          "Durchgängiges Instandhaltungsmanagement, digitale LOTO-Erlaubnisse, präventive Pläne und Offline-Ausführung.",
        overview:
          "Anlagenverfügbarkeit leidet, wenn Störungen per Messenger und Papier gemeldet werden. Gigasys verbindet Planer und Techniker über ein EAM und eine Frontline-App mit lückenloser Historie.",
        architecturalApproach:
          "Jeder Auftrag verknüpft Maschinendaten, qualifizierte Techniker, reservierte Ersatzteile, Zählerstände und Fotos – auch offline im Funkloch mit bestätigter Server-Synchronisation.",
        slaHighlight: "Offline-bereit",
        slaLabel: "Native mobile Ausführung für Online- und Offline-Produktionsbereiche",
        engagementPhases: [
          {
            phase: "Phase 1: Anlagen- & Teile-Taxonomie",
            duration: "Onboarding",
            summary:
              "Import von Maschinenbäumen, Zählertriggern, Wartungsplänen und Stücklisten.",
          },
          {
            phase: "Phase 2: Freigaben, LOTO & App-Rollout",
            duration: "Aktivierung",
            summary:
              "Einrichtung von Sicherheitsprüfungen, Qualifikations-Gates, QR-Codes und Offline-Warteschlangen.",
          },
          {
            phase: "Phase 3: Zuverlässigkeits- & Kostenanalyse",
            duration: "Kontinuierlich",
            summary:
              "Auswertung von Ausfallursachen, MTTR/MTBF-Werten, Teileengpässen und Lebenszykluskosten.",
          },
        ],
        capabilities: [
          {
            name: "Aufträge, PM & Kalibrierung",
            detail:
              "Zeit- und zählergesteuerte Pläne mit geführten Checklisten, Laufkarten und Eskalation.",
          },
          {
            name: "Arbeitserlaubnis, LOTO & Fremdfirmen",
            detail:
              "Digitale Freischaltprotokolle, Stopp-Meldungen, Schichtbücher und Werkstor-Kontrolle.",
          },
          {
            name: "Frontline Mobile & Offline-Queue",
            detail:
              "QR/Barcode-Scan, Prüfrundgänge, Geofence-Stempel, Fotos und verlustfreie Synchronisation.",
          },
          {
            name: "Integriertes MRO-Lager & Personal",
            detail:
              "Teilereservierung auf Aufträge, Sperre bei fehlenden Zertifikaten und Lohnexport.",
          },
        ],
        governanceStandards: [
          "Anmeldefreie QR-Störungsmeldung mit Dublettenschutz",
          "Zwingende Qualifikationsprüfung vor gefährlichen Arbeitsschritten",
          "Digitale Vier-Augen-Abnahme vor Wiederanlauf der Anlage",
        ],
      },
      "cloud-sovereign-infrastructure": {
        code: "MaaS Telemetrie",
        title: "Monitoring-as-a-Service (MaaS) & Edge-Telemetrie",
        shortTitle: "MaaS & Telemetrie",
        heroHeadline: ["Jede Anlage überwachen.", "Signal von Rauschen trennen."],
        heroSubtitle:
          "Hardware-agnostisches Monitoring-as-a-Service mit Edge-Pufferung, Korrelation und 24/7-Leitwarte.",
        overview:
          "Industrieunternehmen benötigen oft schnelle werksübergreifende Transparenz vor großen ERP-Umbauten. Gigasys MaaS startet als schlanke Fernüberwachung und lässt sich nahtlos an die Wartung anbinden.",
        architecturalApproach:
          "Lese-Kollektoren puffern Signale lokal über Netzausfälle hinweg, bewerten Zustandsdauern deterministisch und trennen veraltete Funkverbindungen sauber von intakten Maschinen.",
        slaHighlight: "24/7 ROC",
        slaLabel: "Fernüberwachung mit strikter Trennung von Zustand & Aktualität",
        engagementPhases: [
          {
            phase: "Phase 1: Signal- & Anlagenmapping",
            duration: "Onboarding",
            summary:
              "Erfassung der Werksstruktur und schreibgeschützter Datenpunkte ohne Eingriff in Sicherheits-SPS.",
          },
          {
            phase: "Phase 2: Regel- & Vorfallskalibrierung",
            duration: "Inbetriebnahme",
            summary:
              "Festlegung von Totzonen, Haltezeiten, Abkühlfristen und kombinierten Störungsregeln.",
          },
          {
            phase: "Phase 3: Managed MaaS & SLA-Betrieb",
            duration: "Managed SLA",
            summary:
              "Laufende Triage in der Leitwarte, Gateway-Diagnose und automatische Auftragsanlage.",
          },
        ],
        capabilities: [
          {
            name: "Hardware-agnostische Edge-Erfassung",
            detail:
              "Verschlüsselte Pufferung mit Nacherfassung, Deduplizierung und voller SPS-Neutralität.",
          },
          {
            name: "Dauer- & Korrelationsregeln",
            detail:
              "Erkennt schleichende Abweichungen und bündelt Folgemeldungen gegen Alarmfluten.",
          },
          {
            name: "Portfolio Remote Operations Center",
            detail:
              "Kritikalitätsbasierte Standortübersicht mit klar geregelten Delegationsgrenzen.",
          },
          {
            name: "Standalone- oder gekoppelter Modus",
            detail:
              "Als reines SLA-Transparenzportal oder als direkter Auslöser für Wartungstickets nutzbar.",
          },
        ],
        governanceStandards: [
          "Lokale Steuerungshardware behält stets Not-Aus- und Verriegelungshoheit",
          "Strikte Trennung von Verbindungsausfällen und gesundem Anlagenstatus",
          "Nachvollziehbare Kundenfreigabe für jeden mandantenübergreifenden ROC-Zugriff",
        ],
      },
      "supply-chain-digital-twins": {
        code: "Supply & MRP",
        title: "Bestand, Fertigungs-MRP & Auftragsabwicklung",
        shortTitle: "Supply & MRP",
        heroHeadline: ["Reservieren, was da ist.", "Zusagen, was pünktlich geht."],
        heroSubtitle:
          "Echtzeitbestände, mehrstufige MRP-Planung, Zuschnittplanung, Dreipunkt-Rechnungsprüfung und Versandkontrolle.",
        overview:
          "Falsche Bestandszusagen stoppen Montagen und kosten Kundenvertrauen. Gigasys Technologies verknüpft Artikelstämme, Umlagerungen, ATP-Prüfungen und Einkauf auf identischen Live-Zahlen.",
        architecturalApproach:
          "Von der Auftragsannahme über Zuschnitte und Abgleich mit Wartungsfenstern bis zu Versand und Rechnung bucht ein lückenloses Journal jede Bewegung.",
        slaHighlight: "ATP-Sync",
        slaLabel: "Fertigungs- und Bestandstiefe abgestimmt auf die Anlagenverfügbarkeit",
        engagementPhases: [
          {
            phase: "Phase 1: Artikel- & Lagerplatzaufbau",
            duration: "Fundament",
            summary:
              "Einrichtung von Mengeneinheiten, Lagerplätzen, Lieferantenpreisen und Meldebeständen.",
          },
          {
            phase: "Phase 2: Stückliste, MRP & Einkauf",
            duration: "Integration",
            summary:
              "Verknüpfung von Materialreservierungen, Dreipunkt-Rechnungsprüfung und Einstandspreisen.",
          },
          {
            phase: "Phase 3: Vollabwicklung & Inventur",
            duration: "Betrieb",
            summary:
              "Brückenwaagen-Kontrolle, Schrottbuchung, rollierende Inventur und RMA-Retourenprüfung.",
          },
        ],
        capabilities: [
          {
            name: "Echtzeit-Bestand & ATP-Engine",
            detail:
              "Saubere Trennung zwischen physischem Bestand und fest zugewiesenen Aufträgen.",
          },
          {
            name: "Mehrstufige Fertigung & MRP",
            detail:
              "Engpasserkennung vor Produktionsfreigabe inklusive Prüfung der Wartungskalender.",
          },
          {
            name: "Source-to-Pay & 3-Wege-Abgleich",
            detail:
              "Bedarfsfreigabe, Bestellung, Wareneingangsprüfung und Rechnungsabweichungssperre.",
          },
          {
            name: "Omnichannel & Reverse RMA",
            detail:
              "Stück- und Maßzuschnitt-Erfüllung gemeinsam mit geprüfter Retourenbewertung.",
          },
        ],
        governanceStandards: [
          "Sperrbestände werden erst nach formaler Qualitätsfreigabe entsperrt",
          "Revisionssicheres Bestandsbuch ausschließlich mit Stornobelegen korrigierbar",
          "Einheitliche Kostenzuordnung vom Wareneingang über Ausschuss bis zur Rechnung",
        ],
      },
      "cyber-assurance-governance": {
        code: "Sicherheit & Audit",
        title: "Prozesssicherheit, Compliance & Audit-Nachweis",
        shortTitle: "Sicherheit & Audit",
        heroHeadline: ["Nachweise ab Werk.", "Sicherheit vor dem Scale-up."],
        heroSubtitle:
          "SPEED-Chemierisikoprüfung, Geofencing-Kontrollen, rollenbasierte Rechte und fälschungssichere Abschlussakten.",
        overview:
          "Compliance scheitert, wenn Belege Wochen nach einem Ereignis zusammengesucht werden müssen. Gigasys webt Sicherheitsprüfungen und Signaturen direkt in tägliche Abläufe ein.",
        architecturalApproach:
          "Jede Prüfung, Sicherheitsberechnung, Rechteänderung und Abnahme wird untrennbar mit Zeitstempel, Standortkoordinate und Benutzerkennung festgeschrieben.",
        slaHighlight: "99,99 %",
        slaLabel: "Plattform-Verfügbarkeit für kritische Industrie- und Pharmastandorte",
        engagementPhases: [
          {
            phase: "Phase 1: Risiko-, Rollen- & Zonenmodell",
            duration: "Governance",
            summary:
              "Definition von Standortgrenzen, Sicherheitszonen, Pflichtschulungen und Funktionstrennung.",
          },
          {
            phase: "Phase 2: Workflow- & SPEED-Aktivierung",
            duration: "Aktivierung",
            summary:
              "Einbindung von Vier-Augen-Freigaben, Stop-Work-Rechten und Syntheseprüfungen vor Produktionsstart.",
          },
          {
            phase: "Phase 3: Laufendes Audit & Export",
            duration: "Laufender SLA",
            summary:
              "Compliance-Kalender, Unterweisungsnachweise und kryptografisch signierte Datenexporte.",
          },
        ],
        capabilities: [
          {
            name: "SPEED Chemisches Routen-Screening",
            detail:
              "Früherkennung exothermer, thermischer und stöchiometrischer Risiken am Laborschreibtisch.",
          },
          {
            name: "Geozonen & Geofence-Zutritt",
            detail:
              "Prüft Anwesenheit, Zeitstempel und Gefahrenbereichs-Freigaben gegen Standortkoordinaten.",
          },
          {
            name: "Dokumente & E-Signatur-Mappen",
            detail:
              "Verknüpft Fotos, Checklisten, Genehmigungen und Abnahmen untrennbar mit dem Vorgang.",
          },
          {
            name: "Signierte Workspace-Governance",
            detail:
              "Mandanten- und standortscharfe Rechte mit manipulationssicherem Audit-Verlauf.",
          },
        ],
        governanceStandards: [
          "Eindeutige Berechtigungsgrenzen nach Gesellschaft und physischem Standort",
          "Fälschungssichere Audit-Trails zwischen Personal, Anlage, Material und Freigabe",
          "Signierter Datenexport für volle institutionelle Datenhoheit",
        ],
      },
    },
  },
  industriesPage: {
    hero: {
      eyebrow: "Branchenlösungen",
      headline: ["Pro Sektor zugeschnitten.", "Über Standorte bewährt."],
      subtitle:
        "Ob Fertigungslinie, steriler Pharmabereich, Bewässerungsnetz oder Distributionslager – unsere Plattform passt Begriffe, Abläufe und MaaS-Telemetrie nahtlos an.",
      ctaLabel: "Lösungsblaupausen ansehen",
      stats: [
        {
          value: "MaaS 24/7",
          label: "Live-Telemetrie angepasst auf kritische Industrieanlagen",
        },
        {
          value: "Multi-Site",
          label: "Schnelle Konfiguration für Werke, Depots & Labore",
        },
      ],
    },
    grid: {
      eyebrow: "Branchenpakete",
      headline: ["Fachliche Konfigurationen,", "geformt nach der Realität vor Ort."],
      coreFocusLabel: "Kernfokus",
      explorePackLabel: "Paket entdecken",
    },
    showcaseChapter: {
      chapterCode: "Weitere Einsatzbereiche",
      domainLabel: "Außendienst · Gesundheitswesen · Stadien & Events",
      headline: ["Von Stadiondrehkreuzen", "bis in die Kliniktechnik."],
      summary:
        "Neben unseren sechs Kernpaketen passt sich GigaOps sauber an verteilte Servicetechniker, klinische Medizintechnik-Verfügbarkeit und große Veranstaltungsstätten an.",
      metrics: [
        {
          value: "Durchgängig modular",
          label: "Gleiche Basis für Schichtplanung, Freigaben & Offline-Mängelwesen",
        },
        {
          value: "Swappy & MyPint",
          label: "Kombinierbar mit Tickettausch- und Kundenbindungsprodukten",
        },
      ],
      ctaLabel: "Vollständigen Produktkatalog ansehen",
    },
    detail: {
      backLink: "Zurück zu allen Branchen",
      contextEyebrow: "Operativer Kontext",
      contextHeadline: "Branchenvokabular und Regeln auf einem gemeinsamen Kern.",
      governanceHeading: "Governance & Sicherheitskontrollen",
      workflowsEyebrow: "Konfigurierte Feld-Workflows",
      workflowsHeadline: "Branchenpaket-Fähigkeiten in der Praxis.",
      discussCtaTemplate: "Beratung zu {name}",
      scheduleCtaTemplate: "Walkthrough für {name} vereinbaren",
    },
    items: {
      "smart-manufacturing": {
        code: "Fertigung",
        title: "Diskrete & Prozessfertigung",
        shortTitle: "Fertigung",
        heroHeadline: ["Ein einheitliches Werksbuch.", "Wartung, Team, Teile & MRP."],
        heroSubtitle:
          "Das Flaggschiff-Paket von Gigasys verbindet Instandhaltung, Qualifikationsprüfung, MRO-Lager, Fertigungsaufträge und Abschlussdokumentation.",
        sectorContext:
          "Werke betreiben Zuverlässigkeit, Ersatzteilmagazin, Schichtpläne und Produktionsplanung oft als getrennte Systeme – was jede Werkseröffnung verzögert.",
        transformationThesis:
          "Gigasys Technologies konfiguriert Fertigungsvorlagen direkt auf GigaOps und vereint Zähler, Störungsbeseitigung, ATP-Prüfungen und Abnahmesignaturen.",
        benchmarks: [
          {
            value: "MaaS-bereit",
            label: "Echtzeit-Telemetrie fließt direkt in Wartungs-Warteschlangen",
          },
          {
            value: "Standort-agil",
            label: "Begriffe und Werksvorgaben individuell je Standort konfigurierbar",
          },
          {
            value: "4-Augen-Abschluss",
            label: "Formale digitale Abnahme vor dem Wiederanlauf der Anlage",
          },
        ],
        fieldSolutions: [
          {
            title: "Planmäßige PM & Zählerauslöser",
            detail:
              "Betriebsstunden, Rundgänge und MaaS-Schwellwerte starten Wartungsaufträge inklusive benötigter Teile automatisch.",
          },
          {
            title: "Anlagen- & Zuschnitt-Konfliktprüfung",
            detail:
              "Fertigungs- und Zuschnittaufträge prüfen Live-Wartungsfenster vor verbindlicher Kunden-Terminzusage.",
          },
          {
            title: "MRO-Reservierung & Magazinkontrolle",
            detail:
              "Trennt freie Regalmengen sauber von Auftragsreservierungen, damit Techniker nie vor leeren Fächern stehen.",
          },
          {
            title: "Hallennachweis & Schichtübergabe",
            detail:
              "Fotos, LOTO-Protokolle, Kalibrierdaten und echte Arbeits- und Materialkosten bleiben direkt am Auftrag.",
          },
        ],
        regulatoryFocus: [
          "LOTO-Sicherheitsfreischaltung",
          "ISO-Betriebsqualität",
          "Kalibrier-Compliance",
          "Digitaler Audit-Trail",
        ],
      },
      "precision-agriculture": {
        code: "Agrarwirtschaft",
        title: "Präzisionslandwirtschaft & Agri-Tech",
        shortTitle: "Präzisionslandwirtschaft",
        heroHeadline: ["Kurze saisonale", "Erntefenster sicher in Fahrt halten."],
        heroSubtitle:
          "Koordination von Schwermaschinen-Wartung, Bewässerungstelemetrie, mobilen Teams und Depotversorgung über weitläufige Flächen.",
        sectorContext:
          "Agrarbetriebe und Genossenschaften haben enge Aussaat- und Erntefenster – jede Verzögerung durch Maschinenausfall oder fehlende Teile gefährdet die Ernte.",
        transformationThesis:
          "Gigasys verbindet Geozonen, MaaS-Pumpenüberwachung, qualifikationsgeprüfte mobile Wartung und Bestandsausgabe ohne leere Anfahrten.",
        benchmarks: [
          {
            value: "Offline-App",
            label: "Erfassung von Runden, Defekten & Teilen auch ohne Mobilfunk auf dem Feld",
          },
          {
            value: "Geofencing",
            label: "GPS-verifizierte Zeiterfassung und Kontrollpunkte je Schlag",
          },
          {
            value: "MaaS Pumpen",
            label: "Laufende Überwachung von Bewässerungsdruck, Kühlsilos & Generatoren",
          },
        ],
        fieldSolutions: [
          {
            title: "Fuhrpark- & Anbaugeräte-Instandhaltung",
            detail:
              "Vorsaison-Checks, QR-Schadensmeldung und Depot-Bereitstellung benötigter Ersatzteile vor Abfahrt.",
          },
          {
            title: "Remote Bewässerungs- & Pumpen-MaaS",
            detail:
              "Erkennt Druckabfall, Kavitation oder Stromausfall sofort und entsendet mobile Mechaniker.",
          },
          {
            title: "Saisonale Einsatzplanung & Abrechnung",
            detail:
              "Verwaltung von Maschinenscheinen, Geofence-Stempelzeiten und prüffertigen Lohnexporten.",
          },
          {
            title: "Waagen- & Silo-Bestandseingang",
            detail:
              "Erfassung von Erntequalitäten, Feuchtewerten sowie rückverfolgbare Kühl- und Betriebsmittellager.",
          },
        ],
        regulatoryFocus: [
          "Rückverfolgbare Lebensmittelsicherheit",
          "Einsatzbereitschaft schwerer Flotten",
          "Wasser- & Betriebsmitteleinsatz",
        ],
      },
      "financial-core-banking": {
        code: "Handel & E-Commerce",
        title: "E-Commerce, Handel & Filialbestände",
        shortTitle: "Handel & E-Commerce",
        heroHeadline: ["Zusagen, was Filialen", "und Verteilzentren liefern können."],
        heroSubtitle:
          "Verbindung von GigaCommerce-Katalogen, Echtzeit-ATP-Beständen, Filialtechnik, Teamschichten und Kundenbindung.",
        sectorContext:
          "Handelsketten balancieren Online-Lieferversprechen gegen Umlagerungen, ausfallende Kühlmöbel, Zuschnittaufträge und wechselnde Filialteams.",
        transformationThesis:
          "Gigasys vereint Stück- und Maßzuschnitt-Orders, Echtzeit-ATP, RMA-Retourenprüfung und Filialwartung plus MyPint-Kundenbindung auf einem Kern.",
        benchmarks: [
          {
            value: "Echtzeit-ATP",
            label: "Sofortige Verfügbarkeitsprüfung über alle Filialen und Lagerzentren",
          },
          {
            value: "Maß & Stück",
            label: "Unterstützt Standardartikel ebenso wie kundenindividuelle Zuschnitte",
          },
          {
            value: "Einheitliches RMA",
            label: "Strukturierte Retourenbewertung zurück in den Verkauf oder Ausschuss",
          },
        ],
        fieldSolutions: [
          {
            title: "Multi-Lager-ATP & Umlagerung",
            detail:
              "Reserviert Ware dynamisch pro Auftrag und gleicht Bestände zwischen Filialen und Hubs ab.",
          },
          {
            title: "Filial-Klima-, Kühltechnik & Förderer",
            detail:
              "Vermeidet Warenverderb durch automatische MaaS-Temperaturwarnungen direkt an Techniker.",
          },
          {
            title: "Digital Commerce & Kundenbindung",
            detail:
              "Steuerung von Preisregeln, Auftragsabwicklung, Benachrichtigungen und Treueprogrammen.",
          },
          {
            title: "Schichtpläne & Sicherheitsnachweise",
            detail:
              "Sicherstellung gültiger Stapler- und Lagerscheine während starker Saisonspitzen.",
          },
        ],
        regulatoryFocus: [
          "Kühlketten-Integrität",
          "Steuer- & Währungspräzision",
          "Dreipunkt-Kreditorenkontrolle",
        ],
      },
      "autonomous-logistics": {
        code: "Logistik",
        title: "Transport, Häfen & Tiefkühl-Lagerung",
        shortTitle: "Logistik & Flotte",
        heroHeadline: ["Jedes Depotfahrzeug", "pünktlich abfahrbereit halten."],
        heroSubtitle:
          "Tägliche Abfahrtskontrollen, Werkstattbuchten, Reifen-/Teilemagazine, Fahrerpläne und digitale Abliefernachweise (POD) vereint.",
        sectorContext:
          "Fuhrparks und Terminals verlieren Kapazität, wenn Mängel auf Papier hängen bleiben oder Werkstattverzögerungen Abfahrtszeiten treffen.",
        transformationThesis:
          "Gigasys verbindet Fahrermeldung, Werkstattplanung, Barcode-Teileausgabe und Auslieferungsnachweis in einer durchgängigen Zeitachse.",
        benchmarks: [
          {
            value: "Digitale Abfahrtskontrolle",
            label: "Gemeldete Mängel werden direkt zum eingeplanten Werkstattauftrag",
          },
          {
            value: "Depot-to-POD",
            label: "Abfahrtsbereitschaft, Cross-Docking und unterschriebener Lieferbeleg",
          },
          {
            value: "Hof-Geofencing",
            label: "Zonenbasierte Ortung für Auflieger, Container, Krane & Flurförderzeuge",
          },
        ],
        fieldSolutions: [
          {
            title: "Abfahrtskontrollen & Werkstattbuchten",
            detail:
              "Wandelt Prüfungsbeanstandungen sauber abgestimmt auf Kilometerstände in Reparaturtermine um.",
          },
          {
            title: "Kühlketten-MaaS-Warnungen",
            detail:
              "Überwacht Kühlcontainer-Temperaturen unterwegs und startet Gegenmaßnahmen bei Abweichung.",
          },
          {
            title: "Depot-Ersatzteillager & Beschaffung",
            detail:
              "Bestandsführung von Verschleißteilen und Kits inklusive dreifacher Rechnungsprüfung.",
          },
          {
            title: "Cross-Dock-Teams & Werkstor-Freigabe",
            detail:
              "Zuweisung zertifizierter Kran- und Terminalbediener sowie Protokollierung externer Fahrer.",
          },
        ],
        regulatoryFocus: [
          "Verkehrssicherheit & Prüfberichte",
          "GDP-Kühlkettenüberwachung",
          "Sicherheit für Fremdfirmen auf dem Hof",
        ],
      },
      "clean-energy-utilities": {
        code: "Energie & Versorgung",
        title: "Energie, Netze & Verteilte Versorger",
        shortTitle: "Energie & Versorgung",
        heroHeadline: ["Qualifizierte Teams gezielt", "zu verteilten Netzstörungen leiten."],
        heroSubtitle:
          "Verbindung von Umspannwerk- und Parktelemetrie, räumlichen Netzabschnitten, Hochspannungs-Qualifikationen und Offline-Schaltprotokollen.",
        sectorContext:
          "Netzbetreiber und Erneuerbaren-Portfolios verlieren wertvolle Stunden, wenn unqualifizierte Trupps oder fehlende Schaltgenehmigungen Einsätze blockieren.",
        transformationThesis:
          "Gigasys vereint MaaS-Netzüberwachung mit GIS-Trassen, strikten Schaltberechtigungen auf dem Mobilgerät und Offline-Nachweisen.",
        benchmarks: [
          {
            value: "Qualifikations-Gate",
            label: "Hochspannungserlaubnisse erzwingen gültige Schaltberechtigungen",
          },
          {
            value: "MaaS ROC",
            label: "Trennt echte Abgangsstörungen von temporären Funkausfällen",
          },
          {
            value: "Offline-Synchronisation",
            label: "Mitarbeiter protokollieren Mastfotos & Schalthandlungen auch ohne Netz",
          },
        ],
        fieldSolutions: [
          {
            title: "Umspannwerk-, Wind- & Solar-MaaS",
            detail:
              "Bündelt den Zustand aller Anlagen, korreliert Alarme und steuert SLA-Eskalationen.",
          },
          {
            title: "Freigaben, LOTO & Hochspannungssicherheit",
            detail:
              "Schrittweise Freischaltkontrollen und Vier-Augen-Freigabe vor dem Wiederzuschalten.",
          },
          {
            title: "Räumliches Netz & Team-Routing",
            detail:
              "Verknüpft Betriebsmittel, Störungsstrecken und Zugangsgenehmigungen mit Einsatzteams.",
          },
          {
            title: "Ersatzteil-Check vor Unwettereinsätzen",
            detail:
              "Prüfung von Transformator-Kits und Fahrzeugbeständen inklusive voller Kostenzuordnung.",
          },
        ],
        regulatoryFocus: [
          "Hochspannungs-Schaltgenehmigungen",
          "Schutz kritischer Infrastruktur",
          "Lückenlose Ausfallprotokolle",
        ],
      },
      "life-sciences-clinical": {
        code: "Life Sciences",
        title: "Pharma, Chemie & Gesundheitswesen",
        shortTitle: "Life Sciences",
        heroHeadline: ["Syntheserisiken früh prüfen.", "Jeden Reinraumgang belegen."],
        heroSubtitle:
          "SPEED-Prozesssicherheitsscreening gemeinsam mit Kalibrierungsmanagement, Reinraum-Inspektionen, Chargenbelegen und Vier-Augen-Freigabe.",
        sectorContext:
          "Pharmabetriebe, CDMOs und Kliniken brauchen lückenlose Nachweisbarkeit – doch thermische Syntheserisiken werden oft erst spät beim Scale-up entdeckt.",
        transformationThesis:
          "Gigasys vereint frühes SPEED-Sicherheitsscreening mit kalibrierten GMP-Wartungsplänen, rollenbasierten Signaturen und Reinraum-Protokollen.",
        benchmarks: [
          {
            value: "SPEED-Kern",
            label: "Thermisches und energetisches Routen-Screening vor dem Pilot-Scale-up",
          },
          {
            value: "4-Augen-QA",
            label: "Zwingende doppelte E-Signatur bei Kalibrierungs- und Reparaturabschlüssen",
          },
          {
            value: "Audit-Trail",
            label: "Unveränderliche Zeitstempel zwischen Personen, Zertifikaten, Chargen & Mitteln",
          },
        ],
        fieldSolutions: [
          {
            title: "SPEED Chemische Prozesssicherheit",
            detail:
              "Bewertung von Reaktionsenthalpie, Sauerstoffbilanz und Mischgefahren vor Reaktor-Transfer.",
          },
          {
            title: "GMP-Kalibrierung & Reinraum-Rundgänge",
            detail:
              "Fristgerechte Prüfmittelüberwachung, Differenzdruckchecks und automatische CAPA-Auslösung.",
          },
          {
            title: "Quarantänebestände & QA-Freigabe",
            detail:
              "Hält eingegangene Hilfsstoffe und kritische Teile gesperrt bis zur formalen QA-Signatur.",
          },
          {
            title: "Versorgungssicherheit in Kliniken",
            detail:
              "24/7-MaaS-Überwachung für Kühlapotheken, Unterdruckräume und medizinische Gase.",
          },
        ],
        regulatoryFocus: [
          "Integrität elektronischer Aufzeichnungen",
          "Doppelte Qualitätsprüfung",
          "Kalibrier-Rückverfolgbarkeit",
          "Prozesssicherheits-Governance",
        ],
      },
    },
  },
  workPage: {
    hero: {
      eyebrow: "Operative Lösungsblaupausen",
      headline: ["End-to-End-Workflows für", "physische Betriebsprozesse."],
      subtitle:
        "Erfahren Sie, wie GigaOps Instandhaltung, MaaS-Fernüberwachung, mobile Feld-Apps, Teile­reservierung, Prozesssicherheit und Rechnungsabschluss in einem Datensatz vereint.",
      ctaLabel: "Live-Workflow kennenlernen",
      stats: [
        {
          value: "MaaS 24/7",
          label: "Ferntransparenz direkt mit der Wartungsausführung gekoppelt",
        },
        {
          value: "99,99 %",
          label: "Ziel-Verfügbarkeit über alle vernetzten Standorte",
        },
      ],
    },
    filterEyebrow: "Nach Betriebsbereich filtern",
    filterHeadline: "Vernetzte Lösungsarchitekturen.",
    allSectorsLabel: "Alle Branchen",
    sectorLabels: {
      "Smart Manufacturing": "Smarte Fertigung",
      "Energy & Utilities": "Energie & Versorgung",
      "Precision Agriculture": "Präzisionslandwirtschaft",
      "Life Sciences": "Life Sciences",
      "Logistics & Infrastructure": "Logistik & Infrastruktur",
    },
    frictionLabel: "Beseitigte Reibungsverluste",
    workflowLabel: "Plattform-Ablauf",
    bottomEyebrow: "Live-Standort-Walkthroughs",
    bottomHeadline:
      "Bringen Sie einen Werksplan, eine Schichtliste und Tools zur Konsolidierung mit.",
    bottomCta: "Technisches Briefing anfordern",
    caseStudies: {
      "connected-order-cut-dispatch": {
        code: "Fertigung & ERP",
        clientProfile: "Werkstoff- & Plattenverarbeiter (Multi-Site)",
        title:
          "Durchgängige Auftragsabwicklung von Erfassung und Zuschnittplanung bis Maschinenverfügbarkeit, POD und Faktura",
        duration: "Kern-Blaupause",
        region: "Globales Branchenpaket",
        challenge:
          "Kundenaufträge wurden angenommen, ohne Maschinenbelegung, Rohmaterial-Reservierungen oder laufende Wartungsstopps zu prüfen – was zu Verzögerungen führte.",
        execution:
          "Gigasys verband Auftragserfassung direkt mit ATP-Lagerreservierungen, prüfte Zuschnittkapazitäten gegen Live-Wartungspläne und schloss bis zur mobilen POD-Rechnung ab.",
        outcomes: [
          {
            value: "Ein Datensatz",
            label: "Auftrag, Zuschnitt, Anlagenstatus & Lieferbeleg teilen denselben Zustand",
          },
          {
            value: "Zuschnitt + Stück",
            label: "Maßgenaue Jobs direkt gegen reservierten Plattenbestand gebucht",
          },
          {
            value: "Standort-agil",
            label: "Per Konfiguration rasch auf weitere Niederlassungen skalierbar",
          },
        ],
      },
      "maas-telemetry-dispatch": {
        code: "MaaS-Monitoring",
        clientProfile: "Verteilte Industrie- & Versorgungsnetze",
        title:
          "Hardware-agnostisches MaaS zur präzisen Trennung von Anlagendefekten und Verbindungsrauschen",
        duration: "MaaS-Blaupause",
        region: "Multi-Site ROC",
        challenge:
          "Kurze Paketverluste an entfernten Gateways lösten Alarmfluten aus, in denen echte Lagerschäden oder Druckabfälle bis zum Ausfall untergingen.",
        execution:
          "Lese-Edge-Kollektoren mit lokaler Zwischenspeicherung, Signalaktualitätsprüfung und Haltedauer-Regeln speisen SLA-geführte Wartungsaufträge.",
        outcomes: [
          {
            value: "24/7 ROC",
            label: "Flottentransparenz trennt Maschinenzustand von veralteten Signalen",
          },
          {
            value: "Lokaler Puffer",
            label: "Kein Datenverlust bei instabilen Weitverkehrsverbindungen",
          },
          {
            value: "SLA-Uhren",
            label: "Automatische Quittierung, Schichteskalation & Revisionsprotokolle",
          },
        ],
      },
      "cmms-loto-workforce-handback": {
        code: "Anlage & Sicherheit",
        clientProfile: "Hochdurchsatz-Produktionscampus",
        title:
          "Geschlossener Störungsprozess vom anmeldefreien QR-Scan über qualifikationsgeprüftes LOTO bis zur Vier-Augen-Rückgabe",
        duration: "Plattform-Nachweis",
        region: "Enterprise-Werk",
        challenge:
          "Störungen liefen über informelle Chats, Einsätze gingen an nicht zertifiziertes Personal und Reparaturen schlossen ohne Ersatzteilbelege.",
        execution:
          "GigaOps Maintenance mit Qualifikationsprüfung, MRO-Reservierung, LOTO-Freischaltprotokoll und Zweitunterschrift beim Abschluss.",
        outcomes: [
          {
            value: "Qualifikations-Gate",
            label: "Abgelaufene Sicherheitszertifikate sperren den Arbeitsstart automatisch",
          },
          {
            value: "QR bis Abschluss",
            label: "Anmeldefreie Störungserfassung direkt verknüpft mit Lagerentnahme",
          },
          {
            value: "4-Augen-Signatur",
            label: "Zweite Bestätigung vor Anlagenwiederanlauf permanent archiviert",
          },
        ],
      },
      "frontline-offline-field-execution": {
        code: "Agrar & Außendienst",
        clientProfile: "Flächendeckende Agrar- & Netz-Dienstleister",
        title:
          "Online- & Offline-Workflows für Rundgänge, Geofence-Zeiterfassung und Lagerbewegungen in Funklöchern",
        duration: "Frontline Mobile",
        region: "Feld & Werk",
        challenge:
          "Teams in Pumpenhäusern, Untergeschossen und ländlichen Gebieten verloren Stunden durch manuelle Nachträge wegen fehlendem Mobilfunk.",
        execution:
          "Gigasys Frontline Mobile mit verlustfreier lokaler Warteschlange, Barcode-Scan, GPS-Stempel, Fotos und klarer Server-Quittierung.",
        outcomes: [
          {
            value: "Praxiserprobt",
            label: "Rundgänge, Aufträge, Stempel, Lager, Zähler & Abnahmen in einer App",
          },
          {
            value: "100 % haltbar",
            label: "Offline-Buchungen bleiben transparent bis zur Serverannahme gesichert",
          },
          {
            value: "Geofenced",
            label: "Arbeitszeiten zuverlässig gegen physische Werkszonen validiert",
          },
        ],
      },
      "speed-pharma-route-safety": {
        code: "Pharma & Sicherheit",
        clientProfile: "Wirkstoffsynthese (API) & Biopharma-F&E",
        title:
          "Frühes Prozesssicherheits-Screening am Schreibtisch vereint mit GMP-Kalibrierfreigabe",
        duration: "SPEED + GMP",
        region: "Regulierte Labore",
        challenge:
          "Thermische Durchgeh-Risiken zeigten sich oft erst kurz vor dem Pilotmaßstab, während Messgeräte-Kalibrierungen außerhalb der QA-Akte lagen.",
        execution:
          "SPEED-Risikobewertung für Chemiker kombiniert mit Kalibrierplänen, Quarantäne-Freigaben und E-Signatur-Umschlägen in GigaOps.",
        outcomes: [
          {
            value: "Desk-Gate",
            label: "Energetik & Sauerstoffbilanz noch vor dem Pilotbetrieb geprüft",
          },
          {
            value: "QA-Freigabe",
            label: "Quarantäneware bleibt gesperrt bis zur doppelten Freigabe",
          },
          {
            value: "Rückverfolgbar",
            label: "Kalibrierscheine dauerhaft direkt am jeweiligen Messmittel verankert",
          },
        ],
      },
      "self-service-erp-connectors": {
        code: "Kern-Integration",
        clientProfile: "Multi-Site-Unternehmensgruppe",
        title:
          "Self-Service-Konnektivität für nahtlose Rücksynchronisation vom Werk in die Konzernfinanzen",
        duration: "Integrationsschicht",
        region: "Enterprise Core",
        challenge:
          "Eine moderne Betriebssoftware neben bestehenden Finanzbuchhaltungen erforderte bisher teure Spezial-Middleware je neuem Werk.",
        execution:
          "Gesteuerter Connector Hub für APIs, Dateien, Webhooks und lokale Werksagenten mit Feldvorschau, Allowlists und Fehler-Replay.",
        outcomes: [
          {
            value: "Self-Service",
            label: "Administratoren prüfen Mappings und starten fehlgeschlagene Jobs selbst neu",
          },
          {
            value: "Einheitlicher Stack",
            label: "Neue Fabriken schnell über wiederverwendbare Flows anbinden",
          },
          {
            value: "Abgestimmt",
            label: "Arbeitsstunden, Material und Belege fließen revisionssicher ins ERP",
          },
        ],
      },
    },
  },
  blogPage: {
    hero: {
      eyebrow: "Gigasys Blog & Perspektiven",
      headline: ["Praxisnahe Impulse für", "verlässliche Industriebetriebe."],
      subtitle:
        "Kompakte Fachartikel über Monitoring-as-a-Service (MaaS), Anlagenzuverlässigkeit, Offline-Mobilität, Prozesssicherheit und Enterprise AI.",
      ctaLabel: "MaaS-Lösung ansehen",
      stats: [
        { value: "MaaS", label: "Perspektiven zur Zustandsüberwachung als Service" },
        { value: "Betrieb", label: "Praxisberichte zu Wartung, Mobil, Safety & KI" },
      ],
    },
    eyebrow: "Fachbeiträge",
    headline: "Aktuelle Analysen & Fähigkeitsberichte.",
    allCategoriesLabel: "Alle",
    categoryLabels: {
      "MaaS & Telemetry": "MaaS & Telemetrie",
      "Plant Reliability": "Anlagenzuverlässigkeit",
      "Field Mobility": "Feldmobilität",
      "Enterprise AI": "Enterprise AI",
    },
    takeawaysHeading: "Zentrale Erkenntnisse",
    hideSummary: "Zusammenfassung ausblenden",
    showSummary: "Kernaussagen",
    bottomEyebrow: "MaaS & Plattform-Fähigkeiten vertiefen",
    bottomHeadline:
      "Erfahren Sie, wie Gigasys MaaS werksübergreifende Verfügbarkeit stärkt.",
    bottomCta: "Mit unserem Team sprechen",
    posts: {
      "maas-monitoring-strategic-capability": {
        publishedDate: "Dezember 2026",
        readTime: "4 Min. Lesezeit",
        title:
          "Warum Monitoring-as-a-Service (MaaS) der schnellste Weg zu werksübergreifender Transparenz ist",
        excerpt:
          "Viele Konzerne schieben kontinuierliche Zustandsüberwachung aus Angst vor Systemumbauten auf. Eigenständiges MaaS liefert sofortige Diagnose und SLA-Klarheit.",
        keyTakeaways: [
          "Trennt echte Maschinenschäden sauber von kurzzeitigen Gateway-Unterbrechungen.",
          "Belässt Not-Aus- und Sicherheitsverriegelungen strikt in den lokalen Steuerungen.",
          "Leitet verifizierte Vorfälle direkt in Wartungsaufträge und Ersatzteilbuchungen.",
        ],
        author: "Gigasys MaaS & Operations Team",
      },
      "skill-gated-safety-execution": {
        publishedDate: "Dezember 2026",
        readTime: "3 Min. Lesezeit",
        title:
          "Unqualifizierte Arbeitseinsätze durch automatische Zertifikatsprüfung verhindern",
        excerpt:
          "Die Prüfung aktueller LOTO- und Hochspannungsnachweise vor Arbeitsbeginn schützt Mitarbeiter, erhält Garantien und vereinfacht Sicherheitsaudits.",
        keyTakeaways: [
          "Automatische Qualifikationsprüfung blockiert unbefugten Aufgabenstart.",
          "Schichtbücher und Fremdfirmen-Freigaben direkt an der Anlagenakte.",
          "Geofence-Zeiterfassung koppelt Stunden sauber an aktive Arbeitsaufträge.",
        ],
        author: "Gigasys Workforce & Safety Praxis",
      },
      "honest-offline-frontline-sync": {
        publishedDate: "November 2026",
        readTime: "4 Min. Lesezeit",
        title:
          "Ehrliche Offline-Mobilität entwickeln, der Werkstattteams wirklich vertrauen",
        excerpt:
          "Techniker in Untergeschossen und Außenstationen brauchen Apps, die Eingaben zuverlässig lokal sichern und erst nach Serverbestätigung als übertragen markieren.",
        keyTakeaways: [
          "Transparente Warteschlangen trennen Entwürfe klar von bestätigten Buchungen.",
          "Barcode- und QR-Scans verhindern Eingabefehler unter Zeitdruck.",
          "Beweisfotos und E-Signaturen bleiben dauerhaft am Auftrag gebunden.",
        ],
        author: "Gigasys Frontline Mobile Gruppe",
      },
      "four-eyes-equipment-handback": {
        publishedDate: "November 2026",
        readTime: "3 Min. Lesezeit",
        title:
          "Wiederanlauf-Risiken durch doppelte elektronische Abnahme ausschalten",
        excerpt:
          "Vor Rückgabe gewarteter Produktions- oder Pharmaanlagen braucht es abgeschlossene Checklisten, gebuchte Teile und eine formale zweite Unterschrift.",
        keyTakeaways: [
          "Checklisten, Messwerte, Teileausgaben und Doppelsignatur auf einer Ansicht.",
          "Vermeidet nachträgliche Dokumentenzusammenstellung vor Audits.",
          "Erfasst reale Arbeits- und Materialkosten exakt in der Lebenszyklusakte.",
        ],
        author: "Gigasys Asset Reliability Team",
      },
      "unifying-plant-maintenance-and-production": {
        publishedDate: "Oktober 2026",
        readTime: "5 Min. Lesezeit",
        title:
          "Instandhaltungsstatus mit Lieferzusagen und Anlagenkapazität abstimmen",
        excerpt:
          "Liefertermine platzen, wenn der Vertrieb geplante Stillstände oder Teileengpässe nicht sieht. Echtzeit-Transparenz verbindet Zusage und Hallenrealität.",
        keyTakeaways: [
          "Auftragsannahme prüft Maschinenstatus und Materialverfügbarkeit zeitgleich.",
          "Zählertrigger warnen Planer frühzeitig vor drohenden Terminverschiebungen.",
          "Nahtlose ERP-Synchronisation verhindert manuelle Doppelerfassung.",
        ],
        author: "Gigasys Enterprise Integration Praxis",
      },
      "grounded-voice-ai-enterprise-ops": {
        publishedDate: "Oktober 2026",
        readTime: "4 Min. Lesezeit",
        title:
          "SOP-basierte Sprach-KI unter 500 ms für Industrie- und Servicebetrieb",
        excerpt:
          "Reaktionsschnelle Sprachassistenten lösen Bestandsabfragen und Ersttriage in Echtzeit – strikt gestützt auf freigegebene Dokumente unter Teamleiter-Aufsicht.",
        keyTakeaways: [
          "Streaming-Spracharchitektur hält Latenzen für flüssige Gespräche unter 500 ms.",
          "Jede genannte Anleitung verweist eindeutig auf geprüfte interne SOPs.",
          "Live-Mithören erlaubt jederzeitige Übernahme bei komplexen Fällen.",
        ],
        author: "Gigasys Applied AI Praxis",
      },
    },
  },
  insightsPage: {
    hero: {
      eyebrow: "Plattform-Fähigkeiten & Architektur-Briefs",
      headline: ["Ingenieursdisziplin von der", "Telemetrie bis zur Abnahme."],
      subtitle:
        "Technische Leitfäden zur Trennung von Zustand und Signalaktualität im MaaS, ehrlichen Offline-Synchronisation, frühen Sicherheit und skalierbaren Branchenpaketen.",
      ctaLabel: "Produktfähigkeiten ansehen",
      stats: [
        { value: "MaaS 24/7", label: "Zustandsintelligenz & SLA-Governance" },
        { value: "99,99 %", label: "Verfügbarkeits-SLA für Werksanwendungen" },
      ],
    },
    eyebrow: "Fähigkeits-Briefings",
    headline: "Architekturprinzipien & operative Leitfäden.",
    allCategoriesLabel: "Alle",
    categoryLabels: {
      "MaaS & Telemetry": "MaaS & Telemetrie",
      "Mobile & Field": "Mobil & Feld",
      "Unified Operations": "Unified Operations",
      "Safety & AI": "Safety & KI",
    },
    guaranteesHeading: "Zentrale Systemgarantien",
    hideGuarantees: "Garantien ausblenden",
    showGuarantees: "Garantien lesen",
    bottomEyebrow: "Technische Evaluierung",
    bottomHeadline:
      "Vereinbaren Sie einen auf Ihren Anlagenpark und Ihre Abläufe zugeschnittenen Walkthrough.",
    bottomCta: "Walkthrough buchen",
    papers: {
      "maas-condition-vs-freshness": {
        issueCode: "MaaS-Brief",
        publishedDate: "2026",
        readTime: "8 Min. Lesezeit",
        title:
          "Warum Leitwarten Anlagengesundheit strikt von Datenaktualität trennen müssen",
        thesisQuote:
          "Einen stummen Sensor als ‚gesund‘ anzuzeigen verdeckt Ausfälle; ein offline gegangenes Gateway als ‚Explosion‘ zu werten verursacht teure Fehlfahrten.",
        abstract:
          "Technischer Leitfaden zur Trennung von schreibgeschützter Edge-Pufferung, Erkennung veralteter Signale und Zustandsregeln bei voller SPS-Autonomie.",
        keyFindings: [
          "Explizite Veraltens-Status verhindern trügerisch grüne Dashboards bei Netzausfall.",
          "Lokales Store-and-Forward sichert Messwellen und Spitzenwerte durch Ausfälle.",
          "Korrelierte Vorfallsbündelung stoppt Alarmfluten bei sauberer Eskalation.",
        ],
        authors: "Gigasys Systems & Telemetrie-Architektur",
      },
      "configurable-industry-packs": {
        issueCode: "Plattform-Guide",
        publishedDate: "2026",
        readTime: "9 Min. Lesezeit",
        title:
          "Ein konfigurierbarer Kern für Werke, Logistikdepots und Labore",
        thesisQuote:
          "Fabriken, Frachtdepots und Labore teilen dieselben Grundmechaniken – Auftrag, Team, Bestand, Beleg – nur Vokabular und Freigaben ändern sich.",
        abstract:
          "Wie die Trennung von mandantenisoliertem Betriebskern und Metadaten-Branchenpaketen standortübergreifende Systemzersplitterung beseitigt.",
        keyFindings: [
          "Standortbezogene Terminologie passt sich Werk, Hof, Klinik oder Lager an.",
          "Metadaten-Erweiterungen entwickeln Datenerfassung ohne Code-Abspaltung fort.",
          "Connector Hub belässt bestehende Konzern-ERPs als führendes Buchungssystem.",
        ],
        authors: "Gigasys Plattform-Engineering",
      },
      "frontline-offline-integrity": {
        issueCode: "Mobile-Architektur",
        publishedDate: "2026",
        readTime: "7 Min. Lesezeit",
        title:
          "Deterministische Offline-Warteschlangen auf dem Shopfloor ohne Datenverlust",
        thesisQuote:
          "Eine Offline-App darf niemals behaupten, ein Werk hätte eine Materialbuchung empfangen, während drei Etagen tiefer der Funk abgerissen ist.",
        abstract:
          "Architekturprinzipien hinter Gigasys Frontline: Qualifikations-Gates, QR-Scan-Verifizierung, Geofencing und eindeutige Sync-Quittungen.",
        keyFindings: [
          "Lokale Warteschlangen zeigen präzise den Aussteh-Status bis zur Serverquittung.",
          "Barcode-Scans vermeiden fehlerhafte Freitextauswahl unter Zeitdruck.",
          "Pflichtprüfung von Sicherheitszertifikaten vor Öffnen gefährlicher Arbeitsschritte.",
        ],
        authors: "Gigasys Frontline Mobile Gruppe",
      },
      "speed-process-safety-desk": {
        issueCode: "Life Sciences Brief",
        publishedDate: "2026",
        readTime: "10 Min. Lesezeit",
        title:
          "Prozesssicherheit nach links verlagern: Desk-Screening vor dem Reaktor",
        thesisQuote:
          "Thermische Instabilität erst im Technikumsmaßstab zu bemerken kostet Monate; frühes Desk-Screening erkennt Gefahren bei noch variabler Synthese.",
        abstract:
          "Wie Pharma- und Chemieteams SPEED zusammen mit GMP-Kalibrierung und Vier-Augen-Abnahmen auf einer Plattform kombinieren.",
        keyFindings: [
          "Einheitliche Stoessel-, Enthalpie- und Sauerstoffbilanz-Prüfungen für F&E-Routen.",
          "Frühe Markierung risikoreicher Stufen für gezielte Kalorimetrie-Versuche.",
          "Quarantäne-Freigaben sperren Chargen sauber bis zum formalen QA-Beschluss.",
        ],
        authors: "Gigasys Life Sciences & Safety Gruppe",
      },
      "unified-order-to-cash-mrp": {
        issueCode: "Supply & MRP",
        publishedDate: "2026",
        readTime: "8 Min. Lesezeit",
        title:
          "Phantom-Reservierungen zwischen Vertrieb, MRP-Zuschnitt und MRO-Lager stoppen",
        thesisQuote:
          "Ein Lagerfach, das zugleich einem Eilauftrag und einem Notfallstillstand versprochen wird, legt garantiert einen von beiden lahm.",
        abstract:
          "Integration von festen Auftragsreservierungen, Echtzeit-ATP, Wartungskalender-Prüfung und strukturierter Retourenbewertung.",
        keyFindings: [
          "Unveränderliches Materialbuch trennt Regalmengen sauber von Auftragsbindungen.",
          "MRP prüft Anlagenwartungspläne vor Freigabe neuer Fertigungsaufträge.",
          "Dreipunkt-Wareneingangsprüfung verhindert ungeprüfte Lieferantenrechnungen.",
        ],
        authors: "Gigasys Supply-Chain-Engineering",
      },
      "bounded-voice-ai-ops": {
        issueCode: "Applied AI Note",
        publishedDate: "2026",
        readTime: "7 Min. Lesezeit",
        title:
          "Operative Sprach-KI unter 500 ms mit klaren Tool-Grenzen und Eskalation",
        thesisQuote:
          "Nützliche Betriebs-KI beschleunigt SOP-Suche und Störungsannahme unter einer halben Sekunde, überlässt kritische Änderungen aber dem Menschen.",
        abstract:
          "Entwurfsmuster für Giga AI mit Echtzeit-Anbindung an Artikelkataloge, Telefonie, Supervisor-Mithören und Freigabe-Gates.",
        keyFindings: [
          "Streaming-Sprachpipeline hält Antwortzeiten unter 500 Millisekunden.",
          "Jeder Lösungshinweis stützt sich auf freigegebene Unternehmensdokumente.",
          "Flüstermodus ermöglicht lückenlose Aufsicht und Übernahme im Gespräch.",
        ],
        authors: "Gigasys AI & Applied Intelligence",
      },
    },
  },
  careersPage: {
    hero: {
      eyebrow: "Karriere bei Gigasys Technologies",
      headline: ["Systeme entwickeln, die echte", "Weltwirtschaft in Bewegung halten."],
      subtitle:
        "Verstärken Sie unsere Teams für Plattform-Engineering, MaaS-Telemetrie, Qualitätssicherung, Produkt und Applied AI.",
      ctaLabel: "Offene Stellen ansehen",
      stats: [
        { value: "Hyderabad", label: "Zentraler Produkt- & Engineering-Standort (Hybrid)" },
        { value: "USA · Indien", label: "Internationale Zusammenarbeit & Wirkung" },
      ],
    },
    culture: {
      eyebrow: "Engineering-Kultur",
      headline: ["Präzises Handwerk für", "langfristige Zuverlässigkeit."],
      body: "Jedes System, das wir ausliefern, unterstützt Techniker in der Halle, Operatoren in Leitwarten und Disponenten. Wir schätzen klare Architektur, belastbare Verträge und Eigenverantwortung.",
      points: [
        "Direkte Zusammenarbeit mit Betriebs-, Sicherheits- und Werksleitern",
        "Autonome Produkt- und MaaS-Telemetrie-Squads mit hoher Verantwortung",
        "Direkte Prüfung Ihrer Bewerbung durch unsere technischen Leiter",
      ],
      imageAlt: "Zusammenarbeit der Feld- und Engineering-Teams bei Gigasys",
    },
    areas: [
      {
        name: "Plattform-Engineering",
        detail:
          "Entwicklung skalierbarer, auditierbarer Systeme für Instandhaltung, Lager, Personal und Finanzen.",
      },
      {
        name: "MaaS & Edge-Telemetrie",
        detail:
          "Hochzuverlässige Datenerfassung, Korrelation und Leitwarten-Workflows.",
      },
      {
        name: "Qualitäts-Engineering (QA)",
        detail:
          "Absicherung geschäftskritischer Invarianten bei Bestand, Sicherheitssignaturen und Offline-Sync.",
      },
      {
        name: "Produkt & Analyse",
        detail:
          "Übersetzung realer Werks-, Depot- und Laborengpässe in intuitiv nutzbare Workflows.",
      },
      {
        name: "Enterprise Solutions",
        detail:
          "Partnerschaft mit Industrieleitern zur Modernisierung der Anlagenzuverlässigkeit.",
      },
      {
        name: "Applied AI",
        detail:
          "Umsetzung SOP-fundierter Sprachassistenz und geschützter Automatisierung.",
      },
    ],
    openingsSection: {
      eyebrow: "Offene Positionen",
      headline: "Aktuelle Einstiegsmöglichkeiten in Hyderabad.",
      emailGeneralCv: "Initiativbewerbung per E-Mail",
      applyNow: "Jetzt bewerben",
      bottomHeadline: "Sie suchen eine Rolle abseits der ausgeschriebenen Profile?",
      bottomPrefix: "Senden Sie Ihren Lebenslauf direkt an unser Recruiting-Team unter",
      bottomCta: "Recruiting kontaktieren",
      emailSubjectGeneral: "Initiativbewerbung — Gigasys Technologies",
      applySubjectPrefix: "Bewerbung — ",
      applyBodyGreeting: "Hallo Gigasys Recruiting-Team,",
    },
    openings: {
      mern: {
        title: "MERN-Stack-Entwickler (m/w/d)",
        team: "Engineering",
        location: "Hyderabad · Hybrid",
        type: "Vollzeit",
        summary:
          "Architektur zentraler Betriebsmodule für Wartungsausführung, Einsatzplanung, Bestandskontrolle und Audit-Trails.",
      },
      qa: {
        title: "QA-Ingenieur (m/w/d)",
        team: "Qualität",
        location: "Hyderabad · Hybrid",
        type: "Vollzeit",
        summary:
          "End-to-End-Testautomatisierung für Bestandsintegrität, Checklisten, SLA-Abläufe und mobile Zuverlässigkeit.",
      },
      ba: {
        title: "Business Analyst (m/w/d)",
        team: "Produkt",
        location: "Hyderabad · Hybrid",
        type: "Vollzeit",
        summary:
          "Strukturierung klarer digitaler Arbeitsabläufe gemeinsam mit Leitern aus Fertigung, Energie und Pharma.",
      },
      hr: {
        title: "HR Generalist (m/w/d)",
        team: "People Operations",
        location: "Hyderabad",
        type: "Vollzeit",
        summary:
          "Steuerung von technischem Recruiting, Onboarding und Personalbetrieb an unseren wachsenden Standorten.",
      },
      sales: {
        title: "Enterprise Account Executive (m/w/d)",
        team: "Go-to-Market",
        location: "Hyderabad · Reisebereitschaft",
        type: "Vollzeit",
        summary:
          "Gewinnung von Industriekunden in Fertigung und Energie mit Fokus auf messbare Anlagenverfügbarkeit.",
      },
      aiml: {
        title: "AI / ML-Ingenieur (m/w/d)",
        team: "Applied AI",
        location: "Hyderabad · Hybrid",
        type: "Vollzeit",
        summary:
          "Entwicklung dokumentengestützter Wissenssuche, Sprachtriage und Fehlerklassifizierung auf Basis freigegebener SOPs.",
      },
    },
  },
  aboutPage: {
    hero: {
      eyebrow: "Über Gigasys Technologies",
      headline: ["Zuverlässigkeits-Engineering", "für Werke und Flotten."],
      subtitle:
        "Gigasys Technologies Inc (USA) und Gigasys Technologies Pvt Ltd (Indien) entwickeln MaaS-Monitoring, GigaOps, Offline-Mobilität und SPEED-Prozesssicherheit.",
      ctaLabel: "GigaOps & MaaS entdecken",
      stats: [
        { value: "USA & Indien", label: "Standorte Dover, DE (USA) & Hyderabad (Indien)" },
        { value: "MaaS 24/7", label: "Kontinuierliche Anlagentelemetrie & SLA-Steuerung" },
      ],
    },
    principles: {
      eyebrow: "Wie wir bauen & liefern",
      headline: ["Mit genau der Akte starten,", "die vor Ort am schwersten zu führen ist."],
      body: "Industriebetriebe verwalten Wartung, Schichtpläne, Teile, Einkauf und Laborsicherheit oft in getrennten Programmen. Gigasys Technologies ersetzt isolierte Tabellen durch konfigurierbare Module und bindet führende Finanzsysteme sauber an.",
    },
    metrics: [
      {
        value: "MaaS 24/7",
        label: "Eigenständige oder gekoppelte Zustandsüberwachung über verteilte Werke",
      },
      {
        value: "99,99 %",
        label: "Enterprise-Verfügbarkeits-SLA für unternehmenskritischen Betrieb",
      },
      {
        value: "Offline-bereit",
        label: "Belastbare Teamausführung in Funklöchern mit quittierter Rückmeldung",
      },
      {
        value: "USA · Indien",
        label: "Entwicklungs- und Lieferzentren in Dover (Delaware) & Hyderabad",
      },
    ],
    hubs: [
      {
        title: "Hauptsitz & Commercial Operations Dover",
        location: "USA · Gigasys Technologies Inc",
        focus:
          "Executive-Partnerschaften, nordamerikanische Kundenimplementierungen, Governance und SLA-Management.",
      },
      {
        title: "Engineering-, MaaS- & KI-Zentrum Hyderabad",
        location: "Indien · Gigasys Technologies Pvt Ltd",
        focus:
          "Kernentwicklung GigaOps, MaaS-Telemetrielabore, Frontline-Mobile-Teams, SPEED-Sicherheit und 24/7-Betrieb.",
      },
    ],
    charterChapter: {
      chapterCode: "Operating Charter",
      domainLabel: "Transatlantische Produkt- und Lieferkooperation USA & Indien",
      headline: ["Produktpräzision gepaart mit", "operativer Umsetzungskraft."],
      summary:
        "Jede Einführung startet mit strukturierter Standortaufnahme – Abbau überflüssiger Insellösungen, Anbindung bewährter Finanzbücher und Aufbau sauberer Prozesse.",
      metrics: [
        { value: "99,99 %", label: "Angestrebte Plattformverfügbarkeit für Produktionsstandorte" },
        { value: "Site Agile", label: "Schnelle Multi-Site-Rollouts über Metadatenkonfiguration" },
      ],
      ctaLabel: "Unsere Teams kennenlernen",
    },
    orgSection: {
      eyebrow: "Unsere Engineering-Organisation",
      headline: "Ausgerichtet auf Bediener, Planer und Werksleiter.",
      engageTeam: "Team einbinden",
    },
    teams: [
      {
        name: "Produktarchitektur",
        role: "Fähigkeitsgrenzen & Branchenlösungen",
        focus:
          "Definition klarer Arbeitsabläufe, Verantwortlichkeiten, Compliance-Spuren und einheitlicher Abschlussbelege.",
      },
      {
        name: "Plattform & MaaS-Engineering",
        role: "Core SaaS, Telemetrie & Sicherheit",
        focus:
          "Mandantentrennung, unveränderliche Bücher, Edge-Pufferung, Self-Service-Integration und 99,99 % Laufzeit.",
      },
      {
        name: "Frontline Mobile & Offline",
        role: "Ausführung am Einsatzort",
        focus:
          "Deterministische Online-/Offline-Workflows für Rundgänge, Teileausgabe, Geofence-Stempel und Signaturen.",
      },
      {
        name: "Implementierung & Beratung",
        role: "Von der Analyse bis zum Go-Live",
        focus:
          "Direkte Begleitung in Werken, Depots und Laboren bis zur vollständigen systemischen Übernahme.",
      },
    ],
  },
  contactPage: {
    hero: {
      eyebrow: "Kontakt zu Gigasys Technologies",
      headline: ["Bringen Sie ein Werk, einen Prozess", "und Tools zum Vereinfachen mit."],
      subtitle:
        "Wenden Sie sich an Gigasys Technologies Inc in Dover (USA) oder Gigasys Technologies Pvt Ltd in Hyderabad (Indien). Direkt erreichbar unter connect@gigasystech.com oder +91-6303162096.",
    },
    form: {
      eyebrow: "Direkte Projektanfrage",
      headline: "Standort-Walkthrough oder Demo anfordern.",
      focusLabel: "Gewünschter Schwerpunkt",
      practiceOptions: [
        "GigaOps Betriebsplattform",
        "Monitoring-as-a-Service (MaaS)",
        "Frontline Mobile Offline-App",
        "SPEED Prozesssicherheits-Screening",
        "Unified Core & Konnektor-Integration",
        "Giga AI & Digital-Suite",
      ],
      nameLabel: "Ihr Name *",
      namePlaceholder: "Vor- und Nachname",
      orgLabel: "Unternehmen / Werk",
      orgPlaceholder: "Organisation",
      emailLabel: "Geschäftliche E-Mail *",
      emailPlaceholder: "sie@unternehmen.de",
      scopeLabel: "Standorte, Anlagen & operative Ziele",
      scopePlaceholder:
        "Schildern Sie kurz, ob Sie GigaOps Instandhaltung, MaaS-Telemetrie, Frontline Mobile oder SPEED prüfen...",
      submitBtn: "Anfrage vorbereiten & per E-Mail senden",
      submitted: {
        badge: "Briefing vorbereitet",
        thankYouPrefix: "Vielen Dank, ",
        bodyPart1: "Ihre Anfrage zum Bereich ",
        bodyForOrgPrefix: "für ",
        bodyPart2:
          "ist bereit. Sie können unserem Engineering-Team direkt schreiben unter ",
        bodyPart3: "oder anrufen unter ",
        resetBtn: "Weitere Anfrage erstellen",
        emailSubjectPrefix: "Anfrage: ",
      },
    },
    hubs: [
      {
        region: "Hauptsitz Vereinigte Staaten",
        city: "Dover, Delaware",
        entity: "Gigasys Technologies Inc",
        address: "8 The Green, Suite B, Dover, DE 19901, USA",
        officeSuffix: " Büro",
      },
      {
        region: "Entwicklungs- & Betriebszentrum Indien",
        city: "Hyderabad, Indien",
        entity: "Gigasys Technologies Pvt Ltd",
        address:
          "103, New Mark House, Patrika Nagar, HITEC City, Hyderabad, Telangana 500081, India",
        officeSuffix: " Büro",
      },
    ],
  },
};
