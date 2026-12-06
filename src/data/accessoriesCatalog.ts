export type AccessoryCategoryId =
  | "all"
  | "branding-labeling"
  | "trims-webbing"
  | "hardware-closure"
  | "packaging-tapes"
  | "fashion-accessories";

export interface AccessoryCategory {
  id: AccessoryCategoryId;
  label: string;
}

export interface AccessoryItem {
  id: string;
  categoryId: Exclude<AccessoryCategoryId, "all">;
  categoryLabel: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: {
    materials: string;
    customization: string;
    applications: string;
  };
}

export const ACCESSORY_CATEGORIES: readonly AccessoryCategory[] = [
  { id: "all", label: "All" },
  { id: "branding-labeling", label: "Branding & Labeling" },
  { id: "trims-webbing", label: "Trims & Webbing" },
  { id: "hardware-closure", label: "Hardware & Closure" },
  { id: "packaging-tapes", label: "Packaging & Tapes" },
  { id: "fashion-accessories", label: "Fashion & Accessories" },
] as const;

export const ACCESSORIES_CATALOG: readonly AccessoryItem[] = [
  {
    id: "woven-care-labels",
    categoryId: "branding-labeling",
    categoryLabel: "Branding & Labeling",
    title: "Woven & Care Labels",
    description:
      "Woven brand, size and care labels that bring identity and clear garment information together.",
    image: "/src/assets/images/hero_garment_trims_1796139954963.jpg",
    imageAlt:
      "Woven brand and care labels alongside brushed metal fasteners and sewing threads on stone",
    specs: {
      materials:
        "High-density damask taffeta, satin weave, organic cotton, and printed ribbon",
      customization:
        "Center-fold, end-fold, miter-fold, sonic-cut or laser-cut edges, Pantone dye match",
      applications:
        "Necklines, side-seam care instructions, size tabs, and woven outerwear branding",
    },
  },
  {
    id: "rubber-leather-patches",
    categoryId: "branding-labeling",
    categoryLabel: "Branding & Labeling",
    title: "Rubber & Leather Patches",
    description:
      "Distinctive rubber and leather patches for denim, outerwear, bags and accessories.",
    image: "/src/assets/images/patches_studio_photo_1796582552213.jpg",
    imageAlt:
      "Stitched brown leather patch, molded black PVC rubber patch, woven twill badge, and brushed metal plate on dark slate",
    specs: {
      materials:
        "Soft-touch PVC, silicone rubber, genuine leather, PU faux leather, and suede",
      customization:
        "2D/3D molding, debossing, heat-embossing, foil stamping, and perimeter stitch channels",
      applications:
        "Denim waistbands, jacket sleeves, headwear fronts, backpacks, and utility bags",
    },
  },
  {
    id: "hang-tags",
    categoryId: "branding-labeling",
    categoryLabel: "Branding & Labeling",
    title: "Hang Tags",
    description:
      "Custom hang tags that complete your garment presentation and brand story.",
    image: "/src/assets/images/hang_tags_studio.jpg",
    imageAlt:
      "Kraft board and matte black embossed garment hang tags strung with waxed cotton cords and brass safety pins",
    specs: {
      materials:
        "300–700 GSM art card, kraft board, recycled cotton paper, and frosted PVC",
      customization:
        "Blind deboss, foil stamping, spot UV, matte lamination, eyelets, and string locks",
      applications:
        "Retail garment pricing, care storytelling, size stickers, and folded multi-card tags",
    },
  },
  {
    id: "woven-elastic",
    categoryId: "trims-webbing",
    categoryLabel: "Trims & Webbing",
    title: "Woven Elastic",
    description:
      "Reliable woven elastic for waistbands, cuffs and garment construction.",
    image: "/src/assets/images/woven_elastic_studio.jpg",
    imageAlt:
      "Stacked coiled rolls of white heavyweight woven elastic waistband on neutral studio backdrop",
    specs: {
      materials:
        "Polyester, polyamide, and natural or synthetic rubber core yarns",
      customization:
        "Widths from 10mm to 75mm, custom recovery tension, dyed-to-match shades",
      applications:
        "Trouser waistbands, activewear cuffs, boxer bands, and workwear reinforcement",
    },
  },
  {
    id: "jacquard-elastic",
    categoryId: "trims-webbing",
    categoryLabel: "Trims & Webbing",
    title: "Jacquard Elastic",
    description:
      "Patterned and branded elastic with woven-in logos and designs.",
    image: "/src/assets/images/jacquard_elastic_studio.jpg",
    imageAlt:
      "Coiled rolls of striped navy, burgundy, black, and white jacquard elastic waistband trim",
    specs: {
      materials:
        "High-tenacity polyester or nylon yarns with spandex/rubber core",
      customization:
        "Multi-color jacquard lettering, repeating brand marks, brushed soft-back finish",
      applications:
        "Underwear waistbands, athleisure trims, branded sportswear straps, and outerwear cuffs",
    },
  },
  {
    id: "drawstring-twill-tapes",
    categoryId: "trims-webbing",
    categoryLabel: "Trims & Webbing",
    title: "Drawstring & Twill Tapes",
    description:
      "Drawstrings and twill tapes in custom colors, constructions and finishes.",
    image: "/src/assets/images/drawstring_twill_studio.jpg",
    imageAlt:
      "Dyed cotton drawstrings finished with polished metal aglet tips next to rolled twill tapes",
    specs: {
      materials:
        "100% cotton, poly-cotton blends, flat or tubular braided polyester",
      customization:
        "Metal, silicone-dipped, or clear heat-shrink aglets; custom screen-printed logos",
      applications:
        "Hoodie cords, jogger waist ties, neck taping, and interior seam binding",
    },
  },
  {
    id: "herringbone-tape",
    categoryId: "trims-webbing",
    categoryLabel: "Trims & Webbing",
    title: "Herringbone Tape",
    description:
      "Durable herringbone tape for reinforcement and decorative garment details.",
    image: "/src/assets/images/herringbone_tape_studio.jpg",
    imageAlt:
      "Rolled cream, cobalt blue, slate violet, and charcoal herringbone woven cotton tapes",
    specs: {
      materials:
        "Combed cotton, organic cotton, or dyed polyester herringbone weave",
      customization:
        "6mm to 38mm widths, reactive dye matching, light starch or soft enzyme wash",
      applications:
        "Polo collar back-neck tape, side-slit reinforcement, apron ties, and bag binding",
    },
  },
  {
    id: "elastic-cord",
    categoryId: "trims-webbing",
    categoryLabel: "Trims & Webbing",
    title: "Elastic Cord",
    description:
      "Flexible elastic cord for adjustable and functional garment applications.",
    image: "/src/assets/images/elastic_cord_studio.jpg",
    imageAlt:
      "Coiled black braided shock elastic cord fitted with matte spring toggle cord locks",
    specs: {
      materials:
        "Braided polyester or nylon sheath over multi-strand latex/rubber core",
      customization:
        "2mm to 6mm diameters, reflective tracer threads, paired with toggle cord locks",
      applications:
        "Jacket hem adjusters, hood bungees, technical outerwear, and utility pouches",
    },
  },
  {
    id: "zipper-sliders-pullers",
    categoryId: "hardware-closure",
    categoryLabel: "Hardware & Closure",
    title: "Zipper, Sliders & Pullers",
    description:
      "Zippers with coordinating sliders and pullers for garments and accessories.",
    image: "/src/assets/images/zippers_studio_photo_1796582552659.jpg",
    imageAlt:
      "Six parallel nylon coil, molded vislon, and brass tooth zippers with ring and bar metal pullers on travertine",
    specs: {
      materials:
        "Nylon coil, molded resin (vislon), brass, antique nickel, and aluminum teeth",
      customization:
        "Auto-lock or non-lock sliders, engraved metal pullers, TPU or webbing cord pulls",
      applications:
        "Denim flies, fleece jackets, hoodies, pockets, luggage, and bags",
    },
  },
  {
    id: "buttons-rivets",
    categoryId: "hardware-closure",
    categoryLabel: "Hardware & Closure",
    title: "Buttons & Rivets",
    description:
      "Garment buttons and rivets in practical and decorative styles.",
    image: "/src/assets/images/buttons_studio_photo_1796582554038.jpg",
    imageAlt:
      "Rows of horn, corozo nut, chalk white, mother-of-pearl, antique brass tack buttons, and copper rivets",
    specs: {
      materials:
        "Brass, zinc alloy, corozo nut, horn, coconut shell, urea, and polyester",
      customization:
        "Laser-engraved rim logos, matte or antique electroplating, 2-hole or 4-hole shanks",
      applications:
        "Dress shirts, denim jeans, tailored blazers, coats, and utility trousers",
    },
  },
  {
    id: "velcro-hook-loop",
    categoryId: "hardware-closure",
    categoryLabel: "Hardware & Closure",
    title: "Velcro & Hook-Loop Fasteners",
    description:
      "Hook-and-loop fastening solutions for adjustable garment closures.",
    image: "/src/assets/images/velcro_hookloop_studio.jpg",
    imageAlt:
      "Close-up coiled roll of deep navy woven hook-and-loop fastener tape",
    specs: {
      materials:
        "100% nylon, polyester-nylon blend, and low-profile injection-molded hook",
      customization:
        "Sew-on or adhesive-backed, die-cut tabs, widths from 16mm to 100mm",
      applications:
        "Sleeve cuff tabs, storm plackets, pocket flaps, footwear straps, and workwear",
    },
  },
  {
    id: "carton-box",
    categoryId: "packaging-tapes",
    categoryLabel: "Packaging & Tapes",
    title: "Carton Box",
    description:
      "Carton boxes for organized packing, product protection and shipment.",
    image: "/src/assets/images/carton_box_studio.jpg",
    imageAlt:
      "Assembled brown kraft corrugated export carton box resting atop flat stacked cartons",
    specs: {
      materials:
        "3-ply, 5-ply, and 7-ply virgin or recycled kraft corrugated board",
      customization:
        "Custom L×W×H export dimensions, 1–2 color flexo shipping marks, moisture barrier lining",
      applications:
        "Master export cartons, flat-pack shirt boxes, e-commerce mailers, and inner dividers",
    },
  },
  {
    id: "poly-bags",
    categoryId: "packaging-tapes",
    categoryLabel: "Packaging & Tapes",
    title: "Poly Bags",
    description:
      "Poly bags for garment protection, packing and retail presentation.",
    image: "/src/assets/images/poly_bags_studio.jpg",
    imageAlt:
      "Neatly folded stack of clear garment polybags beside an upright knotted protective polybag",
    specs: {
      materials:
        "Virgin LDPE, PP, HDPE, and frosted CPE films across custom micron gauges",
      customization:
        "Resealable adhesive flap, suffocation warning print, air holes, hanger slots",
      applications:
        "Individual garment folding bags, blister multi-packs, and retail shelf presentation",
    },
  },
  {
    id: "biodegradable-poly-bags",
    categoryId: "packaging-tapes",
    categoryLabel: "Packaging & Tapes",
    title: "Biodegradable Poly Bags",
    description:
      "Biodegradable bag options for garment packaging requirements.",
    image: "/src/assets/images/biodegradable_poly_studio.jpg",
    imageAlt:
      "Folded frosted translucent biodegradable garment packaging polybags with minimalist leaf print",
    specs: {
      materials: "PBAT/PLA cornstarch-based films and recycled PCR poly blends",
      customization:
        "Matte frosted finish, custom green handling print, vent holes, and self-seal strip",
      applications:
        "Lower-impact individual garment wrapping, retail apparel dispatch, and sustainability programs",
    },
  },
  {
    id: "gum-custom-scotch-tape",
    categoryId: "packaging-tapes",
    categoryLabel: "Packaging & Tapes",
    title: "Gum & Custom Scotch Tape",
    description:
      "Gum tape and custom printed tape for carton sealing and branded packing.",
    image: "/src/assets/images/gum_scotch_tape_studio.jpg",
    imageAlt:
      "Roll of amber translucent BOPP packing scotch tape next to kraft paper gummed carton tape",
    specs: {
      materials:
        "BOPP acrylic/hot-melt film and water-activated reinforced kraft gum paper",
      customization:
        "Custom 1–3 color brand print, 48mm–72mm widths, high-tack carton sealing grades",
      applications:
        "Export master carton sealing, tamper-evident packing, and warehouse dispatch",
    },
  },
  {
    id: "belts-buckles",
    categoryId: "fashion-accessories",
    categoryLabel: "Fashion & Accessories",
    title: "Belts & Buckles",
    description:
      "Belts with coordinating buckles for garment and fashion accessory ranges.",
    image: "/src/assets/images/belts_buckles_studio.jpg",
    imageAlt:
      "Woven crimson and natural cream jacquard belt strap fitted with brushed brass buckle and clasp",
    specs: {
      materials:
        "Woven cotton/poly webbing, braided elastic, split leather, and zinc alloy buckles",
      customization:
        "D-ring, cam, prong, or quick-release clasps; custom antique brass/gunmetal plating",
      applications:
        "Chinos, cargo shorts, dresses, outerwear waist belts, and bag shoulder straps",
    },
  },
] as const;
