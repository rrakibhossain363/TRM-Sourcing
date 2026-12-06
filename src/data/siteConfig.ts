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
    photo: "/assets/aistudio/20251215_171320_cc98786b.jpg",
  },
  contact: {
    whatsappUrl: "https://wa.me/8801722063010",
    whatsappEnabled: true,
    email: "trmsourcing@gmail.com",
    address:
      "Monsurabad Housing, Adabor, Mohammadpur, Dhaka-1207, Bangladesh",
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
  clientGuarantees: [
    {
      id: "pre-production-approval",
      step: "01",
      title: "Sample Approval Before Bulk",
      description:
        "Physical trim cards, lab dips, and hand-feel swatches are signed off by your team before bulk manufacturing begins—eliminating shade or dimension surprises.",
    },
    {
      id: "direct-proprietor-access",
      step: "02",
      title: "Direct Leadership Accountability",
      description:
        "Every inquiry and order goes directly to our Dhaka merchandising desk led by Proprietor Rakib Hossain, keeping communication fast, honest, and accountable.",
    },
    {
      id: "proactive-visibility",
      step: "03",
      title: "Transparent Progress Updates",
      description:
        "We share clear production checkpoints from strike-off to carton packing so buyers and factory floor planners stay aligned on every delivery milestone.",
    },
    {
      id: "specification-precision",
      step: "04",
      title: "Tailored Cost & Spec Matching",
      description:
        "Whether matching a buyer tech pack or proposing lower-impact material substitutes, we align durability tolerances and unit pricing to your order goals.",
    },
  ],
  companyStoryHighlights: [
    {
      id: "story-company",
      kicker: "Who We Are",
      title: "Inside TRM Sourcing Dhaka",
      summary:
        "Discover our sourcing philosophy, how we bridge international apparel buyers with Bangladesh trim producers, and why Trust, Reliability, and Quality guide every shipment.",
      ctaLabel: "Read Our Story",
      path: "/company",
    },
    {
      id: "story-owner",
      kicker: "Leadership",
      title: "Meet Proprietor Rakib Hossain",
      summary:
        "Learn about the founder leading daily buyer coordination, vendor selection, and quality follow-up from Mohammadpur, Dhaka.",
      ctaLabel: "View Owner Profile",
      path: "/owner",
    },
    {
      id: "story-catalog",
      kicker: "16 Trim Lines",
      title: "Explore the Accessories Catalog",
      summary:
        "Inspect detailed specifications across woven labels, metal hardware, elastic webbings, export cartons, and biodegradable packaging.",
      ctaLabel: "Browse 16 Accessories",
      path: "/products",
    },
    {
      id: "story-projects",
      kicker: "Beyond Trims",
      title: "Special Sustainability & AI Projects",
      summary:
        "See our wider work in circular organic bioconversion (Black Soldier Fly) and AI-assisted retail finance research (Trade GoalsBD).",
      ctaLabel: "Explore Initiatives",
      path: "/projects",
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
        "Research concept for an AI-powered retail stock trading system in Bangladesh using machine learning, sentiment analysis, ৳100 micro-investing, and step-by-step investor education.",
    },
  ],
  sustainableHeroImage: "/src/assets/images/hero_sustainable_textiles_1796139955132.jpg",
  galleryItems: [
    {
      id: "gal-trims-flatlay",
      category: "Studio & QC",
      title: "Garment Trims & Hardware",
      caption: "Woven labels, metal fasteners, zippers, and sewing threads",
      image: "/src/assets/images/hero_garment_trims_1796139954963.jpg",
      alt: "Woven apparel labels, brushed metal snap buttons, zipper, and indigo thread spools on travertine",
    },
    {
      id: "gal-qc-inspection",
      category: "Studio & QC",
      title: "Quality Inspection & Merchandising",
      caption: "Inline fabric verification, gauge checks, and swatch matching",
      image: "/src/assets/images/hero_apparel_inspection_1796139955418.jpg",
      alt: "Quality specialist inspecting folded knitwear and textile swatches with precision calipers",
    },
    {
      id: "gal-sustainable-trims",
      category: "Packaging & Eco",
      title: "Natural & Lower-Impact Trims",
      caption: "Organic cotton tapes, natural wood buttons, and kraft paper hang tags",
      image: "/src/assets/images/hero_sustainable_textiles_1796139955132.jpg",
      alt: "Organic cotton roll, wooden four-hole buttons, kraft hang tags, and brass-tipped cotton drawcord",
    },
    {
      id: "gal-labels-elastics",
      category: "Branding & Labels",
      title: "Labels, Tags & Elastics Studio",
      caption: "Hang tags, satin care labels, woven elastics, and eyelets",
      image: "/src/assets/images/division_packaging_trims_1796139956046.jpg",
      alt: "Embossed paper hang tags, care labels, woven elastic bands, and metal eyelets",
    },
    {
      id: "gal-patches",
      category: "Branding & Labels",
      title: "Rubber & Leather Patches",
      caption: "Molded PVC, stitched leather, twill badges, and metal plates",
      image: "/src/assets/images/patches_studio_photo_1796582552213.jpg",
      alt: "Stitched brown leather patch, molded black PVC rubber patch, woven twill badge, and brushed metal plate on dark slate",
    },
    {
      id: "gal-hang-tags",
      category: "Branding & Labels",
      title: "Embossed Kraft & Matte Hang Tags",
      caption: "Heavyweight board tags strung with waxed cord and brass safety pins",
      image: "/src/assets/images/hang_tags_studio.jpg",
      alt: "Kraft board and matte black embossed garment hang tags strung with waxed cotton cords and brass safety pins",
    },
    {
      id: "gal-zippers",
      category: "Trims & Hardware",
      title: "Zipper, Sliders & Pullers",
      caption: "Nylon coil, vislon, and brass teeth with custom puller hardware",
      image: "/src/assets/images/zippers_studio_photo_1796582552659.jpg",
      alt: "Six parallel nylon coil, molded vislon, and brass tooth zippers with ring and bar metal pullers on travertine",
    },
    {
      id: "gal-buttons-rivets",
      category: "Trims & Hardware",
      title: "Buttons & Metal Rivets",
      caption: "Corozo, horn, mother-of-pearl, antique brass tack buttons, and rivets",
      image: "/src/assets/images/buttons_studio_photo_1796582554038.jpg",
      alt: "Rows of horn, corozo nut, chalk white, mother-of-pearl, antique brass tack buttons, and copper rivets",
    },
    {
      id: "gal-jacquard-elastic",
      category: "Trims & Hardware",
      title: "Jacquard & Woven Elastics",
      caption: "Multi-color patterned waistbands and branded activewear trims",
      image: "/src/assets/images/jacquard_elastic_studio.jpg",
      alt: "Coiled rolls of striped navy, burgundy, black, and white jacquard elastic waistband trim",
    },
    {
      id: "gal-drawstrings",
      category: "Trims & Hardware",
      title: "Drawstrings & Twill Tapes",
      caption: "Dyed cotton cords finished with polished metal aglets",
      image: "/src/assets/images/drawstring_twill_studio.jpg",
      alt: "Dyed cotton drawstrings finished with polished metal aglet tips next to rolled twill tapes",
    },
    {
      id: "gal-biodegradable-poly",
      category: "Packaging & Eco",
      title: "Biodegradable Garment Poly Bags",
      caption: "Frosted lower-impact apparel packing bags with custom handling marks",
      image: "/src/assets/images/biodegradable_poly_studio.jpg",
      alt: "Folded frosted translucent biodegradable garment packaging polybags with minimalist leaf print",
    },
    {
      id: "gal-export-cartons",
      category: "Packaging & Eco",
      title: "Export Corrugated Cartons",
      caption: "Heavy-duty kraft shipping cartons sized for garment dispatch",
      image: "/src/assets/images/carton_box_studio.jpg",
      alt: "Assembled brown kraft corrugated export carton box resting atop flat stacked cartons",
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
        "Explore 16 garment accessory categories including woven labels, hang tags, zippers, buttons, elastics, and packaging sourced by TRM Sourcing in Dhaka.",
    },
    "/applications": {
      title: "Applications — Apparel & Industrial Uses | TRM Sourcing",
      description:
        "Discover how TRM Sourcing supports knitwear, denim, woven shirts, outerwear, and export packing lines with tailored trims and sourcing oversight.",
    },
    "/company": {
      title: "About Company — TRM Sourcing | Dhaka, Bangladesh",
      description:
        "Learn about TRM Sourcing in Mohammadpur, Dhaka, our client satisfaction standards, and our commitment to Trust, Reliability, and Quality.",
    },
    "/owner": {
      title: "Owner Profile — Rakib Hossain | TRM Sourcing",
      description:
        "Meet Rakib Hossain, Proprietor of TRM Sourcing in Dhaka, Bangladesh. Connect directly by email or WhatsApp for apparel and accessories sourcing.",
    },
    "/projects": {
      title: "Projects — Initiatives & Ventures | TRM Sourcing",
      description:
        "Explore dedicated initiatives associated with TRM Sourcing, including Black Soldier Fly circular bioconversion and Trade GoalsBD research.",
    },
    "/projects/black-soldier-fly": {
      title: "Black Soldier Fly Project | TRM Sourcing",
      description:
        "Overview of the Black Soldier Fly circular organic-waste bioconversion initiative.",
    },
    "/projects/trade-goalsbd": {
      title: "Trade GoalsBD — AI-Powered Stock Trading Project | TRM Sourcing",
      description:
        "Research overview by Rakib Hossain on an AI-powered retail stock trading and financial education concept for Bangladesh using ML and sentiment analysis.",
    },
    "/sustainability": {
      title: "Sustainability — Responsible Sourcing | TRM Sourcing",
      description:
        "Learn how TRM Sourcing approaches responsible trim selection, biodegradable packaging, and transparent mill documentation in Bangladesh.",
    },
    "/downloads": {
      title: "Downloads — Specification Sheets & Templates | TRM Sourcing",
      description:
        "Request TRM Sourcing company profile documents, garment accessories BOM checklists, color approval guides, and sample request templates.",
    },
    "/gallery": {
      title: "Gallery — Garment Trims & Studio Visuals | TRM Sourcing",
      description:
        "Browse studio photography of woven labels, leather patches, zippers, buttons, elastics, export cartons, and quality inspection from TRM Sourcing.",
    },
    "/contact": {
      title: "Contact & Request Quote | TRM Sourcing",
      description:
        "Contact TRM Sourcing in Dhaka, Bangladesh by email at trmsourcing@gmail.com or via WhatsApp for apparel and garment accessories sourcing.",
    },
  } satisfies Record<string, PageMeta>,
};
