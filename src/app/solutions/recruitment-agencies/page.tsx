import type { Metadata } from "next";
import { ProductPage } from "@/components/marketing/product-page";

export const metadata: Metadata = {
  title: "Recruitment Agency Software",
  description:
    "Recruitment and staffing agency software: unified candidate and client CRM, AI sourcing, automated workflows, 50+ job boards and placement revenue tracking."
};

export default function RecruitmentAgenciesPage() {
  return (
    <ProductPage
      badge="Recruitment & Staffing"
      benefits={[
        "Fill roles faster with AI sourcing running continuously",
        "Manage candidates and clients without switching tools",
        "Know which clients and recruiters actually make money",
        "Post to 50+ boards without duplicate data entry",
        "Follow up with every candidate automatically",
        "Turn placements into repeat business with a live CRM",
        "Scale headcount without scaling admin",
        "Give clients a portal instead of another status email"
      ]}
      benefitsTitle="What agencies get out of one platform"
      challenges={[
        "Candidate and client data split across two disconnected systems",
        "Recruiters manually posting the same role to a dozen boards",
        "High-volume follow-ups falling through the cracks",
        "No clear view of which clients are actually profitable",
        "Two recruiters approaching the same candidate",
        "Placement and commission tracking living in spreadsheets"
      ]}
      challengesDescription="Agencies are judged on speed and fill rate, but most of the day goes to coordination work that a single connected system would absorb."
      challengesTitle="What slows agencies down"
      description="A unified CRM for candidates and clients, AI sourcing that runs continuously, automated workflows and multi-board posting — built for teams billing on placements."
      faqs={[
        {
          question: "What is the best recruitment software for agencies?",
          answer:
            "Agencies need an ATS and a CRM working as one system, because candidate delivery and client business development are the same business. ObliqAI Recruiter runs both on a shared data layer with AI sourcing and automation included."
        },
        {
          question: "How does the AI sourcing agent work?",
          answer:
            "Sam continuously scans your existing database and connected sources against open requirements, surfacing ranked candidates as they become relevant rather than only when someone runs a search."
        },
        {
          question: "Can I track placements, fees and commission?",
          answer:
            "Yes. Placements connect to fees, clients and recruiters, so you can see revenue per client, per consultant and per period without exporting anything to a spreadsheet."
        },
        {
          question: "Does it work for high-volume and temp staffing?",
          answer:
            "Yes. Bulk actions, automated sequences and conversational AI screening are designed for volume, and availability tracking supports temp and contract placement workflows."
        },
        {
          question: "How does it compare to Bullhorn or Vincere?",
          answer:
            "The main differences are AI integrated into the workflow rather than sold as an add-on, MCP support for natural-language database queries, and simpler setup — most teams are live in days. Migration from both is supported and included."
        },
        {
          question: "Can multiple offices share one system?",
          answer:
            "Yes. Data, workflows and reporting can be scoped per office or team while still rolling up to a group-level view, which is how our multi-market agency customers run it."
        }
      ]}
      features={[
        {
          title: "AI sourcing agent (Sam)",
          description: "Continuously scans your database and external sources against every open requirement.",
          icon: "search",
          bullets: ["Continuous scanning", "Ranked results", "Instant alerts"]
        },
        {
          title: "Client & candidate pipeline CRM",
          description: "Delivery and business development in one system, on one shared data layer.",
          icon: "crm",
          bullets: ["Unified records", "Client pipelines", "Full communication history"]
        },
        {
          title: "Job posting to 50+ boards",
          description: "Publish once and distribute everywhere, with source attribution flowing back.",
          icon: "source",
          bullets: ["Free and sponsored boards", "Branded careers page", "Source ROI reporting"]
        },
        {
          title: "Automated candidate follow-ups",
          description: "Multi-step sequences that keep candidates warm and stop the moment they reply.",
          icon: "automation",
          bullets: ["Multi-step cadences", "Reply detection", "Bulk enrolment"]
        },
        {
          title: "Placement & revenue tracking",
          description: "Connect delivery to commercial outcomes per client, consultant and period.",
          icon: "analytics",
          bullets: ["Fee and commission tracking", "Consultant performance", "Client profitability"]
        },
        {
          title: "Client & hiring manager portal",
          description: "Clients review shortlists and leave feedback without another status email.",
          icon: "portal",
          bullets: ["Branded profiles", "Inline feedback", "Progress visibility"]
        },
        {
          title: "Conversational AI screening",
          description: "Chat and voice agents that run first-round screening around the clock.",
          icon: "chat",
          bullets: ["24/7 availability", "Structured capture", "Multi-language"]
        },
        {
          title: "Bulk candidate actions",
          description: "Move, message, tag or reject large groups in a single operation.",
          icon: "candidate",
          bullets: ["Bulk stage moves", "Bulk messaging", "Bulk tagging"]
        },
        {
          title: "Multi-office support",
          description: "Scope data, workflows and reporting per office while keeping a group-level view.",
          icon: "globe",
          bullets: ["Per-office scoping", "Group reporting", "Shared talent pools"]
        }
      ]}
      featuresDescription="Everything an agency needs to source, place and grow — without stitching three tools together."
      featuresTitle="One platform for delivery and business development"
      highlights={["AI sourcing", "50+ job boards", "Revenue tracking"]}
      stats={[
        { value: "36%", label: "Lower cost-per-hire" },
        { value: "57%", label: "Faster time-to-hire" },
        { value: "50+", label: "Job boards connected" },
        { value: "70+", label: "Countries served" }
      ]}
      testimonialIndexes={[1, 3, 5]}
      title="Recruitment & Staffing Agency Software"
    />
  );
}
