export interface NavLink {
  label: string;
  href: string;
}

export interface SiteContent {
  brandName: string;
  shortName: string;
  tagline: string;
  logoMarkPath: string;
  logoWordmarkPath: string;
  faviconPath: string;
  ogImagePath: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  nav: NavLink[];
  footerLinks: NavLink[];
  seo: {
    titleTemplate: string;
    defaultTitle: string;
    defaultDescription: string;
  };
}

export interface TocItem {
  id: string;
  label: string;
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: NavLink;
    secondaryCta: NavLink;
    statusPills: string[];
    schematicImage: string;
    pipelineImage: string;
  };
  sections: {
    capabilitiesTitle: string;
    capabilitiesSubtitle: string;
    methodologyTitle: string;
    methodologySubtitle: string;
    deliverablesTitle: string;
    inquiryTitle: string;
  };
  toc: TocItem[];
  seo: {
    title: string;
    description: string;
  };
}

export interface CapabilityPillar {
  id: string;
  title: string;
  summary: string;
  image: string;
  highlights: string[];
}

export interface CapabilitiesContent {
  pageTitle: string;
  pageSubtitle: string;
  pillars: CapabilityPillar[];
}

export interface MethodItem {
  code: string;
  title: string;
  summary: string;
}

export interface DeliverableItem {
  title: string;
  description: string;
}

export interface MethodologyContent {
  tocLabel: string;
  previewImages: {
    feaCfd: string;
    toleranceStackup: string;
  };
  methods: MethodItem[];
  deliverables: DeliverableItem[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  image: string;
  specs: ProductSpec[];
}

export interface ProductsContent {
  pageTitle: string;
  pageSubtitle: string;
  categories: string[];
  items: ProductItem[];
}

export interface InquiryContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  intentPills: string[];
  fields: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    volumeLabel: string;
    volumePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
  };
  submitLabel: string;
  submittingLabel: string;
  confirmation: {
    title: string;
    message: string;
  };
}
