import type {
  AiAgent,
  AiCapability,
  AudienceSolution,
  Award,
  BlogPost,
  CaseStudy,
  ComparisonCategory,
  ComparisonRow,
  Faq,
  FeatureBlock,
  FooterColumn,
  IntegrationCategory,
  NavGroup,
  OfficeLocation,
  PlatformTab,
  PricingSegment,
  Stat,
  Testimonial
} from "@/lib/types";

export const siteConfig = {
  name: "ObliqAI Recruiter",
  tagline: "AI Recruitment Software",
  url: "https://obliqairecruiter.vercel.app",
  description:
    "AI recruitment software for search specialists, recruiters and talent acquisition teams. ATS, Recruiting CRM and AI on one platform."
} as const;

export const announcement = {
  emoji: "🚀",
  text: "ObliqAI Recruiter MCP Is Now Live! Search, Compare & Analyse Candidates in ChatGPT & Claude",
  linkLabel: "Learn More",
  href: "/ai#mcp"
} as const;

/* -------------------------------- Site widgets -------------------------------- */

export const floatingCtas = [
  { label: "Explore AI Agents", href: "/ai#agents" },
  { label: "Book a Demo", href: "/demo" },
  { label: "View Pricing", href: "/pricing" },
  { label: "Talk to Sales", href: "/demo" }
] as const;

export const chatWidget = {
  agent: "Aimi",
  greeting:
    "Hi 👋 I'm Aimi! Welcome to ObliqAI Recruiter. I'm here to help you find the best hiring solution for your team. What would you like to explore?",
  quickReplies: [
    { label: "Explore AI Agents", href: "/ai" },
    { label: "Book a Demo", href: "/demo" },
    { label: "View Pricing", href: "/pricing" },
    { label: "Talk to Sales", href: "/demo" }
  ],
  placeholder: "Type your message…"
} as const;

export const cookieNotice = {
  text: "ObliqAI Recruiter uses cookies to improve your experience on our site. Before you continue, let us know you're okay with our use of cookies, in accordance with our Privacy Policy.",
  acceptLabel: "Accept Cookies"
} as const;

/* ---------------------------------- Navigation --------------------------------- */

export const navGroups: readonly NavGroup[] = [
  {
    label: "Features",
    columns: [
      {
        title: "AI Capabilities",
        items: [
          { label: "AI Agents", href: "/ai#agents", description: "7 named agents working 24/7" },
          { label: "AI Matching", href: "/ai#matching", description: "Semantic candidate ranking" },
          { label: "Generative AI", href: "/ai#generative", description: "JDs, summaries and emails" },
          { label: "Conversational AI", href: "/ai#conversational", description: "Chat and voice screening" },
          { label: "MCP Connector", href: "/ai#mcp", description: "Query your ATS from ChatGPT", badge: "New" }
        ]
      },
      {
        title: "Platform Capabilities",
        items: [
          { label: "Applicant Tracking", href: "/features/applicant-tracking-system" },
          { label: "Recruiting CRM", href: "/features/recruiting-crm" },
          { label: "Recruitment Automation", href: "/features/recruitment-automation" },
          { label: "Recruitment Marketing", href: "/features#marketing" },
          { label: "Reporting & Compliance", href: "/features#reporting" },
          { label: "Team Collaboration", href: "/features#collaboration" }
        ]
      }
    ],
    footerLinks: [
      { label: "See all features", href: "/features" },
      { label: "Browse integrations", href: "/integrations" },
      { label: "Data migration", href: "/about#migration" },
      { label: "On-premise option", href: "/about#on-premise" }
    ]
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  {
    label: "Resources",
    columns: [
      {
        title: "Knowledge Hub",
        items: [
          { label: "Blogs", href: "/blog" },
          { label: "Case Studies", href: "/blog?category=Case+Studies" },
          { label: "E-Books", href: "/blog?category=E-Books" },
          { label: "Webinars", href: "/blog?category=Webinars" }
        ]
      },
      {
        title: "Learn",
        items: [
          { label: "Job Descriptions", href: "/blog?category=Job+Descriptions" },
          { label: "Podcasts", href: "/blog?category=Podcasts" },
          { label: "Glossary", href: "/blog?category=Glossary" },
          { label: "FAQs", href: "/pricing#faq" }
        ]
      }
    ]
  }
];

export const secondaryNav = [
  { label: "Executive Search", href: "/solutions/executive-search" },
  { label: "Recruitment & Staffing Agencies", href: "/solutions/recruitment-agencies" },
  { label: "Direct Employers", href: "/solutions/direct-employers" }
] as const;

export const languages = ["EN", "ES", "DE", "FR"] as const;

/* ------------------------------------ Hero ------------------------------------- */

export const heroContent = {
  badge: "ObliqAI Recruiter",
  headline: "AI Recruitment Software for Search Specialists, Recruiters & Talent Acquisition Teams",
  subheadline:
    "10,000+ search specialists, recruiters & TA teams trust ObliqAI Recruiter in 70+ countries.",
  socialProof: {
    highlight: "10,000+ search specialists, recruiters & TA teams",
    rest: "trust ObliqAI Recruiter in 70+ countries"
  },
  primaryCta: { label: "Get a Demo", href: "/demo" },
  secondaryCta: { label: "Explore AI Capabilities", href: "/ai" },
  assurances: ["Free monthly AI credits", "Data migration included", "No credit card required"]
} as const;

export const customerLogos = [
  { name: "Urban Recruits", src: "/assets/customer/urbanRecruits.webp" },
  { name: "Southwestern", src: "/assets/customer/southwestern.webp" },
  { name: "Fidel Consulting", src: "/assets/customer/fidelConsulting.webp" },
  { name: "United HR Solutions", src: "/assets/customer/uhr.webp" },
  { name: "LHC International", src: "/assets/customer/lhc-logo.webp" },
  { name: "Antal", src: "/assets/customer/antal.webp" },
  { name: "Watershed Consulting", src: "/assets/customer/watershedconsulting.webp" },
  { name: "One Seven", src: "/assets/customer/oneSeven.webp" },
  { name: "PSI", src: "/assets/customer/PSI.webp" },
  { name: "WeSearch", src: "/assets/customer/wesearch.webp" },
  { name: "CA Mining", src: "/assets/customer/CA-MINING.webp" },
  { name: "Elsner", src: "/assets/customer/elsner.webp" },
  { name: "Hit Contract", src: "/assets/customer/hitcontract.webp" },
  { name: "Systemart", src: "/assets/customer/systemart.webp" },
  { name: "Rysun", src: "/assets/customer/rysun.png" }
] as const;

/* -------------------------------- Platform tabs -------------------------------- */

export const platformTabs = [
  {
    id: "ats",
    label: "Applicant Tracking System",
    headline: "Next-Gen AI Applicant Tracking for Modern Hiring",
    description:
      "Track every candidate from application to offer on a single pipeline, with AI doing the parsing, ranking and scheduling busywork.",
    icon: "workflow",
    features: [
      "AI-powered resume parsing",
      "Customizable hiring pipelines",
      "Post to 50+ job boards",
      "Interview scheduling & reminders",
      "Candidate self-service portal",
      "GDPR-compliant consent management"
    ],
    ctaLabel: "Explore ATS",
    ctaHref: "/features/applicant-tracking-system"
  },
  {
    id: "crm",
    label: "Recruitment CRM",
    headline: "Manage Clients & Candidates Seamlessly",
    description:
      "One relationship database for candidates and clients, so long-term talent pools and business development live side by side.",
    icon: "crm",
    features: [
      "Centralized candidate & client database",
      "Market mapping & talent intelligence",
      "Off-limits and conflict tracking",
      "Automated sourcing campaigns",
      "Client & hiring manager portal",
      "Full communication history"
    ],
    ctaLabel: "Explore CRM",
    ctaHref: "/features/recruiting-crm"
  },
  {
    id: "automation",
    label: "Recruitment Automation",
    headline: "Automate Hiring with AI-Enabled Hiring Automation",
    description:
      "Replace the manual follow-ups, status updates and data entry that eat a recruiter's day with triggered workflows.",
    icon: "automation",
    features: [
      "Visual workflow automation",
      "Automated follow-up sequences",
      "AI-generated JDs, emails & summaries",
      "Task automation & assignment",
      "Bulk candidate actions",
      "Event-triggered sequences"
    ],
    ctaLabel: "Explore Automation",
    ctaHref: "/features/recruitment-automation"
  }
] satisfies readonly PlatformTab[];

/* ------------------------------------- AI -------------------------------------- */

export const aiAgents = [
  {
    name: "Aira",
    role: "AI Co-Pilot Agent",
    description: "Sits beside every recruiter, drafting, summarizing and suggesting the next best action.",
    accent: "brand",
    image: "/assets/ai/aira.jpg"
  },
  {
    name: "Sam",
    role: "Sourcing Agent",
    description: "Continuously scans your database and external sources for candidates that fit open roles.",
    accent: "violet",
    image: "/assets/ai/sam.jpg"
  },
  {
    name: "Hector",
    role: "Headhunting Agent",
    description: "Builds passive-candidate longlists for hard-to-fill and confidential searches.",
    accent: "accent",
    image: "/assets/ai/hector.jpg"
  },
  {
    name: "Victor",
    role: "Voice AI Agent",
    description: "Runs first-round phone screens and captures structured notes while you sleep.",
    accent: "amber",
    image: "/assets/ai/victor.jpg"
  },
  {
    name: "Martha",
    role: "Match Monitor Agent",
    description: "Watches every new profile and alerts you when someone matches an active requirement.",
    accent: "rose",
    image: "/assets/ai/Martha.jpg"
  },
  {
    name: "Peter",
    role: "Executive Research Agent",
    description: "Maps markets, org charts and competitor talent for retained executive search.",
    accent: "brand",
    image: "/assets/ai/peter.jpeg"
  },
  {
    name: "Grace",
    role: "Candidate Match Insight Agent",
    description: "Explains why a candidate ranks where they do, with evidence from their profile.",
    accent: "violet",
    image: "/assets/ai/grace.jpeg"
  }
] satisfies readonly AiAgent[];

export const aiCapabilities = [
  {
    title: "AI Recruitment Agents",
    description: "7 named agents that source, research, match, screen and submit — around the clock.",
    icon: "bot",
    href: "/ai#agents"
  },
  {
    title: "Generative AI",
    description: "Job descriptions, candidate summaries, recruiter notes and emails — generated in seconds.",
    icon: "sparkles",
    href: "/ai#generative"
  },
  {
    title: "Conversational AI",
    description: "24/7 chatbots and voice agents that screen candidates and answer queries while you sleep.",
    icon: "chat",
    href: "/ai#conversational"
  },
  {
    title: "AI Candidate Matching",
    description: "Semantic matching ranks candidates by skills, context and career relevance — not just keywords.",
    icon: "match",
    href: "/ai#matching"
  }
] satisfies readonly AiCapability[];

export const mcpContent = {
  headline: "Ask your recruitment database a question. Get an answer instantly.",
  description:
    "The MCP Connector links your ATS directly to ChatGPT and Claude. No Boolean. No filters. Just ask.",
  platforms: ["ChatGPT", "Claude"],
  ctaLabel: "See MCP in action",
  ctaHref: "/demo"
} as const;

export const mcpQueries = [
  "Find CFO candidates in Germany with private equity experience",
  "Compare candidates 228 and 252 for the CTO role — who's the stronger fit?",
  "Show immediately available senior engineers with Python experience"
] as const;

/* -------------------------------- Differentiation ------------------------------- */

export const comparisonRows = [
  {
    capability: "Role of AI",
    traditional: "None — stores data, you do the work",
    competitors: "Bolt-on features added later",
    ismart: "AI-native, purpose-built for recruiting"
  },
  {
    capability: "Data model",
    traditional: "Separate ATS and CRM silos",
    competitors: "Integrated via sync jobs",
    ismart: "One shared data layer"
  },
  {
    capability: "Executive search",
    traditional: "Not supported",
    competitors: "Generic pipelines only",
    ismart: "Market mapping and off-limits built in"
  },
  {
    capability: "Deployment",
    traditional: "Cloud only",
    competitors: "Cloud only",
    ismart: "Cloud or on-premise"
  }
] satisfies readonly ComparisonRow[];

export const differentiators = [
  "Named AI agents for executive research & headhunting",
  "Market mapping & off-limits conflict tracking",
  "Branded executive candidate presentations",
  "Semantic AI candidate matching",
  "Voice AI agent for automated screening",
  "Generative AI for JDs, summaries, emails & submissions",
  "ChatGPT and Claude integration via MCP",
  "Full ATS + Recruiting CRM on a shared data layer",
  "On-premise deployment option",
  "Personalized onboarding & dedicated support"
] as const;

/* ---------------------------------- Audiences ---------------------------------- */

export const audienceSolutions = [
  {
    title: "Executive Search",
    subtitle: "Search Specialists & Retained Search Firms",
    description:
      "Market mapping, AI executive research, off-limits tracking and branded presentations for high-stakes assignments.",
    icon: "search",
    features: [
      "Market Mapping & Talent Intelligence",
      "AI Executive Research Agents (Peter)",
      "Off-Limits & Conflict Tracking",
      "Branded Candidate Presentations",
      "Long-Term Executive CRM"
    ],
    ctaLabel: "Explore Executive Search Software",
    href: "/solutions/executive-search"
  },
  {
    title: "Recruitment & Staffing",
    subtitle: "Recruitment & Staffing Agencies",
    description:
      "A unified CRM for candidates and clients, AI sourcing, automated workflows and multi-board posting.",
    icon: "candidate",
    features: [
      "AI Sourcing Agent (Sam)",
      "Client & Candidate Pipeline CRM",
      "Job Posting to 50+ Boards",
      "Automated Candidate Follow-Ups",
      "Placement & Revenue Tracking"
    ],
    ctaLabel: "Explore Recruitment Agency Software",
    href: "/solutions/recruitment-agencies"
  },
  {
    title: "Direct Employers",
    subtitle: "In-House & Corporate Talent Acquisition Teams",
    description:
      "A complete ATS with AI sourcing, automated workflows and hiring manager collaboration built in.",
    icon: "globe",
    features: [
      "Full ATS with AI Matching",
      "Hiring Manager Collaboration Portal",
      "Conversational AI for Candidate Screening",
      "Reporting & GDPR Compliance",
      "On-Premise Option Available"
    ],
    ctaLabel: "Explore In-House Hiring Software",
    href: "/solutions/direct-employers"
  }
] satisfies readonly AudienceSolution[];

export const audienceExtraLinks = [
  { label: "Staffing Agencies", href: "/solutions/recruitment-agencies" },
  { label: "RPO Providers", href: "/solutions/recruitment-agencies" },
  { label: "High Volume Recruiting", href: "/solutions/direct-employers" },
  { label: "Startups", href: "/solutions/direct-employers" }
] as const;

/* -------------------------------- Case studies --------------------------------- */

export const caseStudies = [
  {
    company: "We Search @ Searchers & Staffers Corp",
    segment: "Executive Search",
    challenge: "Fragmented candidate data and slow longlist delivery held up client presentations.",
    outcome: "Consolidated everything into one searchable executive CRM with AI research support.",
    metric: "60%",
    metricLabel: "faster longlist delivery"
  },
  {
    company: "CA Mining",
    segment: "Recruitment Agency",
    challenge: "An underperforming ATS could not keep up with hiring across five continents.",
    outcome: "Replaced it with AI screening and matching across Africa, Australia, Asia, Europe and the Americas.",
    metric: "36%",
    metricLabel: "lower cost-per-hire"
  },
  {
    company: "LHC International",
    segment: "Global Search Firm",
    challenge: "Multi-office teams duplicated work with no shared view of candidates or clients.",
    outcome: "Automated repeat tasks and centralized data to accelerate multi-market hiring.",
    metric: "Global",
    metricLabel: "multi-office deployment"
  }
] satisfies readonly CaseStudy[];

/* -------------------------------- Testimonials --------------------------------- */

export const testimonials = [
  {
    quote:
      "Easy-to-use ATS with powerful candidate management and client-based job organization. It fits exactly how our search team already works.",
    name: "Zandra",
    title: "Executive Search Specialist",
    company: "We Search",
    country: "Philippines",
    rating: 5
  },
  {
    quote: "Great candidate management system, good technical support, and competitive pricing.",
    name: "Tamar",
    title: "Managing Director",
    company: "Talingual",
    country: "United Kingdom",
    rating: 5
  },
  {
    quote: "A very well customisable system for a very good price.",
    name: "Markéta",
    title: "Executive & Direct Search Professional",
    company: "SBR Recruitment",
    country: "Czechia",
    rating: 5
  },
  {
    quote:
      "After 3 years of researching solutions, I am happy to finally have found the best staffing software for our business.",
    name: "Stephanie Weitz",
    title: "Talent Consultant",
    company: "Talent Brand",
    country: "South Africa",
    rating: 5
  },
  {
    quote:
      "Excellent. The product works very well and meets our needs. Support and development staff were knowledgeable and responsive.",
    name: "Lawrence Kieffer",
    title: "COO",
    company: "Fidel Consulting",
    country: "Japan",
    rating: 5
  },
  {
    quote:
      "With automation workflows and visibility on the candidate journey, we reduced time-to-hire by 57%.",
    name: "Nitin Shah",
    title: "CEO",
    company: "Systemart LLC",
    country: "United States",
    rating: 5
  }
] satisfies readonly Testimonial[];

/* -------------------------------- Integrations --------------------------------- */

export const integrations = [
  { category: "Email & Calendar", tools: ["Outlook 365", "Gmail", "Google Calendar", "Microsoft Teams", "Google Meet"] },
  { category: "AI Platforms", tools: ["ChatGPT", "Claude", "Apollo"] },
  { category: "Job Boards", tools: ["LinkedIn", "Indeed", "Jooble", "Talent.com", "Monster"] },
  { category: "Messaging", tools: ["WhatsApp", "Twilio", "Slack"] },
  { category: "Marketing", tools: ["Mailchimp", "HubSpot", "Zapier"] },
  { category: "Assessments", tools: ["TestGorilla", "Codility", "HackerRank"] }
] satisfies readonly IntegrationCategory[];

export const integrationHighlights = [
  "Outlook 365",
  "Gmail",
  "Apollo",
  "ChatGPT",
  "Claude",
  "LinkedIn",
  "Jooble",
  "Indeed",
  "Talent.com",
  "WhatsApp",
  "Mailchimp",
  "Twilio",
  "Microsoft Teams",
  "Google Meet"
] as const;

/* ------------------------------------- FAQs ------------------------------------ */

export const homeFaqs = [
  {
    question: "What is the best AI recruitment software for agencies and HR teams in 2026?",
    answer:
      "ObliqAI Recruiter combines AI candidate matching, CV parsing and a unified ATS + CRM in one platform. Rather than bolting AI onto an older system, matching, sourcing and screening are built into the workflow, which is what agencies and in-house teams tell us makes the difference day to day."
  },
  {
    question: "Does ObliqAI Recruiter include both an ATS and a Recruitment CRM?",
    answer:
      "Yes. Both run on a single shared data layer from one workspace, so candidate records, client relationships and job pipelines never fall out of sync — no syncing between two tools, no duplicate data entry."
  },
  {
    question: "Can I use ChatGPT or Claude to search my candidate database?",
    answer:
      "Yes. The MCP Connector links your ATS directly to ChatGPT and Claude, so you can ask questions in plain language — \"find CFO candidates in Germany with private equity experience\" — instead of building Boolean strings and filters."
  },
  {
    question: "Which recruitment software is best for executive search firms?",
    answer:
      "Executive search needs market mapping, off-limits tracking, passive candidate research and branded client presentations. ObliqAI Recruiter ships all four, plus a dedicated executive research agent and client portals for sharing shortlists."
  },
  {
    question: "How does ObliqAI Recruiter's AI differ from Clockwork, Cluen, Invenias, Bullhorn or Vincere?",
    answer:
      "The main difference is that AI is integrated rather than bolted on, and ObliqAI Recruiter was an early adopter of MCP for natural-language database access. Setup is also simpler — most teams are live in days rather than months, with data migration and onboarding included."
  }
] satisfies readonly Faq[];

export const pricingFaqs = [
  {
    question: "How is ObliqAI Recruiter priced?",
    answer:
      "Pricing is per user per month and depends on your recruitment type, team size and the modules you need. Because agency and in-house needs differ so much, we quote each team individually rather than publishing a single list price."
  },
  {
    question: "Is there a free trial?",
    answer:
      "We start every team with a personalized 60-minute demo built around your recruitment type, then a hands-on trial of the workspace configured with your own workflows."
  },
  {
    question: "What are AI credits and how many do I get?",
    answer:
      "AI credits power agent runs, generative AI drafts and voice screening. Every plan includes a free monthly allocation from day one, and you can top up if you need more in a heavy hiring month."
  },
  {
    question: "Can I change plans later?",
    answer:
      "Yes. You can move between plans at any time, and limits on active jobs and candidate records update immediately."
  },
  {
    question: "Do you help migrate data from our current system?",
    answer:
      "Yes, data migration is included. We regularly move teams from Bullhorn, Vincere, Invenias, Cluen, spreadsheets and in-house systems, and we map your existing fields rather than forcing our structure on you."
  },
  {
    question: "Is on-premise deployment available?",
    answer:
      "Yes, for enterprise teams. It is one of the few platforms in this category offering full control over your own data and infrastructure, which matters for regulated industries and government work."
  },
  {
    question: "Is ObliqAI Recruiter GDPR compliant?",
    answer:
      "Yes. Consent management, data encryption, audit trails, retention rules and a right-to-be-forgotten workflow are built in rather than added as an afterthought."
  },
  {
    question: "What support and onboarding are included?",
    answer:
      "Every plan includes personalized onboarding and a dedicated support contact. Training sessions are run for your team on your own configuration, not generic recorded videos."
  }
] satisfies readonly Faq[];

/* ------------------------------------ Pricing ---------------------------------- */

export const pricingStats = [
  { value: "36%", label: "Lower cost-per-hire" },
  { value: "57%", label: "Faster time-to-hire" },
  { value: "70+", label: "Countries served" },
  { value: "10,000+", label: "Recruiters onboard" }
] satisfies readonly Stat[];

export const pricingSegments = [
  {
    id: "agencies",
    label: "Recruitment Agencies & Firms",
    headline: "Built for agencies billing on placements",
    description:
      "For recruitment agencies, staffing firms and executive search practices managing multiple clients at once.",
    plans: [
      {
        name: "Startup",
        description: "For independent recruiters and small agency teams finding their rhythm.",
        price: "Custom",
        priceNote: "per user / month",
        limits: ["Up to 10,000 candidates", "10 active jobs", "Unlimited users"],
        features: [
          "Applicant tracking system",
          "Recruiting CRM",
          "Resume parsing & AI matching",
          "Job posting to 50+ boards",
          "Email & calendar sync",
          "Free monthly AI credits"
        ],
        ctaLabel: "Get Custom Pricing"
      },
      {
        name: "Professional",
        description: "For growing agencies running high placement volume across many clients.",
        price: "Custom",
        priceNote: "per user / month",
        highlighted: true,
        limits: ["Unlimited candidates", "Unlimited active jobs", "Unlimited users"],
        features: [
          "Everything in Startup",
          "AI recruitment agents (Sam, Hector, Martha)",
          "Recruitment automation workflows",
          "Client & hiring manager portal",
          "Placement & revenue tracking",
          "Market mapping & off-limits tracking",
          "MCP Connector for ChatGPT & Claude",
          "Priority support & dedicated onboarding"
        ],
        ctaLabel: "Get Custom Pricing"
      }
    ]
  },
  {
    id: "corporate",
    label: "Corporate & In-House Teams",
    headline: "Built for talent acquisition teams hiring their own",
    description:
      "For in-house TA teams and corporate HR departments managing internal hiring end to end.",
    plans: [
      {
        name: "Starter",
        description: "For small in-house teams replacing spreadsheets and inbox-only hiring.",
        price: "Custom",
        priceNote: "per user / month",
        limits: ["Up to 10,000 candidates", "5 active jobs", "Unlimited users"],
        features: [
          "Applicant tracking system",
          "Careers page & job posting",
          "Resume parsing & AI matching",
          "Interview scheduling",
          "Email & calendar sync",
          "Free monthly AI credits"
        ],
        ctaLabel: "Get Custom Pricing"
      },
      {
        name: "Growth",
        description: "For scaling companies with repeatable hiring workflows across departments.",
        price: "Custom",
        priceNote: "per user / month",
        highlighted: true,
        limits: ["Unlimited candidates", "15 active jobs", "Unlimited users"],
        features: [
          "Everything in Starter",
          "Recruitment automation workflows",
          "Hiring manager collaboration portal",
          "Structured interview scorecards",
          "Conversational AI screening",
          "Reporting & analytics dashboards",
          "Offer letter generation & e-signature"
        ],
        ctaLabel: "Get Custom Pricing"
      },
      {
        name: "Pro",
        description: "For enterprise talent teams with governance and compliance requirements.",
        price: "Custom",
        priceNote: "per user / month",
        limits: ["Unlimited candidates", "Unlimited active jobs", "Unlimited users"],
        features: [
          "Everything in Growth",
          "Full AI agent roster",
          "MCP Connector for ChatGPT & Claude",
          "Role-based access & audit logs",
          "Advanced GDPR & compliance controls",
          "Custom integrations & API access",
          "On-premise deployment option",
          "Dedicated success manager"
        ],
        ctaLabel: "Get Custom Pricing"
      }
    ]
  }
] satisfies readonly PricingSegment[];

export const comparisonTable = [
  {
    category: "Recruitment Marketing",
    rows: [
      { feature: "Branded careers page", availability: [true, true, true] },
      { feature: "Job posting to 50+ boards", availability: [true, true, true] },
      { feature: "Social media job sharing", availability: [true, true, true] },
      { feature: "Employee referral campaigns", availability: [false, true, true] },
      { feature: "Sponsored job campaigns", availability: [false, true, true] }
    ]
  },
  {
    category: "Applicant Tracking System",
    rows: [
      { feature: "Customizable hiring pipelines", availability: [true, true, true] },
      { feature: "Resume parsing", availability: [true, true, true] },
      { feature: "Interview scheduling", availability: [true, true, true] },
      { feature: "Structured scorecards", availability: [false, true, true] },
      { feature: "Offer letter generation & e-signature", availability: [false, true, true] },
      { feature: "Onboarding workflows", availability: [false, false, true] }
    ]
  },
  {
    category: "Recruiting CRM",
    rows: [
      { feature: "Candidate & client database", availability: [true, true, true] },
      { feature: "Communication history", availability: [true, true, true] },
      { feature: "Talent pools & segmentation", availability: [false, true, true] },
      { feature: "Market mapping", availability: [false, true, true] },
      { feature: "Off-limits & conflict tracking", availability: [false, true, true] }
    ]
  },
  {
    category: "AI Features",
    rows: [
      { feature: "AI candidate matching", availability: [true, true, true], ai: true },
      { feature: "Generative AI job descriptions", availability: [true, true, true], ai: true },
      { feature: "AI candidate summaries", availability: [false, true, true], ai: true },
      { feature: "AI sourcing agent (Sam)", availability: [false, true, true], ai: true },
      { feature: "Executive research agent (Peter)", availability: [false, false, true], ai: true },
      { feature: "Voice AI screening (Victor)", availability: [false, false, true], ai: true },
      { feature: "MCP Connector for ChatGPT & Claude", availability: [false, false, true], ai: true }
    ]
  },
  {
    category: "Recruitment Automation",
    rows: [
      { feature: "Automated email sequences", availability: [true, true, true] },
      { feature: "Task automation & assignment", availability: [false, true, true] },
      { feature: "Event-triggered workflows", availability: [false, true, true] },
      { feature: "Bulk candidate actions", availability: [false, true, true] },
      { feature: "Custom workflow builder", availability: [false, false, true] }
    ]
  },
  {
    category: "Integrations",
    rows: [
      { feature: "Email & calendar sync", availability: [true, true, true] },
      { feature: "Job board integrations", availability: [true, true, true] },
      { feature: "Assessment tools", availability: [false, true, true] },
      { feature: "API access", availability: [false, false, true] },
      { feature: "Custom integrations", availability: [false, false, true] }
    ]
  },
  {
    category: "Training & Support",
    rows: [
      { feature: "Personalized onboarding", availability: [true, true, true] },
      { feature: "Email support", availability: [true, true, true] },
      { feature: "Data migration assistance", availability: [true, true, true] },
      { feature: "Priority support", availability: [false, true, true] },
      { feature: "Dedicated success manager", availability: [false, false, true] }
    ]
  }
] satisfies readonly ComparisonCategory[];

export const pricingBenefits = [
  { title: "Free monthly AI credits", description: "Every plan includes AI credits from day one.", icon: "sparkles" },
  { title: "Data migration included", description: "We move your existing records, mapped to your fields.", icon: "workflow" },
  { title: "Personalized onboarding", description: "Training on your configuration, not generic videos.", icon: "candidate" },
  { title: "No long lock-in", description: "Flexible terms that scale with your headcount.", icon: "shield" },
  { title: "GDPR compliant", description: "Consent, encryption, audit trails and retention rules.", icon: "security" },
  { title: "On-premise available", description: "Full control of your data and infrastructure.", icon: "globe" },
  { title: "Unlimited users", description: "Add your whole team without per-seat surprises.", icon: "crm" },
  { title: "Dedicated support", description: "A named contact who knows your setup.", icon: "chat" }
] satisfies readonly FeatureBlock[];

/* ------------------------------------- Blog ------------------------------------ */

export const blogPosts = [
  {
    title: "How AI recruitment agents changed executive search in 2026",
    category: "AI in Recruiting",
    summary:
      "Named agents now handle research, matching and first-round screening. Here is what that means for retained search practices.",
    readTime: "8 min",
    date: "12 Jul 2026",
    author: "Priya Nair"
  },
  {
    title: "ATS vs Recruitment CRM: what is the actual difference?",
    category: "Guides",
    summary:
      "They solve different problems, and running them as separate tools is where most agencies lose time. A practical breakdown.",
    readTime: "6 min",
    date: "04 Jul 2026",
    author: "Daniel Okafor"
  },
  {
    title: "Using MCP to query your candidate database in plain English",
    category: "Product",
    summary: "Connect your ATS to ChatGPT or Claude and stop writing Boolean strings. A walkthrough with real queries.",
    readTime: "5 min",
    date: "28 Jun 2026",
    author: "Marta Kowalski"
  },
  {
    title: "How CA Mining cut cost-per-hire by 36%",
    category: "Case Studies",
    summary: "Replacing an underperforming ATS with AI screening across five continents, and what the numbers looked like after.",
    readTime: "7 min",
    date: "21 Jun 2026",
    author: "ObliqAI Recruiter Team"
  },
  {
    title: "Market mapping for retained search: a working template",
    category: "Executive Search",
    summary: "How to build a defensible market map that clients actually pay for, and keep it current between assignments.",
    readTime: "10 min",
    date: "14 Jun 2026",
    author: "Priya Nair"
  },
  {
    title: "GDPR for recruiters: consent, retention and the right to be forgotten",
    category: "Compliance",
    summary: "What recruitment teams handling EU candidate data need in place, explained without the legal jargon.",
    readTime: "9 min",
    date: "06 Jun 2026",
    author: "Sofia Almeida"
  }
] satisfies readonly BlogPost[];

export const blogCategories = [
  "All",
  "AI in Recruiting",
  "Guides",
  "Product",
  "Case Studies",
  "Executive Search",
  "Compliance"
] as const;

/* ------------------------------------ Company ---------------------------------- */

export const awards = [
  { name: "Best Value ATS", source: "Capterra", year: "2026" },
  { name: "Front Runner", source: "Software Advice", year: "2026" },
  { name: "High Performer", source: "G2", year: "2025" },
  { name: "Category Leader", source: "GetApp", year: "2025" },
  { name: "Top Rated", source: "TrustRadius", year: "2025" },
  { name: "Rising Star", source: "SourceForge", year: "2025" }
] satisfies readonly Award[];

export const officeLocations = [
  { country: "United States", city: "Wilmington, DE", flag: "🇺🇸" },
  { country: "United Kingdom", city: "London", flag: "🇬🇧" },
  { country: "Mexico", city: "Mexico City", flag: "🇲🇽" },
  { country: "India", city: "Ahmedabad", flag: "🇮🇳" }
] satisfies readonly OfficeLocation[];

export const contactEmails = [
  { label: "Support", email: "support@obliqairecruiter.com" },
  { label: "Sales", email: "sales@obliqairecruiter.com" },
  { label: "Partnership", email: "partnerships@obliqairecruiter.com" }
] as const;

export const companyStats = [
  { value: "10,000+", label: "Recruiters using ObliqAI Recruiter" },
  { value: "70+", label: "Countries served" },
  { value: "4.8/5", label: "Average review rating" },
  { value: "12+", label: "Years in recruitment tech" }
] satisfies readonly Stat[];

/* ------------------------------------ Footer ----------------------------------- */

export const footerColumns = [
  {
    title: "Products",
    links: [
      { label: "Executive Search Software", href: "/solutions/executive-search" },
      { label: "Recruiting CRM Software", href: "/features/recruiting-crm" },
      { label: "Applicant Tracking System", href: "/features/applicant-tracking-system" },
      { label: "Recruitment Automation", href: "/features/recruitment-automation" },
      { label: "AI Capabilities", href: "/ai" }
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Integrations", href: "/integrations" },
      { label: "Case Studies", href: "/blog?category=Case+Studies" },
      { label: "Comparisons", href: "/pricing#compare" },
      { label: "Refer a Friend", href: "/about" },
      { label: "Reseller (VAR)", href: "/about" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Awards", href: "/about#awards" },
      { label: "Words of Trust", href: "/about#testimonials" },
      { label: "Careers", href: "/about", badge: "We're hiring!" },
      { label: "Press Kit", href: "/about" },
      { label: "Terms & Conditions", href: "/about" },
      { label: "Privacy Policy", href: "/about" }
    ]
  }
] satisfies readonly FooterColumn[];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "X", href: "https://x.com" },
  { label: "YouTube", href: "https://www.youtube.com" },
  { label: "Facebook", href: "https://www.facebook.com" }
] as const;

/* ---------------------------------- Final CTA ---------------------------------- */

export type FinalCtaOption = {
  title: string;
  description: string;
  points: readonly string[];
  ctaLabel: string;
  href: string;
  recommended?: boolean;
};

export const finalCtaOptions: readonly FinalCtaOption[] = [
  {
    title: "Personalized Demo",
    recommended: true,
    description: "A 60-minute live walkthrough built around your recruitment type.",
    points: ["Agency, executive search, staffing or in-house", "Ask questions, see real workflows"],
    ctaLabel: "Book your demo",
    href: "/demo"
  },
  {
    title: "Pricing Plans",
    description: "Flexible plans for independent recruiters, growing agencies and enterprise teams.",
    points: ["Every plan includes free monthly AI credits"],
    ctaLabel: "View pricing",
    href: "/pricing"
  },
  {
    title: "On-Premise Option",
    description: "Full control over your own data and infrastructure.",
    points: ["One of the few platforms offering this deployment"],
    ctaLabel: "Learn about on-premise",
    href: "/about#on-premise"
  }
];

export const finalCtaAssurances = [
  "Personalized demo tailored to your recruitment type",
  "Free monthly AI credits included from day one",
  "Data migration support for your existing data",
  "Onboarding included with every plan",
  "On-premise deployment available for enterprise teams"
] as const;
