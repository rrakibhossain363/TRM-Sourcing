export interface FounderOffering {
  id: string;
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaPath: string;
}

export interface FounderMilestone {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
}

export interface FounderEducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface FounderGalleryPhoto {
  id: string;
  category:
    | "Leadership & Academic"
    | "Family & Celebrations"
    | "Travel & Outdoors"
    | "Architecture & Lens";
  title: string;
  caption: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export const founderPortfolio = {
  businessEmail: "trmsourcing@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/rakibhossain363",
  hero: {
    kicker: "Founder · Commercial Export & Finance Graduate",
    headline: "Rakib Hossain",
    subheadline:
      "Bridging garment accessories sourcing, export commercial documentation, and applied financial research from Dhaka, Bangladesh.",
    shortBio:
      "Commerce and Finance BBA graduate from East West University, serving as Founder of TRM Sourcing and Executive – Business Development at Meem Enterprise while supporting Commercial (Export) documentation and coordination at Fakir Fashion Limited.",
    primaryPortrait: "/assets/aistudio/20251215_171320_cc98786b.jpg",
    candidPortrait: "/assets/aistudio/FB_IMG_1745780406329_64479019.jpg",
    thesisPortrait: "/assets/aistudio/20251215_172846_4149d5a6.jpg",
    mentorPortrait: "/assets/aistudio/20251215_140838__2__2333bcd6.jpg",
  },
  credentialsBar: [
    "East West University · BBA Finance",
    "TRM Sourcing · Founder",
    "Fakir Fashion Ltd · Export Commercial Support",
    "Meem Enterprise · Business Development",
    "Guinness World Record Holder (2016)",
  ],
  pullQuotes: [
    {
      quote:
        "Skilled in preparing and auditing transaction records, planning operational workflows, and coordinating bulk garment accessories orders across suppliers and buyers.",
      attribution: "Commercial & Supply Chain Focus",
      detail: "MS Office · Google Workspace · Xero Accounting",
    },
    {
      quote:
        "Analyzed structured financial survey data across 58 respondents (50 non-investors) to design an inclusive ৳100 micro-investing and Bengali investor-education blueprint.",
      attribution: "Trade GoalsBD Academic Research",
      detail: "Department of Business Administration · East West University",
    },
  ],
  offerings: [
    {
      id: "accessories-sourcing",
      number: "01",
      title: "Garment Accessories & Trims",
      description:
        "End-to-end merchandising for woven labels, hang tags, zippers, buttons, elastic webbings, and export cartons with physical sample sign-off before bulk dispatch.",
      ctaLabel: "Browse 16 Accessories",
      ctaPath: "/products",
    },
    {
      id: "commercial-export",
      number: "02",
      title: "Commercial Export & Auditing",
      description:
        "Accurate commercial documentation, order & transaction record auditing, compliance verification, and cross-functional banking and stakeholder coordination.",
      ctaLabel: "Discuss an Order",
      ctaPath: "/contact",
    },
    {
      id: "research-ventures",
      number: "03",
      title: "FinTech & Sustainability Research",
      description:
        "Applied financial research (Trade GoalsBD AI stock platform blueprint) and circular organic bioconversion initiatives tailored for Bangladesh.",
      ctaLabel: "Explore Projects",
      ctaPath: "/projects",
    },
  ] satisfies FounderOffering[],
  shortBioParagraphs: [
    "Rakib Hossain is the Founder of TRM Sourcing in Dhaka, Bangladesh, focused on transparent garment accessories sourcing, dependable buyer care, and structured pre-production sampling.",
    "Alongside leading TRM Sourcing, he brings practical expertise in Commercial (Export) documentation, order auditing, and stakeholder coordination using Microsoft Office, Google Workspace, and Xero Accounting Software.",
  ],
  longBioParagraphs: [
    "A Commerce and Finance BBA graduate from East West University (Major in Finance, 2025), Rakib began building hands-on operational discipline early in banking compliance—serving as Front Desk Officer at Meem Enterprise's Islami Bank Bangladesh PLC Agent Banking Outlet from November 2020 to February 2022, where he verified customer KYC records, processed inward remittances, and coordinated directly with head office.",
    "Since January 2026, he has served as Executive – Business Development at Meem Enterprise (Garment Accessories Division) in Dhaka, preparing commercial documentation, aligning suppliers across bulk order workflows, and supporting Commercial (Export) coordination at Fakir Fashion Limited.",
    "As Founder of TRM Sourcing, he pairs commercial accuracy with personal accountability—reviewing buyer tech packs, coordinating strike-offs and trim cards, and exploring high-impact initiatives such as his EWU Finance thesis Trade GoalsBD and the Black Soldier Fly circular bioconversion project.",
  ],
  experience: [
    {
      period: "Jan 2026 – Present",
      role: "Executive – Business Development & Export Support",
      organization:
        "Meem Enterprise (Garment Accessories) · Support at Fakir Fashion Limited",
      location: "Dhaka, Bangladesh",
      summary:
        "Prepares and audits commercial documentation and transaction records, plans operational workflows across internal teams and suppliers, and facilitates timely vendor material alignment.",
    },
    {
      period: "Founder",
      role: "Founder & Sourcing Coordinator",
      organization: "TRM Sourcing",
      location: "Mohammadpur, Dhaka",
      summary:
        "Leads client communication, trim sampling, vendor follow-up, and dispatch oversight across 16 apparel accessory categories built on Trust, Reliability, and Quality.",
    },
    {
      period: "Nov 2020 – Feb 2022",
      role: "Front Desk Officer",
      organization: "Meem Enterprise (Agent Banking Outlet – Islami Bank Bangladesh PLC)",
      location: "Bangladesh",
      summary:
        "Verified customer KYC and compliance documentation, processed inward remittances, and coordinated with the bank's head office to resolve operational cases.",
    },
  ] satisfies FounderMilestone[],
  education: [
    {
      degree: "BBA, Major in Finance",
      institution: "East West University, Dhaka",
      year: "2025",
    },
    {
      degree: "HSC (Business Studies)",
      institution: "Dhaka City College, Dhaka",
      year: "2018",
    },
    {
      degree: "SSC (Business Studies)",
      institution: "Faizur Rahman Ideal Institute, Dhaka",
      year: "2016",
    },
  ] satisfies FounderEducationItem[],
  competencies: [
    "Commercial Documentation",
    "Order & Transaction Auditing",
    "Compliance Verification",
    "Vendor & Stakeholder Liaison",
    "Procurement & Supply Planning",
    "Banking & Head Office Coordination",
  ],
  toolsAndCerts: {
    software: [
      "Microsoft Office (Excel, Word, PowerPoint)",
      "Google Workspace (G Suite)",
      "Xero Accounting Software",
    ],
    certifications: [
      "Foundation of Agent Banking — IBTRA (2026)",
      "Agent Banking Operations Training — IBTRA (2019)",
      "Senior Young Learners (A2) — British Council (2016)",
    ],
    languages: [
      "Bengali (Native)",
      "English (Working Proficiency)",
      "Spanish (Basic)",
    ],
    achievement:
      "Guinness World Record Holder — Longest Single Line of Moving Bicycles (1,186 riders, Dhaka, Dec 2016)",
  },
  featuredWork: [
    {
      id: "work-trm-catalog",
      tag: "Apparel Trims · Active",
      date: "Dhaka Operations",
      title: "TRM Sourcing — 16 Garment Accessory Lines",
      summary:
        "Complete merchandising and QC coordination across woven labels, hang tags, zippers, buttons, elastics, and eco-ready export cartons.",
      image: "/src/assets/images/hero_garment_trims_1796139954963.jpg",
      alt: "Woven apparel labels, brushed metal snap buttons, zipper, and indigo thread spools",
      objectPosition: "object-center",
      path: "/products",
      ctaLabel: "Explore Catalog",
    },
    {
      id: "work-trade-goalsbd",
      tag: "EWU Finance Thesis · Research",
      date: "Dec 2025",
      title: "Trade GoalsBD — AI-Powered Stock Trading System",
      summary:
        "BBA Finance capstone exploring ৳100 micro-investing, e-KYC onboarding, sentiment analysis, and progressive retail investor education in Bangladesh.",
      image: "/assets/aistudio/20251215_172846_4149d5a6.jpg",
      alt: "Rakib Hossain holding the bound East West University Trade GoalsBD thesis book",
      objectPosition: "object-[50%_72%]",
      path: "/projects/trade-goalsbd",
      ctaLabel: "View Case Study",
    },
    {
      id: "work-bsf",
      tag: "Sustainability · Concept",
      date: "Circular Economy",
      title: "Black Soldier Fly Circular Bio-Conversion",
      summary:
        "Exploratory initiative converting pre-consumer organic waste streams into alternative feed protein and nutrient-rich agricultural soil inputs.",
      image: "/src/assets/images/hero_sustainable_textiles_1796139955132.jpg",
      alt: "Natural cotton rolls, wooden buttons, and recycled kraft hang tags representing circular sourcing",
      objectPosition: "object-center",
      path: "/projects/black-soldier-fly",
      ctaLabel: "Read Overview",
    },
  ],
  photoStoryGallery: [
    {
      id: "photo-core-values",
      category: "Leadership & Academic",
      title: "East West University Portrait",
      caption: "Formal campus portrait at East West University in Dhaka",
      image: "/assets/aistudio/20251215_171320_cc98786b.jpg",
      alt: "Rakib Hossain in grey suit and tie at East West University in Dhaka",
      objectPosition: "object-[50%_22%]",
    },
    {
      id: "photo-thesis-book",
      category: "Leadership & Academic",
      title: "Trade GoalsBD Capstone Submission",
      caption: "Presenting the bound BBA Finance project report (Dec 2025)",
      image: "/assets/aistudio/20251215_172846_4149d5a6.jpg",
      alt: "Rakib Hossain seated in formal suit holding the Trade GoalsBD project report book",
      objectPosition: "object-[50%_72%]",
    },
    {
      id: "photo-advisor",
      category: "Leadership & Academic",
      title: "With Faculty Advisor Dr. Abul H.M.G. Azam",
      caption: "East West University library & Economics/Finance mentorship",
      image: "/assets/aistudio/20251215_140838__2__2333bcd6.jpg",
      alt: "Rakib Hossain standing alongside Professor Dr. Abul H.M.G. Azam at East West University",
      objectPosition: "object-[50%_22%]",
    },
    {
      id: "photo-candid-portrait",
      category: "Leadership & Academic",
      title: "Editorial Portrait in Sunlight",
      caption: "Candid portrait in embroidered panjabi and clear frames",
      image: "/assets/aistudio/FB_IMG_1745780406329_64479019.jpg",
      alt: "Close-up editorial portrait of Rakib Hossain wearing clear glasses and light blue panjabi",
      objectPosition: "object-[50%_20%]",
    },
    {
      id: "photo-family-wedding",
      category: "Family & Celebrations",
      title: "Family Wedding Program",
      caption: "Celebrating a family wedding program in Dhaka",
      image: "/assets/aistudio/IMG-20260525-WA0004_4333e2d0.jpg",
      alt: "Rakib Hossain with family members in formal attire at a family wedding program",
      objectPosition: "object-[50%_34%]",
    },
    {
      id: "photo-fiance-laughing",
      category: "Family & Celebrations",
      title: "Happy Moment With My Fiancée",
      caption: "Candid smiling and laughing expression with my fiancée",
      image: "/assets/aistudio/IMG_20260227_052620_191_081dac3a.webp",
      alt: "Rakib Hossain and his fiancée sharing a happy, laughing expression together",
      objectPosition: "object-[50%_54%]",
    },
    {
      id: "photo-fiance-portrait",
      category: "Family & Celebrations",
      title: "Portrait With My Fiancée",
      caption: "Standing together in formal suit and traditional red attire",
      image: "/assets/aistudio/20251215_171746_0c29f07d.jpg",
      alt: "Rakib Hossain and his fiancée posing together against a deep blue backdrop",
      objectPosition: "object-[50%_34%]",
    },
    {
      id: "photo-alpine-arms",
      category: "Travel & Outdoors",
      title: "High-Altitude Snow Horizon",
      caption: "Open mountain pass during winter expedition",
      image: "/assets/aistudio/1000014726_e1d07515.jpg",
      alt: "Rakib Hossain standing with outstretched arms in a snowy mountain valley",
      objectPosition: "object-[50%_62%]",
    },
    {
      id: "photo-alpine-ridge",
      category: "Travel & Outdoors",
      title: "Alpine Summit Outlook",
      caption: "Winter trekking across snowfields and mountain peaks",
      image: "/assets/aistudio/20240625_033904_dc4d38ce.jpg",
      alt: "Rakib Hossain standing on snow against sharp Himalayan peaks",
      objectPosition: "object-[50%_58%]",
    },
    {
      id: "photo-green-ridge",
      category: "Travel & Outdoors",
      title: "Hillside Morning Overlook",
      caption: "Mountain valley exploration in green & white knitwear",
      image: "/assets/aistudio/1000047130_05424bbe.jpg",
      alt: "Rakib Hossain standing in front of green mountain hills and blue sky",
      objectPosition: "object-[50%_55%]",
    },
    {
      id: "photo-banyan-shade",
      category: "Travel & Outdoors",
      title: "Beneath the Banyan Tree",
      caption: "Countryside afternoon in crimson panjabi",
      image: "/assets/aistudio/1000057522_0c320426.jpg",
      alt: "Rakib Hossain seated under a large banyan tree in red panjabi",
      objectPosition: "object-[50%_62%]",
    },
    {
      id: "photo-friends",
      category: "Travel & Outdoors",
      title: "Field Walk With Friends",
      caption: "Winter morning outdoors in rural Bangladesh",
      image: "/assets/aistudio/1000062445_85446ed6.jpg",
      alt: "Rakib Hossain outdoors with a friend in winter morning light",
      objectPosition: "object-[50%_20%]",
    },
    {
      id: "photo-pylon",
      category: "Architecture & Lens",
      title: "Twilight Transmission Geometry",
      caption: "Personal photography studying steel lattice and dusk sky",
      image: "/assets/aistudio/1000035354_9879ccd1.jpg",
      alt: "Steel high-voltage transmission tower silhouetted against twilight sky",
      objectPosition: "object-center",
    },
    {
      id: "photo-tower",
      category: "Architecture & Lens",
      title: "Illuminated Night Monolith",
      caption: "High-contrast architectural study at night",
      image: "/assets/aistudio/1000032486_4d6368f9.jpg",
      alt: "Tall illuminated skyscraper structure glowing softly against a black night sky",
      objectPosition: "object-center",
    },
  ] satisfies FounderGalleryPhoto[],
};
