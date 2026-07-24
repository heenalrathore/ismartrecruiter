import type { Metadata } from "next";
import { ProductPage } from "@/components/marketing/product-page";

export const metadata: Metadata = {
  title: "Recruiting CRM Software",
  description:
    "Manage clients and candidates in one recruitment CRM: centralized database, market mapping, off-limits tracking, automated sourcing and client portals."
};

export default function RecruitingCrmPage() {
  return (
    <ProductPage
      badge="Recruiting CRM"
      benefits={[
        "Keep warm candidates warm between assignments",
        "See every client conversation in one place",
        "Never present a candidate you are off-limits on",
        "Turn past placements into repeat business",
        "Segment talent pools by skill, seniority and availability",
        "Give clients a portal instead of another email attachment",
        "Track business development alongside delivery",
        "Build market maps that stay current"
      ]}
      benefitsTitle="What a real recruitment CRM gives you"
      challenges={[
        "Candidate relationships living in individual recruiters' inboxes",
        "No visibility into which clients are worth more time",
        "Off-limits agreements tracked in spreadsheets, if at all",
        "Market maps that go stale the moment an assignment ends",
        "Duplicate outreach from two recruiters to the same person",
        "Client updates assembled manually for every check-in"
      ]}
      challengesDescription="Most agencies run an ATS for active roles and nothing for the relationships in between — which is where repeat business actually comes from."
      challengesTitle="What breaks without a recruitment CRM"
      description="One relationship database for candidates and clients, so long-term talent pools and business development live side by side rather than in separate tools."
      faqs={[
        {
          question: "What is a recruitment CRM?",
          answer:
            "A recruitment CRM manages long-term relationships with candidates and clients, whether or not a role is open. It is where talent pools, market intelligence and business development live — the ATS handles active hiring."
        },
        {
          question: "Do I need both an ATS and a CRM?",
          answer:
            "If you place people repeatedly, yes. The ATS runs today's roles; the CRM is what makes the next one faster. ObliqAI Recruiter includes both on a shared data layer, so there is no syncing between them."
        },
        {
          question: "What is off-limits tracking?",
          answer:
            "Retained search firms agree not to approach people at certain client companies for a period. Off-limits tracking flags those candidates and companies automatically, so a recruiter cannot breach an agreement by accident."
        },
        {
          question: "What is market mapping?",
          answer:
            "Market mapping builds a picture of where talent sits across an industry — companies, org structures, who reports to whom. It is what clients pay retained firms for, and it stays current in the CRM between assignments."
        },
        {
          question: "Can clients see candidate progress?",
          answer:
            "Yes. The client and hiring manager portal lets them review shortlists, leave feedback and track progress without you assembling a status email every week."
        },
        {
          question: "Can I import my existing candidate database?",
          answer:
            "Yes, data migration is included. We map your existing fields rather than forcing our structure onto your records, and we regularly migrate from Bullhorn, Vincere, Invenias, Cluen and spreadsheets."
        }
      ]}
      features={[
        {
          title: "Centralized candidate & client database",
          description: "One record per person and company, visible to whoever picks up the conversation next.",
          icon: "crm",
          bullets: ["Unified profiles", "Deduplication", "Full history"]
        },
        {
          title: "Market mapping & talent intelligence",
          description: "Build and maintain a live picture of where talent sits across your target industries.",
          icon: "globe",
          bullets: ["Company org mapping", "Competitor talent tracking", "Reusable across assignments"]
        },
        {
          title: "Off-limits & conflict tracking",
          description: "Flag protected candidates and companies automatically so agreements are never breached.",
          icon: "shield",
          bullets: ["Company-level rules", "Time-bound agreements", "Automatic warnings"]
        },
        {
          title: "Automated sourcing campaigns",
          description: "Run segmented outreach to talent pools and track who engages, without manual follow-up.",
          icon: "automation",
          bullets: ["Segmented sequences", "Engagement tracking", "Reply detection"]
        },
        {
          title: "Client & hiring manager portal",
          description: "A branded space where clients review shortlists and leave feedback directly.",
          icon: "portal",
          bullets: ["Branded presentations", "Inline feedback", "Progress visibility"]
        },
        {
          title: "Full communication history",
          description: "Every email, call and note against a record, synced from your inbox automatically.",
          icon: "chat",
          bullets: ["Two-way email sync", "Call logging", "Shared team notes"]
        },
        {
          title: "Talent pools & segmentation",
          description: "Group candidates by skill, seniority, location and availability for instant shortlists.",
          icon: "candidate",
          bullets: ["Dynamic segments", "Saved searches", "Availability tracking"]
        },
        {
          title: "Placement & revenue tracking",
          description: "Connect delivery to commercial outcomes, per client, per recruiter, per period.",
          icon: "analytics",
          bullets: ["Fee tracking", "Recruiter performance", "Client profitability"]
        },
        {
          title: "AI match monitoring",
          description: "Martha watches new profiles and alerts you when someone fits an active requirement.",
          icon: "match",
          bullets: ["Continuous matching", "Instant alerts", "Ranked by relevance"]
        }
      ]}
      featuresDescription="Relationship management purpose-built for recruitment, rather than a generic sales CRM bent into shape."
      featuresTitle="A CRM that understands recruitment"
      highlights={["Market mapping", "Off-limits tracking", "Client portals"]}
      stats={[
        { value: "60%", label: "Faster longlist delivery" },
        { value: "3x", label: "More profiles per week" },
        { value: "10,000+", label: "Recruiters onboard" },
        { value: "70+", label: "Countries served" }
      ]}
      testimonialIndexes={[0, 2, 4]}
      title="Manage Clients & Candidates Seamlessly"
    />
  );
}
