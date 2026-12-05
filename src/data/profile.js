// All portfolio copy lives here so it can be retuned for a role
// without touching any layout code.

// Public copy (no phone number) served from this site: public/Mary-Grace-Sio-Resume.pdf
export const resumeUrl = "/Mary-Grace-Sio-Resume.pdf";

export const proAdvisorBadge = {
  src: "/assets/quickbooks-proadvisor-badge.png",
  alt: "Intuit QuickBooks Certified ProAdvisor, Online",
};

export const links = {
  linkedin: "https://www.linkedin.com/in/mary-grace-sio-213b83269/",
  github: "https://github.com/grace-018",
  gitlab: "https://gitlab.com/Grace.Sio",
  facebook: "https://www.facebook.com/graces018/",
};

export const stats = [
  { value: "4+ yrs", label: "Operations, CMS & e-commerce experience" },
  { value: "10+", label: "Brand websites and B2B platforms managed" },
  { value: "91.23", label: "Career Service Professional rating" },
  { value: "BSA", label: "Accountancy degree, Adamson University" },
];

export const hero = {
  availability: "Open to accounting, operations, admin & web roles",
  greeting: "Hi, I'm",
  name: "Mary Grace Sio",
  headline: "Operations, Accounting & Web Systems Specialist",
  pitch:
    "Accountancy graduate with 4+ years of keeping business data, e-commerce platforms and websites accurate, plus the web and automation skills to make that work faster.",
  facts: [
    "BS Accountancy, Adamson University",
    "Career Service Professional · 91.23",
    "QuickBooks Certified ProAdvisor",
    "4+ yrs e-commerce & CMS operations",
  ],
};

export const about = {
  lead: "I sit where numbers, operations and technology meet.",
  body: [
    "I studied accountancy, then spent four years at Music Tribe keeping product, pricing and order data correct across 10+ brand websites and B2B e-commerce platforms, working with Sales, IT and Finance every day. Most recently I worked as a frontend developer and CMS specialist, documenting every change and running user acceptance testing (UAT) and sign-off with stakeholders.",
    "That mix means I can reconcile the books, clean up a messy spreadsheet, keep an online store's catalogue right, and build the tool or automation that stops the mess from coming back.",
  ],
  tracks: [
    {
      title: "Accounting & Bookkeeping",
      summary:
        "Recording transactions, A/R and A/P, reconciliation, invoicing and audit-ready filing.",
      tools: ["QuickBooks Online", "Excel", "Google Sheets"],
      proof: "BS Accountancy · QuickBooks Certified ProAdvisor · built a full accounting & POS system",
    },
    {
      title: "E-commerce & Data Operations",
      summary:
        "Product listings, pricing and inventory data, B2B account setup, and finding and fixing data discrepancies.",
      tools: ["NopCommerce", "Magnolia CMS", "Microsoft CRM", "Excel"],
      proof: "4 years running 10+ brand sites and B2B platforms at Music Tribe",
    },
    {
      title: "Admin & Virtual Assistance",
      summary:
        "Records and document control, reports, inbox-style coordination across teams, and clear written communication.",
      tools: ["Microsoft 365", "Google Workspace", "Wrike", "Slack"],
      proof: "Civil Service Professional (91.23) · document-control and office-management training",
    },
    {
      title: "Web Development & Automation",
      summary:
        "Websites, full-stack web apps and no-code automations that remove repetitive manual work.",
      tools: ["React", "Next.js", "TypeScript", "Node/Express", "n8n"],
      proof: "Frontend developer contract · UPLIFT Code Camp · live apps and n8n workflows below",
    },
  ],
};

export const experience = [
  {
    role: "Frontend Developer & CMS Specialist",
    company: "Empower Tribe HQ FZE · Independent Contractor",
    period: "Dec 2025 – Jul 2026",
    points: [
      "Maintained multi-brand web platforms in Magnolia CMS and built responsive interfaces with Next.js and TypeScript.",
      "Configured and validated B2B e-commerce in nopCommerce, including pricing logic, customer roles and plugin testing.",
      "Used AI tools to build Python and Groovy scripts for data extraction, PDF processing and automated Excel reports.",
      "Migrated the Aston Microphones and Coolaudio websites into Magnolia CMS, checking data integrity throughout.",
      "Prepared UAT test cases and documentation, coordinated stakeholder sign-off, and kept version-controlled records of every change.",
    ],
  },
  {
    role: "Web Specialist",
    company: "Music Tribe (Music Global Shared Services Inc.) · Makati City",
    period: "May 2021 – Jul 2025",
    points: [
      "Managed CMS content and B2B e-commerce for 10+ brand websites: product listings, pricing and inventory.",
      "Ran regular data audits to find and correct discrepancies, improving the reliability of internal reports.",
      "Built Excel reports from large product and pricing data sets for operational and financial decisions.",
      "Handled B2B account setup and order-processing issues, resolving billing discrepancies with Sales, IT and Finance.",
    ],
  },
  {
    role: "Accounting Assistant (Internship)",
    company: "Asia Pacific Digital · Makati City",
    period: "May 2016 – Jul 2016",
    points: [
      "Recorded transactions and supported A/R, A/P and disbursements.",
      "Reviewed and reconciled expense reports and financial documents before senior review.",
      "Kept an organised filing system for vouchers and receipts to support audit readiness.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Accountancy",
  school: "Adamson University",
  year: "2017",
};

export const credentials = [
  "Career Service Professional, Civil Service Commission (2024) · Rating 91.23",
  "Career Service Subprofessional, Civil Service Commission (2024) · Rating 90.57",
  "QuickBooks Certified ProAdvisor, Online (2022)",
  "Introduction to Bookkeeping, TESDA Online Program (2025)",
  "Full Stack Web Development Program, UPLIFT Code Camp (2023)",
  "RDM 203: Document Control for Government & Public Sector, Stellar Training (2025)",
  "Office & Administrative Management Training, Stellar Training (2025)",
  "Microsoft 365 Masterclass, Virtual Mentors (2025)",
];

export const skillGroups = [
  {
    title: "Accounting & Finance",
    items: [
      "Bookkeeping",
      "Accounts Payable / Receivable",
      "Bank & account reconciliation",
      "Billing & invoicing",
      "Expense monitoring",
      "Financial reports",
      "QuickBooks Online",
    ],
  },
  {
    title: "Operations & Admin",
    items: [
      "Data entry & validation",
      "Records & document control",
      "Excel reporting",
      "Product & pricing data",
      "B2B account setup",
      "UAT & stakeholder sign-off",
      "Cross-team coordination",
    ],
  },
  {
    title: "Business Tools",
    items: [
      "Microsoft 365",
      "Google Workspace",
      "Microsoft CRM",
      "NopCommerce",
      "Magnolia CMS",
      "Wrike",
      "Azure DevOps",
      "Slack",
      "Figma",
    ],
  },
  {
    title: "Web & Automation",
    items: [
      "HTML & CSS",
      "JavaScript & TypeScript",
      "React & Next.js",
      "Node.js & Express",
      "Supabase / PostgreSQL",
      "MongoDB",
      "Tailwind & Material UI",
      "Git & Postman",
      "n8n",
    ],
  },
];

// tracks: which filter chips a project shows under
export const projectFilters = ["All", "Business & Finance", "Automation", "Web Apps", "Games"];

export const projects = [
  {
    id: "accounting",
    name: "Accounting & POS System",
    tracks: ["Business & Finance", "Web Apps"],
    description:
      "A full-stack accounting system for a Philippine business: double-entry bookkeeping, BIR-ready books and reports, inventory tracking, a point-of-sale module and role-based access. Built from my accountancy background to match how real books are kept.",
    tech: ["Next.js", "Express", "TypeScript", "Supabase"],
    onRequest: true,
  },
  {
    id: "n8n",
    video: "/videos/n8n-automation.mp4",
    image: "/assets/n8n-portfolio.png",
    name: "n8n Automation Portfolio",
    tracks: ["Automation", "Business & Finance"],
    description:
      "Workflow automations for everyday business problems: AI audio transcription, customer-support and registration routing, scheduled Telegram bots, AI document summaries, automated file sharing and website uptime alerts.",
    tech: ["n8n", "Google Gemini", "Google Workspace", "Slack", "Telegram"],
    link: "https://grace-n8n-portfolio.netlify.app/",
  },
  {
    id: "lesson-plan",
    video: "/videos/lesson-plan-review.mp4",
    image: "/assets/lesson-plan-review.png",
    name: "Lesson Plan Review",
    tracks: ["Automation", "Web Apps"],
    description:
      "A review workflow for a school. Teachers submit weekly Google Docs lesson plans, master teachers pass or return them with notes, and passed plans are saved as PDFs in an organised Google Drive archive. Edits made after approval are detected automatically.",
    tech: ["Next.js", "Express", "TypeScript", "Google Drive API"],
    link: "https://lesson-plan-review-demo.netlify.app/",
  },
  {
    id: "tripcanvas",
    image: "/assets/tripcanvas.png",
    name: "TripCanvas",
    tracks: ["Web Apps", "Business & Finance"],
    description:
      "A full-stack travel planner: day-by-day itineraries with budget tracking, an expense splitter, a shared packing checklist, notes and public itinerary sharing.",
    tech: ["Next.js", "Supabase", "Express", "TypeScript"],
    link: "https://tripcanvas.netlify.app/",
    github: "https://github.com/grace-018/travel-planner",
  },
  {
    id: "cashbuddy",
    video: "/videos/cash-buddy.mp4",
    image: "/assets/cashbuddy.png",
    name: "Cash Buddy",
    tracks: ["Business & Finance", "Web Apps"],
    description:
      "An income and expense tracker, built twice: first as a pure React app, then with its own Node/Express and MongoDB backend so records are saved per user.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://cash-buddy-dmae.onrender.com/",
    github: "https://github.com/grace-018/cash-buddy-FE",
    github2: "https://github.com/grace-018/cash-buddy-backend",
  },
  {
    id: "riffle",
    video: "/videos/riffle.mp4",
    image: "/assets/riffle.jpg",
    name: "Riffle",
    tracks: ["Web Apps"],
    description:
      "Turns a stack of images into a page-turning 3D flipbook or a frame-by-frame animation, right in the browser. Exports to a self-contained HTML book, PDF, GIF or video. Nothing is uploaded: images never leave the device.",
    tech: ["Next.js", "React", "Tailwind", "jsPDF", "MediaRecorder"],
    link: "https://flipriffle.netlify.app/",
  },
  {
    id: "sunny-acres",
    video: "/videos/sunny-acres.mp4",
    image: "/assets/sunny-acres.jpg",
    name: "Sunny Acres",
    tracks: ["Games"],
    description:
      "A cozy farming game: plow, plant, harvest, raise animals, decorate, level up and visit neighbours. All the art is drawn in code on a canvas, with a scripted balance test that plays the economy to tune prices.",
    tech: ["JavaScript", "HTML Canvas", "CSS"],
    link: "https://sunny-acres-farm.netlify.app/",
  },
  {
    id: "panaderya",
    video: "/videos/panaderya-bituin.mp4",
    image: "/assets/panaderya-bituin.png",
    name: "Panaderya Bituin",
    tracks: ["Games"],
    description:
      "A cozy Filipino bakery management game: bake pandesal in the pugon, serve impatient customers, hire staff, set prices in pesos and pay the nightly bills. Original synthesized music.",
    tech: ["Next.js", "TypeScript", "Phaser", "Tailwind"],
    link: "https://panaderya-bituin.netlify.app/",
  },
  {
    id: "cozy-bakery",
    video: "/videos/cozy-bakery.mp4",
    image: "/assets/cozy-bakery.png",
    name: "Cozy Bakery",
    tracks: ["Games"],
    description:
      "An idle baking game with staff, upgrades and new locations. Progress autosaves, keeps earning while you're away and can be exported as a save code.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind"],
    link: "https://cozy-bakery.netlify.app/",
  },
  {
    id: "elemental",
    video: "/videos/elemental-wars.mp4",
    image: "/assets/elementalwars.png",
    name: "Elemental Wars",
    tracks: ["Games"],
    description:
      "A rock-paper-scissors style browser game against the computer, played with six elements: Light, Dark, Wind, Fire, Water and Earth.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://grace-018.github.io/elemental-wars/",
    github: "https://github.com/grace-018/elemental-wars",
  },
];
