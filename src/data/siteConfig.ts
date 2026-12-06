export interface StatItem {
  id: string;
  label: string;
  value: string;
  verified: boolean;
}

export interface NavChildItem {
  label: string;
  path: string;
  description: string;
}

export interface NavItem {
  label: string;
  path: string;
  children?: NavChildItem[];
}

export interface PageMeta {
  title: string;
  description: string;
}

export const siteConfig = {
  companyName: "TRM Sourcing",
  wordmark: "TRM SOURCING",
  tagline: "Trust. Reliability. Quality.",
  announcementText: "TRUST. RELIABILITY. QUALITY. | Dhaka, Bangladesh",
  locationShort: "Dhaka, Bangladesh",
  subTagline: "Your Sustainable Sourcing Partner in Apparel & Accessories",
  logoImage: "/assets/aistudio/trm_sourcing_logo_a89ad5e3.jpg",
  proprietor: {
    name: "Rakib Hossain",
    role: "Proprietor",
    linkedin: "https://www.linkedin.com/in/rakibhossain363",
  },
  contact: {
    phone1: "+8801722063010",
    phone1Display: "+88 01722 063 010",
    phone1Whatsapp: true,
    phone2: "+8801568081814",
    phone2Display: "+88 01568 081 814",
    email: "trmsourcing@gmail.com",
    address:
      "35/A, Road-04, Block-A, Monsurabad Housing, Adabor, Mohammadpur, Dhaka-1207, Bangladesh",
    linkedin: "https://www.linkedin.com/in/rakibhossain363",
  },
  // Only stats with verified: true are rendered on the UI.
  // Seeded with verified: false so no unproven claims appear.
  stats: [
    {
      id: "partner-mills",
      label: "Vetted Manufacturing Partners",
      value: "Verified Network",
      verified: false,
    },
    {
      id: "on-time-dispatch",
      label: "On-Schedule Dispatch",
      value: "Tracked Delivery",
      verified: false,
    },
    {
      id: "trim-categories",
      label: "Accessories & Trims Range",
      value: "Full Spectrum",
      verified: false,
    },
  ] satisfies StatItem[],
  navigation: [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Applications", path: "/applications" },
    {
      label: "Company",
      path: "/company",
      children: [
        {
          label: "About",
          path: "/company",
          description: "Company overview, sourcing philosophy, and Dhaka operations",
        },
        {
          label: "Owner Profile",
          path: "/owner",
          description: "Leadership profile for Proprietor Rakib Hossain",
        },
        {
          label: "Projects",
          path: "/projects",
          description: "Dedicated sustainability and trade initiatives",
        },
      ],
    },
    { label: "Sustainability", path: "/sustainability" },
    { label: "Downloads", path: "/downloads" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact", path: "/contact" },
  ] satisfies NavItem[],
  heroShowcases: [
    {
      id: "trims",
      title: "Garment Trims & Hardware",
      caption: "Woven labels, metal fasteners, zippers, and sewing threads",
      image: "/src/assets/images/hero_garment_trims_1796139954963.jpg",
      alt: "Woven apparel labels, brushed metal snap buttons, zipper, and indigo thread spools on travertine",
    },
    {
      id: "inspection",
      title: "Quality Inspection & Merchandising",
      caption: "Inline fabric verification, gauge checks, and swatch matching",
      image: "/src/assets/images/hero_apparel_inspection_1796139955418.jpg",
      alt: "Quality specialist inspecting folded knitwear and textile swatches with precision calipers",
    },
    {
      id: "packaging",
      title: "Labels, Tags & Elastics",
      caption: "Hang tags, satin care labels, woven elastics, and eyelets",
      image: "/src/assets/images/division_packaging_trims_1796139956046.jpg",
      alt: "Embossed paper hang tags, care labels, woven elastic bands, and metal eyelets",
    },
  ],
  capabilities: [
    {
      id: "competitive-sourcing",
      number: "01",
      title: "Direct Factory & Mill Sourcing",
      description:
        "Coordinated procurement across Dhaka's garment and accessories ecosystem to keep unit costing transparent and reliable.",
      span: "lg:col-span-2",
    },
    {
      id: "quality-control",
      number: "02",
      title: "Consistent Quality Checks",
      description:
        "Colorfastness, shade continuity, and dimensional checks managed from initial sample strike-off through bulk dispatch.",
      span: "lg:col-span-2",
    },
    {
      id: "reliable-scheduling",
      number: "03",
      title: "Reliable Production Scheduling",
      description:
        "Structured follow-up with manufacturing units so trims and finished apparel arrive aligned with factory cut dates.",
      span: "lg:col-span-2",
    },
    {
      id: "sustainable-materials",
      number: "04",
      title: "Sustainable Material Options",
      description:
        "Sourcing support for recycled paper packaging, natural fasteners, and lower-impact textile components.",
      span: "lg:col-span-3",
    },
    {
      id: "end-to-end-coordination",
      number: "05",
      title: "Single-Point Merchandising",
      description:
        "Unified communication in Dhaka from specification intake and costing sheets to sampling approvals and consolidated delivery.",
      span: "lg:col-span-3",
    },
  ],
  processSteps: [
    {
      step: "01",
      tag: "Requirement",
      title: "Specification & Tech Pack Intake",
      detail: "Review garment BOM, trim dimensions, Pantone references, and target quantities.",
    },
    {
      step: "02",
      tag: "Costing",
      title: "Quotation & Lead-Time Plan",
      detail: "Transparent unit pricing, MOQs, and sampling calendar delivered for review.",
    },
    {
      step: "03",
      tag: "Sampling",
      title: "Proto & Pre-Production Approval",
      detail: "Physical trim cards, lab dips, and pre-production samples verified before bulk.",
    },
    {
      step: "04",
      tag: "Delivery",
      title: "Inline QC & Final Dispatch",
      detail: "Batch inspection, carton labeling, and timely delivery to your sewing floor.",
    },
  ],
  divisions: [
    {
      id: "trims",
      label: "Garment Accessories",
      headline: "Complete Trims & Packaging Supply",
      summary:
        "From woven main labels and printed care tags to zippers, buttons, drawcords, and poly/paper packaging sourced to exact buyer specifications.",
      highlights: [
        "Woven, satin, and heat-transfer labels",
        "Embossed hang tags and barcode stickers",
        "Metal snap buttons, eyelets, and zippers",
        "Elastic tapes, drawcords, and sewing threads",
      ],
      ctaLabel: "Explore Products",
      ctaPath: "/products",
    },
    {
      id: "apparel",
      label: "Apparel Sourcing",
      headline: "Knit, Woven & Denim Coordination",
      summary:
        "Structured apparel sourcing from Bangladesh manufacturers with hands-on merchandising oversight across pattern development, fabric booking, and garment finishing.",
      highlights: [
        "Knitwear, jersey, fleece, and polo programs",
        "Woven shirts, trousers, and outerwear",
        "Fabric sourcing and trim synchronization",
        "Inline and pre-shipment quality follow-up",
      ],
      ctaLabel: "View Applications",
      ctaPath: "/applications",
    },
    {
      id: "projects",
      label: "Special Projects",
      headline: "Beyond Conventional Sourcing",
      summary:
        "Dedicated initiatives led alongside TRM Sourcing focusing on circular bioconversion and AI-assisted retail fintech research in Bangladesh.",
      highlights: [
        "Black Soldier Fly circular organic-waste project",
        "Trade GoalsBD AI-powered stock trading & financial literacy project",
        "Sustainability-oriented material exploration",
      ],
      ctaLabel: "Explore Projects",
      ctaPath: "/projects",
    },
  ],
  projects: [
    {
      slug: "black-soldier-fly",
      path: "/projects/black-soldier-fly",
      title: "Black Soldier Fly Initiative",
      category: "Circular Bio-Conversion",
      summary:
        "An exploratory sustainability initiative focused on organic waste bioconversion into high-value agricultural inputs and circular resource recovery.",
    },
    {
      slug: "trade-goalsbd",
      path: "/projects/trade-goalsbd",
      title: "Trade GoalsBD",
      category: "FinTech & AI Research",
      summary:
        "Development of an AI-powered retail stock trading system for Bangladesh using machine learning, sentiment analysis, ৳100 micro-investing, and step-by-step investor education.",
      reportPdf: "/assets/aistudio/Trade_GoalsBD_c6ae00cb.pdf",
    },
  ],
  seo: {
    "/": {
      title: "TRM Sourcing — Apparel & Garments Accessories Sourcing | Dhaka",
      description:
        "TRM Sourcing is a Bangladesh-based apparel and garments accessories sourcing company in Dhaka. Trust. Reliability. Quality.",
    },
    "/products": {
      title: "Products — Garment Accessories & Trims | TRM Sourcing",
      description:
        "Explore garment accessories, woven labels, hang tags, zippers, buttons, elastics, and packaging sourced by TRM Sourcing in Dhaka, Bangladesh.",
    },
    "/applications": {
      title: "Applications — Apparel & Industrial Uses | TRM Sourcing",
      description:
        "Discover how TRM Sourcing supports knitwear, woven garments, denim, and outerwear manufacturing lines with tailored trims and apparel sourcing.",
    },
    "/company": {
      title: "About Company — TRM Sourcing | Dhaka, Bangladesh",
      description:
        "Learn about TRM Sourcing, our Dhaka operations, and our commitment to Trust, Reliability, and Quality in apparel and accessories sourcing.",
    },
    "/owner": {
      title: "Owner Profile — Rakib Hossain | TRM Sourcing",
      description:
        "Meet Rakib Hossain, Proprietor of TRM Sourcing in Dhaka, Bangladesh. Connect directly for apparel and garment accessories sourcing.",
    },
    "/projects": {
      title: "Projects — Initiatives & Ventures | TRM Sourcing",
      description:
        "Explore dedicated ventures and initiatives associated with TRM Sourcing, including Black Soldier Fly and Trade GoalsBD.",
    },
    "/projects/black-soldier-fly": {
      title: "Black Soldier Fly Project | TRM Sourcing",
      description:
        "Overview of the Black Soldier Fly circular organic-waste bioconversion initiative.",
    },
    "/projects/trade-goalsbd": {
      title: "Trade GoalsBD — AI-Powered Stock Trading Project | TRM Sourcing",
      description:
        "BBA Finance research project by Rakib Hossain on an AI-powered retail stock trading and financial education platform for Bangladesh using ML and sentiment analysis.",
    },
    "/sustainability": {
      title: "Sustainability — Responsible Sourcing | TRM Sourcing",
      description:
        "Learn how TRM Sourcing approaches responsible material selection, waste reduction, and transparent supply-chain practices in Bangladesh.",
    },
    "/downloads": {
      title: "Downloads — Catalogs & Specification Sheets | TRM Sourcing",
      description:
        "Access TRM Sourcing company overview documents, trim specification checklists, and sourcing request templates.",
    },
    "/gallery": {
      title: "Gallery — Garment Trims & Studio Visuals | TRM Sourcing",
      description:
        "Browse visuals of garment accessories, woven labels, metal hardware, and quality inspection workflows from TRM Sourcing.",
    },
    "/contact": {
      title: "Contact & Request Quote | TRM Sourcing",
      description:
        "Contact TRM Sourcing in Dhaka, Bangladesh via WhatsApp, phone, email, or our quote request form for apparel and garment accessories sourcing.",
    },
  } satisfies Record<string, PageMeta>,
};
