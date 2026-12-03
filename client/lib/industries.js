/**
 * Industry-wise project index for /industries.
 *
 * `behance` is the public Behance case-study link. When it is null the card
 * renders as "Case study coming soon" instead of a dead link — fill the URL in
 * once the project is published (Avisa, Sahayata).
 * `image` is any path next/image can load (see next.config.js remotePatterns).
 */
export const industries = [
  {
    slug: "ev",
    name: "EV & Mobility",
    blurb:
      "Electric mobility brands across distribution, leasing, charging and manufacturing — from platform websites to performance marketing.",
    projects: [
      {
        client: "Bikewo",
        title: "Bikewo — Electrifying India",
        summary:
          "Investor-grade corporate website for an NSE-listed EV logistics, leasing and energy platform.",
        services: ["Website Design", "UI/UX", "Development"],
        image: "/images/clients/bikewo/cover.jpg",
        behance:
          "https://www.behance.net/gallery/259150389/BikeWo-Electrifying-India-Website-Design",
        live: "https://www.bikewo.in/",
      },
      {
        client: "Positiev",
        title: "PositiEV Mobility — EV Asset Backend",
        summary:
          "Website for India's integrated EV distribution, leasing and maintenance platform serving OEMs, dealers, NBFCs and fleets.",
        services: ["Website Design", "UI/UX", "Development"],
        image: "/images/clients/positiev/cover.jpg",
        behance:
          "https://www.behance.net/gallery/259150341/PositiEV-Mobility-EV-Asset-Backend-Website-Design",
        live: "https://www.positievmobility.com/",
      },
      {
        client: "Greenways / EVi",
        title: "EVI Performance Marketing",
        summary:
          "Paid campaigns, testing and measurable growth for EVI (Greenways Mobility).",
        services: ["Performance Marketing", "Paid Social", "Ad Creatives"],
        image: "/images/clients/evi/evi2.jpg",
        behance: "https://www.behance.net/gallery/250143065/EVI-Performance-Marketing",
      },
      {
        client: "Xtrawrkx",
        title: "Xtrawrkx Business Consulting Website",
        summary:
          "Website, event registration and payments for a consulting and events group.",
        services: ["Website Design", "UI/UX", "CMS"],
        image: "/images/clients/xtrawrkx/xtrawrkx.png",
        behance:
          "https://www.behance.net/gallery/247017161/Xtrawrkx-Business-Consulting-Website-Experience",
      },
      {
        client: "XMB",
        title: "Xtrawrkx Manufacturing Business Platform",
        summary:
          "Website and management platform for Xtrawrkx Manufacturing Businesses (EV + Manufacturing).",
        services: ["Website Design", "UI/UX", "Cloud Deployment"],
        image: "/images/clients/xmb/xmb_mockup.png",
        behance:
          "https://www.behance.net/gallery/247017045/Xtrawrkx-Manufacturing-Business-Management-Platform",
      },
      {
        client: "XSOS",
        title: "XSOS — Summit on Summits Logo & Brand",
        summary:
          "Logo and event identity for Xtrawrkx's Summit on Summits, an EV and manufacturing summit: badges, banners, apparel and screens.",
        services: ["Logo Design", "Event Branding", "Brand Identity"],
        image: "/images/clients/xsos/web-cover.jpg",
        behance:
          "https://www.behance.net/gallery/259403755/XSOS-Summit-on-Summits-Logo-Event-Brand-Identity",
      },
      {
        client: "XSOS",
        title: "XSOS 2025 — Event Design & Branding",
        summary:
          "Visual system for the Xtrawrkx Summit, an EV and manufacturing summit: ID cards, banners, sunboards and stage graphics.",
        services: ["Event Branding", "Graphic Design", "Logo Design"],
        image: "/images/clients/xsos/Frame 19.webp",
        behance:
          "https://www.behance.net/gallery/221875125/Creatives-design-for-Consultant-company-event-Xtrawrkx",
      },
    ],
  },
  {
    slug: "modular",
    name: "Modular",
    blurb: "Modular and interior brands that need to generate and qualify high-intent leads.",
    projects: [
      {
        client: "Shambhala",
        title: "Shambhala Performance Marketing",
        summary: "Paid campaigns, structured testing and lead-quality optimization.",
        services: ["Performance Marketing", "Paid Social", "Analytics"],
        image: "/images/clients/shambhala/web-cover.jpg",
        behance: "https://www.behance.net/gallery/250085895/Shambhala-Performance-Marketing",
      },
      {
        client: "Avisa",
        title: "Avisa Decor — Performance Marketing",
        summary:
          "Full-funnel Meta campaigns for a Pune furniture brand: 1.5M people reached at a ₹2.09 CPM, with leads as low as ₹75.",
        services: ["Performance Marketing", "Lead Generation", "Ad Creatives"],
        image: "/images/clients/avisa/web-cover.jpg",
        behance:
          "https://www.behance.net/gallery/259150841/Avisa-Decor-Performance-Marketing-Ad-Creatives",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    blurb: "Infrastructure and property brands building trust with buyers and stakeholders.",
    projects: [
      {
        client: "Yashraj",
        title: "Yashraj Infrastructure Corporate Website",
        summary:
          "Corporate website with infrastructure-led storytelling and conversion-focused structure.",
        services: ["Website Design", "UI/UX", "Development"],
        image: "/images/clients/yashraj/1 (2).png",
        behance:
          "https://www.behance.net/gallery/247016833/Yashraj-Infrastructure-Corporate-Website-UIUX-Design",
      },
    ],
  },
  {
    slug: "fashion",
    name: "Fashion & Lifestyle",
    blurb: "Hair, beauty and lifestyle brands with a confident, editorial point of view.",
    projects: [
      {
        client: "Wiggle",
        title: "Wiggle — Brand Identity",
        summary: "A soft, confident identity for a women's wig and extensions brand.",
        services: ["Branding", "Logo Design", "Visual Identity"],
        image: "/images/clients/wiggleandtopee/wiggle.png",
        behance:
          "https://www.behance.net/gallery/246969697/Wiggle-A-Soft-Confident-Brand-Identity-for-Women-brand",
      },
      {
        client: "Topee",
        title: "Topee — Minimalist Branding",
        summary: "A minimalist, editorial identity for a men's hair solutions brand.",
        services: ["Branding", "Logo Design", "Typography"],
        image: "/images/clients/wiggleandtopee/topee.png",
        behance:
          "https://www.behance.net/gallery/246968025/Topee-Minimalist-Branding-for-a-Lifestyle-Brand",
      },
    ],
  },
  {
    slug: "jewellery",
    name: "Jewellery",
    blurb: "Heritage and fine-jewellery brands that need a premium look online and on the shelf.",
    projects: [
      {
        client: "MMJ",
        title: "Mukund Maid Jewellers — E-commerce Website",
        summary:
          "Responsive e-commerce site on a Strapi CMS with secure payments, built to scale to 500K+ monthly visitors.",
        services: ["Website Design", "E-commerce", "Development"],
        image: "/images/clients/mmj/mmj_kockup.png",
        behance: "https://www.behance.net/gallery/214093351/MMJ-E-commerce-website",
      },
      {
        client: "MMJ",
        title: "Mukund Maid Jewellers — Branding & Identity",
        summary: "Strategic branding and logo design for a legacy jewellery brand.",
        services: ["Branding", "Logo Design", "Visual Identity"],
        image: "/images/clients/mmj/mmj2.webp",
        behance: "https://www.behance.net/gallery/223917427/MMJ-Strategic-Branding-Identity-Design",
      },
    ],
  },
  {
    slug: "ngo",
    name: "NGO",
    blurb: "Mission-led organisations that need warm, credible identities.",
    projects: [
      {
        client: "Sahayata",
        title: "Sahayata NGO — Branding & Logo",
        summary: "A compassionate brand identity for a grassroots community NGO.",
        services: ["Branding", "Logo Design", "Brand Guidelines"],
        image: "/images/clients/sahayata/web-cover.jpg",
        behance:
          "https://www.behance.net/gallery/259403607/Sahayata-Foundation-NGO-Logo-Brand-Identity",
      },
    ],
  },
];
