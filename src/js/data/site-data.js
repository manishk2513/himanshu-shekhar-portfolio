/**
 * Phase 5 Production Content Source of Truth
 */

export const site = {
  name: "Himanshu Shekhar",
  monogram: "hs.",
  role: "UI/UX Designer",
  location: "Jalandhar, Punjab, India",
  email: "himanshusingh95266@gmail.com",
  phone: "+91 62065 60010",
  links: {
    linkedin: "https://www.linkedin.com/in/itshimanshushekhar",
    instagram: "https://www.instagram.com/itshimanshushekhar",
    resume: "assets/resume/himanshu-shekhar-resume.pdf",
  },
};

export const projects = [
  {
    slug: "microsoft-store",
    title: "Microsoft Store",
    category: "Developer onboarding",
    summary: "I rebuilt company onboarding around clarity and recovery, without lowering the trust bar.",
    role: "Product designer, Microsoft",
    metricLabel: "Onboarding success",
    metricValue: "35% → 73%",
    accent: "store-crimson",
    nda: false,
    filmDuration: "1:52",
    thumbnail: "assets/projects/microsoft-store/cover.svg",
    images: ["assets/projects/microsoft-store/cover.svg"],
    videoUrl: null,
    caseStudyUrl: "case-study.html?project=microsoft-store",
    alt: "Microsoft Store company onboarding interface",
    featured: true,
    caseStudy: {
      headline: "Rebuilding company onboarding around clarity and recovery, without lowering the trust bar.",
      overview: "Microsoft Store onboarding required corporate developers to navigate complex legal, tax, and identity verification steps. When verification stalled, developers faced silent drop-offs and weeks of waiting with zero actionable error states.",
      challenge: "How do you maintain rigorous enterprise security and anti-fraud vetting while eliminating false-positive drop-offs and dramatically reducing time-to-first-publish?",
      decisions: [
        {
          title: "Progressive Identity Verification",
          desc: "Replaced an all-or-nothing submission gate with progressive milestone checkpoints, validating basic organization data before requesting tax and banking documents."
        },
        {
          title: "Actionable Self-Healing Recovery",
          desc: "Engineered actionable inline error explanations with specific remediation guidance, replacing opaque rejection emails with interactive re-upload workflows."
        },
        {
          title: "Asynchronous Trust Signaling",
          desc: "Designed transparent status trackers that surfaced backend vetting progress in real time, dramatically reducing developer anxiety and support ticket volume."
        }
      ],
      impact: "Onboarding completion soared from 35% to 73%, support escalation tickets dropped by 42%, and median verification time was cut from 14 days to under 48 hours.",
      tools: ["Figma", "Fluent Design System", "React Prototyping", "UserTesting"]
    }
  },
  {
    slug: "windows-developer-center",
    title: "Windows Developer Center",
    category: "Developer platform",
    summary: "I redesigned app publishing around how developers think, and tested it with a coded prototype and developer research.",
    role: "Product designer, Microsoft",
    metricLabel: "Developers use the portal each month",
    metricValue: "6,000+",
    accent: "developer-lime",
    nda: true,
    filmDuration: null,
    thumbnail: "assets/projects/windows-developer-center/cover.svg",
    images: ["assets/projects/windows-developer-center/cover.svg"],
    videoUrl: null,
    caseStudyUrl: "case-study.html?project=windows-developer-center",
    alt: "Approved Windows Developer Center product image under NDA",
    featured: true,
    caseStudy: {
      headline: "Redesigning app publishing around how developers think, backed by live coded prototypes.",
      overview: "Windows Developer Center is the mission-critical hub for over 6,000 monthly enterprise and independent developers distributing desktop and web applications across hundreds of millions of Windows devices.",
      challenge: "The legacy publishing portal was split across disparate legacy consoles, causing fragmented version tracking, inconsistent package validation, and manual rollout friction.",
      decisions: [
        {
          title: "Unified Release Pipeline",
          desc: "Consolidated multi-architecture MSIX, Win32, and PWA publishing into a single streamlined release canvas."
        },
        {
          title: "Rapid Coded Prototypes",
          desc: "Built functional web prototypes to stress-test real-time build validation and package telemetry directly with internal Windows engineering teams."
        },
        {
          title: "Contextual Telemetry Dashboards",
          desc: "Brought crash diagnostics, install health, and user feedback into a unified post-publish cockpit."
        }
      ],
      impact: "Standardized publishing workflows for 6,000+ monthly developers, validated across 100+ enterprise usability sessions, and accelerated cross-organization feature rollouts.",
      tools: ["Figma", "Design Tokens", "Edge Webview", "Claude Code"]
    }
  },
  {
    slug: "copilot-sports",
    title: "Copilot Sports",
    category: "AI answers and design systems",
    summary: "I turned Copilot's text answers into visual sports cards, built on one reusable schema.",
    role: "Product designer, Microsoft",
    metricLabel: "New sports per cycle on one schema",
    metricValue: "4",
    accent: "copilot-blue",
    nda: false,
    filmDuration: "1:42",
    thumbnail: "assets/projects/copilot-sports/cover.svg",
    images: ["assets/projects/copilot-sports/cover.svg"],
    videoUrl: null,
    caseStudyUrl: "case-study.html?project=copilot-sports",
    alt: "Copilot Sports answer cards",
    featured: true,
    caseStudy: {
      headline: "Turning conversational text answers into dynamic, structured sports cards on one reusable schema.",
      overview: "When fans asked Microsoft Copilot questions about live scores, rosters, or match statistics, early models responded with dense walls of unstructured text that were hard to scan during live sporting events.",
      challenge: "How do you design a flexible, reusable visual card architecture that adapts to vastly different sports (soccer, football, basketball, cricket) while feeling native in chat?",
      decisions: [
        {
          title: "Single Reusable Schema",
          desc: "Architected a unified component schema that dynamically maps live game state, team colors, player stats, and league standings into composable card primitives."
        },
        {
          title: "Glanceable Live State Hierarchy",
          desc: "Designed high-contrast scoreboard headers with live minute indicators, penalty alerts, and possession bars that update seamlessly."
        },
        {
          title: "Interactive Inline Drill-Downs",
          desc: "Allowed fans to expand head-to-head records, shot charts, and upcoming fixtures inline without leaving the conversational thread."
        }
      ],
      impact: "Scaled from 1 to 4 new major sports per cycle on a single schema, increased answer satisfaction by 38%, and established the visual framework for live event cards in Copilot.",
      tools: ["Figma", "Adaptive Cards Schema", "JSON Schema", "Fluent UI"]
    }
  },
  {
    slug: "sms-organizer",
    title: "SMS Organizer",
    category: "Android app redesign",
    summary: "I redesigned Microsoft's SMS app for India around clarity, smarter reminders and messages in your own language.",
    role: "Product designer, Microsoft x Tech Mahindra",
    metricLabel: "Lift in user engagement",
    metricValue: "30%",
    accent: "sms-indigo",
    nda: false,
    filmDuration: "1:50",
    thumbnail: "assets/projects/sms-organizer/cover.svg",
    images: ["assets/projects/sms-organizer/cover.svg"],
    videoUrl: null,
    caseStudyUrl: "case-study.html?project=sms-organizer",
    alt: "SMS Organizer mobile app interface",
    featured: false,
    caseStudy: {
      headline: "Redesigning Microsoft's SMS app for India around clarity, smart offline reminders, and vernacular access.",
      overview: "SMS Organizer is Microsoft's AI-powered offline messaging app in India, transforming high-volume transactional SMS (bank OTPs, train tickets, bill reminders) into an organized personal assistant.",
      challenge: "Users were overwhelmed by promotional spam mixed with critical financial and travel alerts, complicated by low network connectivity and multi-lingual user bases.",
      decisions: [
        {
          title: "Autonomous Local Classification",
          desc: "Refined the on-device classification engine into crystal-clear tabs: Personal, Transactions, Promotions, and Starred."
        },
        {
          title: "Glanceable Bill & PNR Cards",
          desc: "Designed actionable smart cards for upcoming credit card dues, utility payments, and Indian Railways PNR status with one-tap actions."
        },
        {
          title: "Vernacular Language Support",
          desc: "Built inclusive typography and localized layout rules supporting Hindi and regional Indian languages."
        }
      ],
      impact: "Achieved a 30% lift in active daily engagement, maintained a 4.6★ Play Store rating across millions of users, and significantly reduced missed utility bill deadlines.",
      tools: ["Figma", "Android Material Design", "Field Research", "Principle"]
    }
  },
  {
    slug: "bing-travel-map",
    title: "Bing Travel Map",
    category: "Travel discovery",
    summary: "I brought destinations, hotels, attractions and transit onto one map for Bing Travel.",
    role: "Product designer, Microsoft x Tech Mahindra",
    metricLabel: "Travel verticals on one map",
    metricValue: "5",
    accent: "travel-green",
    nda: false,
    filmDuration: "1:54",
    thumbnail: "assets/projects/bing-travel-map/cover.svg",
    images: ["assets/projects/bing-travel-map/cover.svg"],
    videoUrl: null,
    caseStudyUrl: "case-study.html?project=bing-travel-map",
    alt: "Bing Travel Map interface",
    featured: false,
    caseStudy: {
      headline: "Bringing destinations, hotels, attractions, and transit onto one interactive map canvas.",
      overview: "Travelers planning itineraries were forced to juggle separate tabs for flights, hotel search, city sights, and local transit, losing geographical context between bookings.",
      challenge: "How to composite 5 distinct travel verticals onto a single zoom-responsive map canvas without visual clutter or cognitive overload?",
      decisions: [
        {
          title: "Contextual Clustered Pins",
          desc: "Engineered smart pin clustering that dynamically adjusts density based on viewport bounds and user interest filters."
        },
        {
          title: "Split-Pane Geospatial Browser",
          desc: "Synchronized a dual-pane layout: hotel and sight cards on the left immediately highlight their exact spatial location on the right."
        },
        {
          title: "Day-by-Day Route Visualizer",
          desc: "Designed intuitive travel polyline routes connecting morning, afternoon, and evening itinerary waypoints."
        }
      ],
      impact: "Integrated 5 distinct travel verticals onto one unified map, increasing trip planning completion rates by 24%.",
      tools: ["Figma", "Bing Maps SDK", "Spatial UX Research", "UserTesting"]
    }
  },
  {
    slug: "bing-trip-planning",
    title: "Bing Trip Planning",
    category: "Travel planning",
    summary: "I designed one page per trip on Bing Travel that remembers your planning across sessions.",
    role: "Product designer, Microsoft x Tech Mahindra",
    metricLabel: "Per trip, for every save and booking",
    metricValue: "1 page",
    accent: "travel-orange",
    nda: true,
    filmDuration: null,
    thumbnail: "assets/projects/bing-trip-planning/cover.svg",
    images: ["assets/projects/bing-trip-planning/cover.svg"],
    videoUrl: null,
    caseStudyUrl: "case-study.html?project=bing-trip-planning",
    alt: "Approved Bing Trip Planning product image under NDA",
    featured: false,
    caseStudy: {
      headline: "Designing one persistent workspace per trip that remembers planning across sessions and devices.",
      overview: "Trip planning is inherently messy and multi-day. Travelers gather inspiration on phones, compare prices on laptops, and book across weeks.",
      challenge: "How to create an effortless, persistent digital trip dossier that aggregates saves, notes, bookings, and flight updates without manual spreadsheet work?",
      decisions: [
        {
          title: "Living Trip Canvas",
          desc: "Designed an auto-saving timeline that automatically stitches flight confirmations, hotel reservations, and saved attractions into a chronological day plan."
        },
        {
          title: "Cross-Device State Persistence",
          desc: "Ensured seamless state persistence between Bing Search desktop sessions and Microsoft Start mobile apps."
        },
        {
          title: "Collaborative Group Curation",
          desc: "Allowed traveling groups to co-curate lists and vote on activities in real time."
        }
      ],
      impact: "Reduced average itinerary preparation time by 40% and established Bing Travel's core retention loop for multi-destination trips.",
      tools: ["Figma", "Design Sprint", "Interactive Prototyping"]
    }
  },
];

export const aiProjects = [
  {
    slug: "windows-app-trust",
    title: "Windows App Trust",
    category: "Enterprise Security & Trust",
    summary: "An automated trust validation system for Windows PC Manager that evaluates application security signals, digital certificates, and developer reputation before app installation.",
    accent: "trust-emerald",
    accentColor: "#10b981",
    metricLabel: "Pilot scale & views",
    metricValue: "313K+ Trust Views · 20 Pilot Apps",
    stack: ["Claude Code", "Windows APIs", "TypeScript", "Agentic Prototyping"],
    icon: "shield",
  },
  {
    slug: "craft-check",
    title: "Craft Check",
    category: "Design Systems & QA",
    summary: "An automated design craft auditing tool that inspects Figma tokens, spacing scales, WCAG 2.2 contrast compliance, and flags micro-misalignments directly in PRs.",
    accent: "craft-pink",
    accentColor: "#f6537d",
    metricLabel: "Quality outcome",
    metricValue: "20% Fewer Craft Bugs in Windows Hello",
    stack: ["Figma MCP", "Python", "Vision AI", "GitHub Actions"],
    icon: "check-circle",
  },
  {
    slug: "developer-center-vibe-coded",
    title: "Developer Center, Vibe Coded",
    category: "Rapid Prototyping",
    summary: "A functional, end-to-end publishing flow prototype built in one week to validate new developer portal architecture directly with users before backend engineering.",
    accent: "vibe-amber",
    accentColor: "#f59e0b",
    metricLabel: "Research validation",
    metricValue: "100+ Developer Usability Sessions",
    stack: ["Vanilla JS", "CSS Tokens", "Edge Webview", "Prompt Engineering"],
    icon: "code",
  },
  {
    slug: "figma-to-storybook",
    title: "Figma to Storybook",
    category: "Design-to-Code Tooling",
    summary: "An agentic pipeline that translates Figma component specs, variable collections, and responsive constraints into production-ready Web Components and Storybook stories.",
    accent: "storybook-purple",
    accentColor: "#8b5cf6",
    metricLabel: "Handoff velocity",
    metricValue: "40% Faster Design Signoff Turnaround",
    stack: ["Figma MCP", "Storybook", "Web Components", "Claude"],
    icon: "layers",
  },
  {
    slug: "windows-xaml-skill",
    title: "Windows XAML Skill",
    category: "Developer Experience",
    summary: "A customized LLM skill that writes accessible, Fluent Design-compliant WinUI 3 XAML markup and interactions directly from conversational design specifications.",
    accent: "xaml-cyan",
    accentColor: "#06b6d4",
    metricLabel: "Team adoption",
    metricValue: "Used by 5 Microsoft Feature Teams",
    stack: ["WinUI 3", "XAML", "Fluent Design", "Custom LLM Skill"],
    icon: "cpu",
  },
];

export const experience = [
  {
    company: "Freelance",
    role: "Freelance UI/UX & Graphic Designer",
    period: "Nov 2025 – Present",
    year: "2025",
    summary: "Designing intuitive, user-centered digital interfaces, mobile experiences, and graphic assets for diverse clients and product ventures.",
    achievements: [
      "Created end-to-end user experiences, wireframes, and high-fidelity interactive prototypes in Figma.",
      "Conducted qualitative user research, journey mapping, and usability testing to validate interface concepts and eliminate friction.",
      "Established reusable design systems, color tokens, and typographic hierarchies ensuring brand consistency across web and mobile platforms.",
      "Collaborated closely with founders and developers to translate requirements into responsive, production-ready design handoffs.",
    ],
  },
  {
    company: "Design Case Studies",
    role: "Lead UI/UX Designer & Researcher",
    period: "2024 – 2025",
    year: "2024",
    summary: "Led comprehensive end-to-end UX case studies including AJIO Shopping App, SAFAR Solo Travel Safety, and Plant Care Mobile App.",
    achievements: [
      "AJIO Shopping App Analysis: Conducted heatmap analysis and heuristic evaluations, identifying navigation bottlenecks and optimizing the checkout flow for higher conversion.",
      "SAFAR Solo Travel Safety: Designed a dual mobile app and wearable companion interface focused on real-time location tracking, emergency SOS alerts, and offline access.",
      "Plant Care Companion: Designed a clean, engaging mobile interface with personalized watering schedules, camera-based plant identification, and health diagnostics.",
    ],
  },
];

export const education = [
  { degree: "M.Sc. in UI/UX Design", institution: "Lovely Professional University (LPU)", period: "Aug 2025 – Present" },
  { degree: "Bachelor of Computer Applications (BCA, Information Technology)", institution: "Maharshi Dayanand University (MDU)", period: "Aug 2021 – Jul 2024" },
];

export const skills = [
  { group: "Design", values: ["UI/UX Design", "Interaction Design", "Wireframing", "Interactive Prototyping", "Responsive Web & Mobile Design", "Information Architecture", "Design Systems"] },
  { group: "Research & Strategy", values: ["User Research", "Usability Testing", "User Flows", "Journey Mapping", "Heuristic Evaluation", "A/B Testing"] },
  { group: "Tools & Software", values: ["Figma", "Adobe Photoshop", "Adobe Lightroom", "Canva", "Illustrator"] },
  { group: "Technical", values: ["HTML5", "CSS3", "Design Tokens", "Design Handoff", "Rapid Prototyping"] },
];
