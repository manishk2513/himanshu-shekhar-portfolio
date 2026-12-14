/**
 * Phase 5 Production Content Source of Truth
 */

const site = {
  name: "Himanshu Shekhar",
  monogram: "hs.",
  role: "UI/UX Designer",
  location: "Jalandhar, Punjab, India",
  email: "himanshusingh95266@gmail.com",
  phone: "+91 62065 60010",
  links: {
    linkedin: "https://www.linkedin.com/in/itshimanshushekhar",
    instagram: "https://www.instagram.com/itshimanshushekhar",
    resume: "assets/resume/Himanshu Shekhar – CV .pdf",
  },
};

const projects = [
  {
    slug: "ajio",
    title: "AJIO",
    category: "E-commerce UX",
    summary: "Improving homepage clarity and the order cancellation experience for a fashion e-commerce app.",
    role: "UI/UX Designer",
    metricLabel: "Scope",
    metricValue: "Homepage + cancellation",
    accent: "store-crimson",
    nda: false,
    thumbnail: "assets/ui ux/ajio-cover.webp",
    posterBg: "#2a2c4a",
    cardColors: { bg: "#9ed4f0", ink: "#0e2a38", muted: "#20414f", rule: "rgba(14, 42, 56, 0.2)", warm: "#1c5a74" },
    boardParts: [
      { src: "assets/ui ux/ajio-01.webp", width: 1600, height: 16000 },
      { src: "assets/ui ux/ajio-02.webp", width: 1600, height: 8473 },
    ],
    images: ["assets/ui ux/ajio-cover.webp"],
    videoUrl: null,
    caseStudyUrl: "src/projects/ajio.html",
    alt: "AJIO homepage and order cancellation case-study board",
    featured: true,
    caseStudy: {
      headline: "Improving homepage clarity and the order cancellation experience.",
      overview: "AJIO is a fashion e-commerce case study focused on two high-friction moments: helping people scan the homepage quickly, and making order cancellation feel clear instead of final and opaque.",
      challenge: "The homepage stacked promotions, categories and campaigns with similar visual weight. The cancellation flow explained what happened after the fact rather than setting expectations before the user committed.",
      decisions: [
        {
          title: "A calmer homepage hierarchy",
          desc: "Grouped campaigns into clear content bands so navigation, offers and product discovery stop competing for the same attention."
        },
        {
          title: "Expectation-setting cancellation",
          desc: "Rewrote the cancellation flow around what happens next: refund timing, order status and recovery options, using plain language and visible progress."
        },
        {
          title: "Reusable commerce patterns",
          desc: "Built the screens from a small set of cards, banners and status components so future campaigns stay consistent."
        }
      ],
      impact: "A clearer homepage and a more transparent cancellation experience, documented screen by screen in the full case-study board below.",
      tools: ["Figma", "UI/UX", "Wireframing", "Prototyping"],
      interface: [
        "Homepage content is grouped into distinct bands for navigation, campaigns and product discovery.",
        "Promotional banners keep one clear message and one action instead of competing for attention.",
        "The cancellation flow shows refund timing, order status and recovery options before the user confirms.",
        "Reusable cards, banners and status components keep future screens consistent."
      ]
    }
  },
  {
    slug: "apple-homepage",
    title: "Apple Homepage",
    category: "Web UI study",
    summary: "A responsive recreation of Apple's homepage hierarchy, typography and product storytelling.",
    role: "UI/UX Designer",
    metricLabel: "Scope",
    metricValue: "Responsive homepage",
    accent: "copilot-blue",
    nda: false,
    thumbnail: "assets/ui ux/apple-homepage-cover.webp",
    posterBg: "#4a2f21",
    cardColors: { bg: "#f6a94f", ink: "#2b1608", muted: "#452a0e", rule: "rgba(43, 22, 8, 0.22)", warm: "#8a4a12" },
    boardParts: [
      { src: "assets/ui ux/apple.webp", width: 1600, height: 4071 },
    ],
    images: ["assets/ui ux/apple-homepage-cover.webp"],
    videoUrl: null,
    caseStudyUrl: "src/projects/apple-homepage.html",
    alt: "Apple homepage responsive UI study board",
    featured: true,
    caseStudy: {
      headline: "Recreating Apple's homepage rhythm as a responsive web study.",
      overview: "A responsive web study recreating the pacing of Apple's homepage: one product story at a time, generous negative space, and typography that carries the hierarchy.",
      challenge: "Recreate a recognisable editorial rhythm without copying a single static screenshot, so the layout still works when products, headlines and screen sizes change.",
      decisions: [
        {
          title: "Product-first sections",
          desc: "Each section gives one product a full-width moment with a single message and one clear action."
        },
        {
          title: "Type-led hierarchy",
          desc: "Scale, weight and spacing define the sections before any decoration, keeping the page quiet and confident."
        },
        {
          title: "Responsive by default",
          desc: "Layouts stack in the same reading order on tablet and mobile without losing the original pacing."
        }
      ],
      impact: "A reusable homepage study that keeps the Apple-style restraint across desktop, tablet and mobile.",
      tools: ["Figma", "HTML/CSS", "Responsive Design"],
      interface: [
        "Full-width product moments replace a grid of equally weighted cards.",
        "Headline, subhead and action form one clear block per section.",
        "The layout stacks cleanly on tablet and mobile without cropping product imagery.",
        "A restrained type scale carries the hierarchy across every breakpoint."
      ]
    }
  },
  {
    slug: "aqua-smart",
    title: "Aqua Smart",
    category: "Product concept",
    summary: "A smart water bottle concept pairing a minimal industrial form with a temperature-aware companion interface.",
    role: "UI/UX Designer",
    metricLabel: "Scope",
    metricValue: "Product + companion UI",
    accent: "developer-lime",
    nda: false,
    thumbnail: "assets/ui ux/aqua-smart-cover.webp",
    posterBg: "#191a1b",
    cardColors: { bg: "#000000", ink: "#f4f3ef", muted: "#c8c6c0", rule: "rgba(244, 243, 239, 0.22)", warm: "#f2e6c6" },
    boardParts: [
      { src: "assets/ui ux/aqua-smart-01.webp", width: 1600, height: 16000 },
      { src: "assets/ui ux/aqua-smart-02.webp", width: 1600, height: 16000 },
      { src: "assets/ui ux/aqua-smart-03.webp", width: 1600, height: 16000 },
      { src: "assets/ui ux/aqua-smart-04.webp", width: 1600, height: 1302 },
    ],
    images: ["assets/ui ux/aqua-smart-cover.webp"],
    videoUrl: null,
    caseStudyUrl: "src/projects/aqua-smart.html",
    alt: "Aqua Smart water bottle product concept board",
    featured: false,
    caseStudy: {
      headline: "A smart water bottle that stays quiet until you need it.",
      overview: "A product concept for a smart water bottle, pairing a minimal industrial form with a small temperature-aware display and a companion interface.",
      challenge: "Make a familiar object feel smart without turning it into a gadget, and keep the interface legible at a glance.",
      decisions: [
        {
          title: "Object first",
          desc: "Form and material set the tone before any screen appears, so the product reads as a bottle rather than a device."
        },
        {
          title: "Glanceable feedback",
          desc: "Temperature and status are shown with minimal UI that can be read in a second."
        },
        {
          title: "One visual language",
          desc: "Product renders, type and interface share the same restrained palette and geometry."
        }
      ],
      impact: "A complete concept board covering form, display states and companion UI.",
      tools: ["Figma", "3D Rendering", "UI Concept"],
      interface: [
        "A small temperature display keeps the product's primary feedback glanceable.",
        "Display states are reduced to the information people actually check.",
        "The companion UI follows the same geometry and palette as the bottle.",
        "The full board documents form, details and interface states together."
      ]
    }
  },
  {
    slug: "mynzo",
    title: "MYNZO",
    category: "Shopping app",
    summary: "A shopping app concept built around a bright, confident identity and a fast product-discovery flow.",
    role: "UI/UX Designer",
    metricLabel: "Scope",
    metricValue: "Mobile shopping UI",
    accent: "sms-indigo",
    nda: false,
    thumbnail: "assets/ui ux/mynzo-cover.webp",
    posterBg: "#4d441f",
    cardColors: { bg: "#c9f26e", ink: "#1c2a0a", muted: "#334414", rule: "rgba(28, 42, 10, 0.22)", warm: "#4b6b1a" },
    boardParts: [
      { src: "assets/ui ux/mynzo.webp", width: 758, height: 11124 },
    ],
    images: ["assets/ui ux/mynzo-cover.webp"],
    videoUrl: null,
    caseStudyUrl: "src/projects/mynzo.html",
    alt: "MYNZO shopping app concept board",
    featured: true,
    caseStudy: {
      headline: "A shopping app with a clear voice and a fast path to products.",
      overview: "A shopping app concept with a bright, confident identity and a product-discovery flow built for quick browsing.",
      challenge: "Keep a dense catalogue easy to scan while giving the brand a strong, memorable visual voice.",
      decisions: [
        {
          title: "High-energy identity",
          desc: "A single lime accent and bold wordmark give the app a recognisable presence without adding UI noise."
        },
        {
          title: "Category-first browsing",
          desc: "Fashion, footwear, home and beauty stay one tap away from the home screen."
        },
        {
          title: "Promotion without clutter",
          desc: "Offers sit inside the product flow instead of covering the content people came to browse."
        }
      ],
      impact: "A complete mobile shopping concept covering onboarding, discovery and product cards.",
      tools: ["Figma", "Mobile UI", "Design System"],
      interface: [
        "The home screen leads with categories and a search field before promotions.",
        "Product cards keep price, discount and imagery in a predictable order.",
        "Offers are integrated into the browsing flow rather than stacked as overlays.",
        "The lime identity carries through buttons, badges and the wordmark."
      ]
    }
  },
  {
    slug: "plant-care",
    title: "Plant Care",
    category: "Mobile app",
    summary: "A plant-care mobile app that guides new plant owners through setup and daily care.",
    role: "UI/UX Designer",
    metricLabel: "Scope",
    metricValue: "Onboarding + daily care",
    accent: "travel-green",
    nda: false,
    thumbnail: "assets/ui ux/plant-care-cover.webp",
    posterBg: "#173011",
    cardColors: { bg: "#173011", ink: "#f4f3ef", muted: "#c8c6c0", rule: "rgba(244, 243, 239, 0.22)", warm: "#f2e6c6" },
    boardParts: [
      { src: "assets/ui ux/plant-care-01.webp", width: 1600, height: 16000 },
      { src: "assets/ui ux/plant-care-02.webp", width: 1600, height: 16000 },
      { src: "assets/ui ux/plant-care-03.webp", width: 1600, height: 13870 },
    ],
    images: ["assets/ui ux/plant-care-cover.webp"],
    videoUrl: null,
    caseStudyUrl: "src/projects/plant-care.html",
    alt: "Plant Care mobile app concept board",
    featured: false,
    caseStudy: {
      headline: "Making plant care feel simple, calm and doable.",
      overview: "A mobile app concept that helps new plant owners understand what a plant needs and build a simple care routine.",
      challenge: "Plant care advice is often dense and contradictory. The app needed to reduce that to a few clear, timely actions.",
      decisions: [
        {
          title: "Guided onboarding",
          desc: "Identify the plant and set a care baseline in a few calm steps."
        },
        {
          title: "Daily care cues",
          desc: "Watering, light and feeding appear as small, timely prompts instead of a long manual."
        },
        {
          title: "Calm visual system",
          desc: "Soft greens, large imagery and simple type keep the app approachable."
        }
      ],
      impact: "A complete mobile concept covering onboarding, plant profiles and daily care.",
      tools: ["Figma", "Mobile UI", "Prototyping"],
      interface: [
        "Onboarding asks for the minimum information needed to build a care plan.",
        "Plant profiles show light, water and feeding needs in one place.",
        "Daily prompts are short and actionable rather than encyclopedic.",
        "The visual system stays calm with soft green surfaces and large imagery."
      ]
    }
  },
  {
    slug: "safar-solo-travel",
    title: "Safar",
    category: "Solo travel & safety",
    summary: "A solo-travel concept grounded in primary research on lifestyle, safety and trip planning.",
    role: "UI/UX Designer",
    metricLabel: "Scope",
    metricValue: "Research + travel UI",
    accent: "travel-orange",
    nda: false,
    thumbnail: "assets/ui ux/safar-solo-travel-cover.webp",
    posterBg: "#677174",
    cardColors: { bg: "#9ed4f0", ink: "#0e2a38", muted: "#20414f", rule: "rgba(14, 42, 56, 0.2)", warm: "#1c5a74" },
    boardParts: [
      { src: "assets/ui ux/traveller-experince-01.webp", width: 1600, height: 16000 },
      { src: "assets/ui ux/traveller-experince-02.webp", width: 1600, height: 16000 },
      { src: "assets/ui ux/traveller-experince-03.webp", width: 1600, height: 11651 },
    ],
    images: ["assets/ui ux/safar-solo-travel-cover.webp"],
    videoUrl: null,
    caseStudyUrl: "src/projects/safar-solo-travel.html",
    alt: "Safar solo travel research and concept board",
    featured: false,
    caseStudy: {
      headline: "Designing for the confidence a solo traveler needs.",
      overview: "A solo-travel concept grounded in primary research on lifestyle and safety, translating traveler concerns into a planning and on-trip companion.",
      challenge: "Solo travelers need confidence before and during a trip. The experience had to support planning, safety and discovery without becoming a checklist.",
      decisions: [
        {
          title: "Research-led framing",
          desc: "Primary research on solo-travel lifestyle and safety shaped the product scope before any screens were drawn."
        },
        {
          title: "Safety in context",
          desc: "Guidance appears around the moments where it matters instead of living in a separate manual."
        },
        {
          title: "Editorial travel UI",
          desc: "Large imagery and a clear type system keep planning inspirational rather than administrative."
        }
      ],
      impact: "A research-backed travel concept covering discovery, planning and on-trip support.",
      tools: ["Figma", "User Research", "Journey Mapping", "UI Design"],
      interface: [
        "Research findings are translated into product principles before the UI is designed.",
        "Safety guidance is distributed around planning and on-trip moments.",
        "Travel imagery and editorial type keep the experience inspirational.",
        "The full board documents research, flows and interface screens together."
      ]
    }
  }
];

/* Work page categories. Each category renders its own sticky card stack, so
   the project cards slide over one another *inside* a category, while the
   categories themselves stay in normal flow and never cover each other.
   Add a project to a category by adding its slug to projectSlugs. */
const workCategories = [
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    blurb: "Product flows, design systems and interface craft, from research through handoff.",
    projectSlugs: ["ajio", "mynzo", "plant-care"],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    blurb: "Brand marks, posters, social systems and print work.",
    projectSlugs: ["apple-homepage", "safar-solo-travel", "aqua-smart"],
    pending: "Brand, poster and social work is being documented as case studies.",
  },
  {
    slug: "game-design",
    title: "Game Design",
    blurb: "Game UI, HUD systems and play-mechanic studies.",
    projectSlugs: ["orbit-runner", "vault-tactics", "skyline-drift"],
    pending: "HUD, menu and mechanic studies are being documented as case studies.",
  },
];

const aiProjects = [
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
    accent: "craft-accent",
    accentColor: "#448fff",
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
    accentColor: "#6f4bfd",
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

/* Demo cards: self-contained game-design studies that exist only as cards on
   the Work page (no case-study page, no link). They are marked demo so the
   card shows a "Demo concept" note instead of a "View project" call to action. */
const demoProjects = [
  {
    slug: "orbit-runner",
    title: "Orbit Runner",
    category: "Demo · Arcade HUD",
    summary: "An endless-runner HUD study: one energy bar and one combo counter, so the middle of the screen stays clear while the run gets faster.",
    role: "Game UI Designer",
    metricLabel: "Scope",
    metricValue: "HUD + combo system",
    tools: ["Figma", "Illustration", "Motion Study"],
    thumbnail: "assets/projects/game/orbit-runner-cover.jpg",
    posterBg: "#101a2e",
    cardColors: { bg: "#5b3fd6", ink: "#f4f3ef", muted: "#efe9dd", rule: "rgba(244, 243, 239, 0.22)", warm: "#f2e6c6" },
    demo: true,
  },
  {
    slug: "vault-tactics",
    title: "Vault Tactics",
    category: "Demo · Turn-based UI",
    summary: "A turn-based tactics menu: hex unit cards, a loadout strip and an action bar, built so a move can be planned in three glances.",
    role: "Game UI Designer",
    metricLabel: "Scope",
    metricValue: "Menu + unit cards",
    tools: ["Figma", "Design System", "Illustration"],
    thumbnail: "assets/projects/game/vault-tactics-cover.svg",
    posterBg: "#111c26",
    cardColors: { bg: "#16293a", ink: "#f4f3ef", muted: "#c8c6c0", rule: "rgba(244, 243, 239, 0.22)", warm: "#f2e6c6" },
    demo: true,
  },
  {
    slug: "skyline-drift",
    title: "Skyline Drift",
    category: "Demo · Racing HUD",
    summary: "A racing HUD study: speed, lap and track position arranged around the edges so the road stays the loudest thing on screen.",
    role: "Game UI Designer",
    metricLabel: "Scope",
    metricValue: "HUD + minimap",
    tools: ["Figma", "Vector Illustration", "Iconography"],
    thumbnail: "assets/projects/game/skyline-drift-cover.svg",
    posterBg: "#1b1032",
    cardColors: { bg: "#c1351e", ink: "#ffffff", muted: "#ffe9e2", rule: "rgba(244, 243, 239, 0.22)", warm: "#f2e6c6" },
    demo: true,
  },
];

const experience = [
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
];

const education = [
  { degree: "M.Sc. in UI/UX Design", institution: "Lovely Professional University (LPU)", period: "Aug 2025 – Present" },
  { degree: "Bachelor of Computer Applications (BCA, Information Technology)", institution: "Maharshi Dayanand University (MDU)", period: "Aug 2021 – Jul 2024" },
];

const skills = [
  { group: "Design", values: ["UI/UX Design", "Interaction Design", "Wireframing", "Interactive Prototyping", "Responsive Web & Mobile Design", "Information Architecture", "Design Systems"] },
  { group: "Research & Strategy", values: ["User Research", "Usability Testing", "User Flows", "Journey Mapping", "Heuristic Evaluation", "A/B Testing"] },
  { group: "Tools & Software", values: ["Figma", "Adobe Photoshop", "Adobe Lightroom", "Canva", "Illustrator"] },
  { group: "Technical", values: ["HTML5", "CSS3", "Design Tokens", "Design Handoff", "Rapid Prototyping"] },
];

// Export for the static build scripts. In the browser this file is loaded as a
// classic script and `module` is undefined, so the guard is a no-op.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { site, projects, aiProjects, demoProjects, workCategories, experience, education, skills };
}
