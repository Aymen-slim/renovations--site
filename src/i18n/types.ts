export type Locale = "no" | "en";

export type ProjectScopeId = "bathroom" | "kitchen" | "full_home" | "surfaces";
export type FinishTierId = "basis" | "architect" | "bespoke";
export type TimelineId = "asap" | "two_months" | "flexible";
export type AddonId = "electrical" | "wetroom_bvn" | "custom_joinery" | "structural";

export interface HeroBeatCopy {
  id: string;
  navLabel: string;
  kicker?: string;
  title: string;
  body: string;
  specs: string[];
}

export interface ServiceItemCopy {
  id: ProjectScopeId;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  imageAlt: string;
  typicalDuration: string;
  startingPriceLabel: string;
  complianceTag: string;
  deliverables: string[];
}

export interface BeforeAfterProjectCopy {
  id: string;
  location: string;
  title: string;
  scopeSummary: string;
  areaLabel: string;
  durationLabel: string;
  budgetLabel: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface PricingTierCopy {
  id: FinishTierId;
  name: string;
  tagline: string;
  pricePerSqm: string;
  bestFor: string;
  included: string[];
  highlighted?: boolean;
}

export interface TestimonialCopy {
  quote: string;
  author: string;
  project: string;
}

export interface FaqItemCopy {
  question: string;
  answer: string;
}

export interface Dictionary {
  meta: {
    brandName: string;
    orgNumber: string;
    cityRegion: string;
    phone: string;
    email: string;
    address: string;
    hours: string;
    pageTitles: {
      home: string;
      services: string;
      pricing: string;
      contact: string;
    };
  };
  nav: {
    home: string;
    services: string;
    pricing: string;
    contact: string;
    primaryCta: string;
    openMenu: string;
    closeMenu: string;
    switchLangAria: string;
  };
  hero: {
    eyebrow: string;
    beats: HeroBeatCopy[];
    secondaryLink: string;
    scrollProgressLabel: string;
  };
  funnel: {
    headerBadge: string;
    title: string;
    subtitle: string;
    stepOf: string;
    step1Label: string;
    step2Label: string;
    step3Label: string;
    areaLabel: string;
    timelineLabel: string;
    timelines: Record<TimelineId, string>;
    scopes: Record<ProjectScopeId, { label: string; hint: string }>;
    nextStep: string;
    backStep: string;
    estimateHeading: string;
    durationHeading: string;
    weeksUnit: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    submitCta: string;
    openFullCalculator: string;
    validationName: string;
    validationContact: string;
    successTitle: string;
    successBody: string;
    referenceLabel: string;
    bookDetailedLink: string;
    startOver: string;
    disclaimer: string;
  };
  trustStrip: {
    items: { label: string; detail: string }[];
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subtext: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    projects: BeforeAfterProjectCopy[];
  };
  homeServices: {
    heading: string;
    subtext: string;
    viewAllLink: string;
    exploreLabel: string;
  };
  process: {
    eyebrow: string;
    heading: string;
    subtext: string;
    steps: {
      code: string;
      duration: string;
      title: string;
      body: string;
    }[];
  };
  homePricing: {
    heading: string;
    subtext: string;
    ctaLabel: string;
    rows: {
      scope: string;
      typicalSize: string;
      priceBand: string;
      timeline: string;
    }[];
  };
  testimonials: {
    heading: string;
    items: TestimonialCopy[];
  };
  finalCta: {
    heading: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  servicesPage: {
    eyebrow: string;
    heading: string;
    subtext: string;
    deliverablesHeading: string;
    estimateThisCta: string;
    bookInspectionCta: string;
    standardsHeading: string;
    standardsBody: string;
    standardsBadges: string[];
    items: ServiceItemCopy[];
  };
  pricingPage: {
    eyebrow: string;
    heading: string;
    subtext: string;
    tiers: PricingTierCopy[];
    calculator: {
      heading: string;
      subtext: string;
      scopeLabel: string;
      tierLabel: string;
      areaLabel: string;
      addonsLabel: string;
      addons: Record<AddonId, { label: string; costHint: string }>;
      resultHeading: string;
      rangeLabel: string;
      timelineLabel: string;
      vatNote: string;
      lockEstimateCta: string;
    };
    faqHeading: string;
    faqs: FaqItemCopy[];
  };
  contactPage: {
    eyebrow: string;
    heading: string;
    subtext: string;
    directTitle: string;
    responseSla: string;
    serviceAreaTitle: string;
    serviceAreas: string[];
    attachedEstimateTitle: string;
    clearEstimate: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      municipalityLabel: string;
      municipalityPlaceholder: string;
      scopeLabel: string;
      visitWindowLabel: string;
      visitWindows: string[];
      notesLabel: string;
      notesPlaceholder: string;
      submitCta: string;
      requiredError: string;
      emailOrPhoneError: string;
      successTitle: string;
      successBody: string;
      referenceLabel: string;
      copySummary: string;
      copiedSummary: string;
      newRequest: string;
    };
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    contactTitle: string;
    credentialsTitle: string;
    credentials: string[];
    copyright: string;
  };
}
