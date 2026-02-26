// ─── Types ────────────────────────────────────────────────────────────────────

export interface ScreenshotMock {
  label: string;
  description: string;
  /** Tailwind accent color class for the mock's highlight bar. E.g. 'bg-accent' */
  accentClass: string;
  /**
   * Optional path to a real screenshot served from /public.
   * Place images in public/screenshots/ and reference as '/screenshots/my-image.png'.
   * When set, the detail page renders the real image instead of the animated mock.
   */
  imageSrc?: string;
}

export interface ArchitectureSection {
  title: string;
  body: string;
}

export interface PerformanceDecision {
  metric: string;
  detail: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  role: string;
  year: string;
  summary: string;
  imageSrc?: string;
  accentColor: string;
  screenshots?: ScreenshotMock[];
  stack: string[];
  stackGroups: { category: string; items: string[] }[];
  architecture: ArchitectureSection[];
  decisions: string[]; // re-used as "Key Decisions" in the card list
  challenges: string[]; // re-used as "Key Challenges" on detail page
  performance: PerformanceDecision[];
  demo: string;
  github?: string;
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "saas-dashboard",
    slug: "saas-dashboard",
    title: "SaaS Analytics Dashboard",
    imageSrc: '/saas_project_ss_3.png',
    tagline:
      "Multi-tenant analytics platform with real-time metrics and sub-120KB initial bundle.",
    role: "Lead Frontend Engineer (Personal Project)",
    year: "2025",
    accentColor: "#0066FF",
    summary:
      "A multi-tenant analytics dashboard for a B2B SaaS product. Real-time metrics, filterable data tables, and interactive charts — all built on a scalable component architecture.",

    screenshots: [
      {
        label: "Overview Dashboard",
        description:
          "KPI summary cards, live revenue chart, and tenant selector",
        accentClass: "bg-accent",
        imageSrc: '/dashboard_overview.png'
      },
      {
        label: "Data Table View",
        description:
          "Filterable, sortable table with virtualised rows for 10k+ records",
        accentClass: "bg-accent",
        imageSrc: '/data_table_view.png'
      },
      {
        label: "Chart Detail Pane",
        description:
          "Drilldown panel with segment breakdown and date-range picker",
        accentClass: "bg-accent",
        imageSrc: '/chart_detail.png'
      },
    ],

    stackGroups: [
      { category: "Core", items: ["React 18", "TypeScript", "Vite"] },
      { category: "State", items: ["Redux Toolkit", "RTK Query"] },
      { category: "UI", items: ["Tailwind CSS", "shadcn/ui", "Recharts"] },
      { category: "Infra", items: ["Vercel", "GitHub Actions"] },
    ],
    stack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Recharts",
      "Tailwind CSS",
      "shadcn/ui",
      "Vite",
      "Vercel",
    ],

    architecture: [
      {
        title: "Feature-folder structure",
        body: "Each product domain (analytics, billing, users) owns its slice, components, and API hooks. Cross-cutting concerns (auth, theme, error boundaries) live in a top-level /lib layer. This made onboarding a second engineer a matter of pointing them at one folder.",
      },
      {
        title: "Normalised Redux state",
        body: "Tenant and metric data is stored as normalised entity maps via createEntityAdapter. Selectors never traverse arrays — lookups are O(1). This eliminated an entire class of consistency bugs when data was updated from multiple sockets.",
      },
      {
        title: "Component abstraction layer",
        body: "Recharts is wrapped in thin chart primitives (LineChart, BarChart, DonutChart) that enforce consistent margins, colour tokens, and responsive container behaviour. Consumers never touch Recharts config directly — this let us upgrade the library without touching 40+ usage sites.",
      },
      {
        title: "Server state via RTK Query",
        body: "All data fetching is declarative through RTK Query endpoints. Cache invalidation is tag-based, so a mutation to a billing record automatically re-fetches the billing summary without manual store coordination.",
      },
    ],

    decisions: [
      "Chose Redux Toolkit with normalized state to avoid prop drilling across deeply nested chart components.",
      "Used Recharts with custom wrapper components to abstract chart configuration and enforce consistent styling.",
      "Implemented route-based code splitting with React Router v6 lazy() to keep initial bundle under 120KB.",
    ],

    challenges: [
      "Handling real-time data updates without causing excessive re-renders — solved by memoizing selectors with createSelector.",
      "Building a responsive layout that works across 4 breakpoints while maintaining data density.",
      "Coordinating optimistic UI updates for table edits while keeping server state as the single source of truth.",
      "Implementing per-tenant theme tokens without duplicating the full Tailwind config for each tenant.",
    ],

    performance: [
      {
        metric: "Initial JS bundle",
        detail:
          "117KB gzipped via route-level code splitting and tree shaking.",
      },
      {
        metric: "Largest Contentful Paint",
        detail:
          "< 1.4s on 4G — achieved by preloading the above-fold chart data in the route loader.",
      },
      {
        metric: "Table re-renders",
        detail:
          "Reduced from 240ms → 18ms by virtualising rows with a custom windowing hook.",
      },
      {
        metric: "Selector computation",
        detail:
          "Memoized with createSelector — repeated calls cost 0.02ms instead of 12ms.",
      },
    ],

    demo: "https://analytics-dashboard-seven-kappa.vercel.app/",
    github: "https://github.com/Sgrprsd/analytics_dashboard",
  },

  {
    id: "fabits-platform",
    slug: "fabits-platform",
    title: "Fabits Investment Platform",
    imageSrc: '/fabits_project_ss_2.png',
    tagline:
      "Production fintech platform with real-time updates and role-based admin system.",
    role: "Frontend Developer",
    year: "2024–2025",
    accentColor: "#0EA5E9",
    summary:
      "A user-centric investment platform built for retail investors. Designed scalable frontend architecture, implemented secure authentication flows, real-time updates via SSE, and a role-based admin dashboard for operational control.",

    // screenshots: [
    //   {
    //     label: "User Investment Dashboard",
    //     description:
    //       "Portfolio overview with real-time updates and performance tracking",
    //     accentClass: "bg-sky-500",
    //   },
    //   {
    //     label: "Admin Panel",
    //     description:
    //       "Role-based access control for plan management and user activity monitoring",
    //     accentClass: "bg-sky-500",
    //   },
    //   {
    //     label: "Marketing Landing Pages",
    //     description:
    //       "High-conversion responsive landing pages built with modern UI stack",
    //     accentClass: "bg-sky-500",
    //   },
    // ],

    stackGroups: [
      { category: "Core", items: ["React", "JavaScript"] },
      { category: "State", items: ["Recoil"] },
      { category: "UI", items: ["Tailwind CSS", "shadcn/ui", "Material-UI"] },
      { category: "Infra", items: ["AWS EC2", "S3", "Route 53"] },
    ],
    stack: [
      "React",
      "JavaScript",
      "Recoil",
      "Tailwind CSS",
      "shadcn/ui",
      "Material-UI",
      "SSE",
      "AWS",
      "Capacitor",
    ],

    architecture: [
      {
        title: "Role-based access control",
        body: "Built secure admin and user flows using token-based authentication and permission guards. Admin dashboard exposed plan creation, user portfolio monitoring, and registration tracking.",
      },
      {
        title: "Real-time data via SSE",
        body: "Integrated Server-Sent Events to push live portfolio updates without polling, improving perceived responsiveness.",
      },
      {
        title: "Analytics-driven decisions",
        body: "Integrated CleverTap and Mixpanel to track engagement metrics, enabling product-level decision making.",
      },
    ],

    decisions: [
      "SSE chosen over WebSockets for one-directional live data — simpler to scale and reconnect automatically.",
      "Recoil used for fine-grained atom-based state to avoid prop drilling across deeply nested investment components.",
      "Capacitor enabled a single React codebase to ship on web, Android, and iOS without maintaining separate native projects.",
    ],

    challenges: [
      "Managing real-time updates without triggering unnecessary component re-renders.",
      "Securing sensitive investment data while maintaining responsive UX.",
      "Ensuring cross-device responsiveness for financial dashboards.",
    ],

    performance: [
      {
        metric: "User engagement",
        detail:
          "Improved by 20% after redesigning dashboard flows and optimizing performance.",
      },
      {
        metric: "Deployment reliability",
        detail:
          "Handled AWS deployment pipeline ensuring scalable and secure hosting.",
      },
    ],

    demo: "https://mywealth.fabits.com/login",
    // github: "#",
  },

  {
    id: "loan-resolution-platform",
    slug: "loan-resolution-platform",
    title: "Loan Resolution Platform",
    tagline:
      "Automated debt recovery system with secure authentication and API integrations.",
    role: "Full Stack Developer",
    year: "2022",
    accentColor: "#6366F1",
    imageSrc: '/credgenics_project_ss_1.png',
    summary:
      "A fintech platform built to automate debt recovery workflows for banks and NBFCs. Implemented authentication flows, admin modules, API integrations, and performance optimizations to support large-scale financial operations.",

    // screenshots: [
    //   {
    //     label: "Authentication Flow",
    //     description: "Secure sign-in, OTP verification, and role-based access",
    //     accentClass: "bg-indigo-500",
    //   },
    //   {
    //     label: "Admin Workflow Panel",
    //     description:
    //       "Admin tools for monitoring recovery pipelines and user status",
    //     accentClass: "bg-indigo-500",
    //   },
    //   {
    //     label: "Chat & Payment Module",
    //     description:
    //       "Integrated chat interface and payment flows for debtor interaction",
    //     accentClass: "bg-indigo-500",
    //   },
    // ],

    stackGroups: [
      { category: "Core", items: ["React", "Node.js", "JavaScript"] },
      { category: "Database", items: ["MongoDB", "SQL"] },
      { category: "UI", items: ["Material-UI"] },
    ],
    stack: [
      "React",
      "Node.js",
      "MongoDB",
      "SQL",
      "Express",
      "Material-UI",
      "REST APIs",
    ],

    architecture: [
      {
        title: "API-driven architecture",
        body: "Designed RESTful APIs and integrated third-party financial services to retrieve credit scores and user reliability metrics.",
      },
      {
        title: "Modular UI components",
        body: "Built reusable UI components to support micro-frontend architecture and reduce duplication.",
      },
      {
        title: "Performance optimization",
        body: "Implemented code-splitting and lazy loading for large React modules to improve load time.",
      },
    ],

    decisions: [
      "REST over GraphQL for simplicity — client requirements were straightforward and well-defined CRUD operations.",
      "MongoDB chosen for flexible document schemas across varying debtor profile structures.",
      "Material-UI provided rapid, accessible component delivery aligned with the client's existing design language.",
    ],

    challenges: [
      "Handling secure financial data with strict validation flows.",
      "Coordinating frontend-backend communication across multiple services.",
      "Optimizing performance for large datasets and complex workflows.",
    ],

    performance: [
      {
        metric: "Load time improvement",
        detail:
          "Reduced initial load time through code splitting and lazy loading.",
      },
      {
        metric: "Workflow efficiency",
        detail:
          "Streamlined debt recovery automation via modular system design.",
      },
    ],

    demo: "https://www.credgenics.com/",
    // github: "#",
  },
];

// ─── Skills ───────────────────────────────────────────────────────────────────

export const skills = [
  {
    category: "Core",
    items: ["React 18", "TypeScript", "JavaScript (ES2022+)"],
  },
  {
    category: "State & Data",
    items: ["Redux Toolkit", "Axios", "React Query"],
  },
  {
    category: "UI & Visualization",
    items: ["Tailwind CSS", "shadcn/ui", "Recharts", "Radix UI"],
  },
  {
    category: "Tooling & Deployment",
    items: ["Git", "Vite", "Vercel", "ESLint", "Prettier"],
  },
];

// ─── Approach ─────────────────────────────────────────────────────────────────

export const approach = [
  {
    title: "Scalable Architecture",
    body: "I structure apps around feature folders — co-locating components, hooks, and state per domain. Shared code lives in a /lib layer. This keeps modules independent and onboarding fast.",
  },
  {
    title: "Async State Management",
    body: "RTK Query for server state, Redux slices for UI state, local useState only where scope is truly local. I treat async as a first-class concern — not an afterthought.",
  },
  {
    title: "Performance",
    body: "Route-level code splitting by default. Memoized selectors with createSelector. Component profiling before optimization. I measure before I optimize.",
  },
  {
    title: "UX Thinking",
    body: "Every loading state, error boundary, and empty state gets designed intentionally. Fast perceived performance matters as much as actual performance.",
  },
];

// ─── Experience ───────────────────────────────────────────────────────────────

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  type: "full-time" | "contract";
  highlights: string[];
  stack: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Frontend Developer",
    company: "Fabits (Shareway Securities)",
    period: "Jul 2024 – May 2025",
    location: "Bengaluru, India",
    type: "full-time",
    highlights: [
      "Led front-end development of an investment platform — drove a 20% uplift in user engagement through UX improvements and performance work.",
      "Built SSE-powered real-time data feeds for live investment tracking and user registration events.",
      "Delivered a secure, role-based admin dashboard with granular permission control.",
      "Integrated CleverTap and Mixpanel analytics pipelines, enabling the product team to make data-driven decisions on retention flows.",
      "Converted the React web app to native Android/iOS binaries using Capacitor — shipped to both app stores without a separate mobile codebase.",
      "Contributed to AWS infrastructure (EC2, S3, Route 53) and CI/CD deployment pipelines.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "SSE",
      "Capacitor",
      "AWS",
      "CleverTap",
      "Mixpanel",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Cloud Analogy",
    period: "Aug 2021 – May 2023",
    location: "Chandigarh, India",
    type: "full-time",
    highlights: [
      "Built and shipped multiple MERN stack applications from feature spec to production across fintech and enterprise clients.",
      "Designed and maintained REST APIs consumed by web and mobile frontends.",
      "Architected MongoDB and SQL schemas for a debt recovery automation module handling high-volume transaction records.",
      "Built reusable UI component libraries across micro-frontend architectures, reducing duplicate code across 4 product teams.",
      "Operated in Agile sprints — wrote tickets, demoed work, and collaborated directly with QA and product leads.",
    ],
    stack: ["React", "Node.js", "MongoDB", "SQL", "Express", "REST APIs"],
  },
];

// ─── Education ────────────────────────────────────────────────────────────────

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export const education: EducationItem[] = [
  {
    degree: "Full-Stack Web Development (MERN)",
    institution: "Masai School",
    period: "2023 – 2024",
    note: "Intensive, outcome-driven program. Built 10+ projects under daily code reviews.",
  },
  {
    degree: "B.Tech in Computer Science",
    institution: "Lovely Professional University",
    period: "2017 – 2021",
  },
];
