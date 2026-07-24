import type { Metadata } from "next";
import { ProductPage } from "@/components/marketing/product-page";

export const metadata: Metadata = {
  title: "In-House Hiring Software",
  description:
    "In-house recruitment software for corporate talent acquisition teams: full ATS with AI matching, hiring manager collaboration, conversational screening and GDPR reporting."
};

export default function DirectEmployersPage() {
  return (
    <ProductPage
      badge="Direct Employers"
      benefits={[
        "Give hiring managers a view they will actually open",
        "Cut screening time with AI matching on every application",
        "Keep interview feedback structured and comparable",
        "Publish roles to your careers page and job boards at once",
        "Answer candidate questions 24/7 without adding headcount",
        "Report on funnel health with numbers you trust",
        "Meet GDPR obligations without manual record-keeping",
        "Keep full control of your data with on-premise deployment"
      ]}
      benefitsTitle="What in-house teams gain"
      challenges={[
        "Hiring managers ignoring the ATS and reverting to email",
        "High application volume with no way to prioritise",
        "Interview feedback arriving as unstructured Slack messages",
        "Candidates dropping out because responses take too long",
        "No reliable reporting on where the funnel actually leaks",
        "Compliance handled manually across spreadsheets"
      ]}
      challengesDescription="In-house teams are usually small relative to the hiring demand placed on them, and the bottleneck is rarely sourcing — it is coordination."
      challengesTitle="What slows in-house hiring down"
      description="A complete ATS with AI sourcing, automated workflows and hiring manager collaboration built in — for teams hiring their own people at scale."
      faqs={[
        {
          question: "Is ObliqAI Recruiter suitable for in-house talent acquisition teams?",
          answer:
            "Yes. The corporate plans are built around internal hiring: a branded careers page, hiring manager collaboration, structured scorecards, approval workflows and reporting, with unlimited users on every tier."
        },
        {
          question: "Will hiring managers actually use it?",
          answer:
            "The hiring manager portal is deliberately narrow — review the shortlist, leave structured feedback, approve the offer. Managers do not need training on the full system, which is usually why adoption fails elsewhere."
        },
        {
          question: "Can we run high-volume hiring?",
          answer:
            "Yes. AI matching ranks large applicant pools automatically, conversational AI handles first-round screening, and bulk actions let you move or message large groups in one step."
        },
        {
          question: "Does it integrate with our HRIS and calendars?",
          answer:
            "Yes. Outlook 365, Gmail, Google Calendar, Teams and Meet sync natively, and API access on the Pro plan supports custom HRIS and payroll integrations."
        },
        {
          question: "Is on-premise deployment available?",
          answer:
            "Yes, for enterprise teams. It is one of the few platforms in this category offering full control over your own data and infrastructure, which matters for regulated industries and public sector work."
        },
        {
          question: "How do you handle GDPR for candidate data?",
          answer:
            "Consent capture, encryption, audit trails, retention rules and a right-to-be-forgotten workflow are built in, so compliance is a configuration rather than a manual process."
        }
      ]}
      features={[
        {
          title: "Full ATS with AI matching",
          description: "Rank every application on skills and context automatically, not on keyword presence.",
          icon: "match",
          bullets: ["Semantic ranking", "Evidence highlights", "Works at volume"]
        },
        {
          title: "Hiring manager portal",
          description: "A focused view where managers review, comment and approve — nothing else to learn.",
          icon: "portal",
          bullets: ["Shortlist review", "Structured feedback", "Offer approval"]
        },
        {
          title: "Conversational AI screening",
          description: "Chat and voice agents that screen candidates and answer questions around the clock.",
          icon: "chat",
          bullets: ["24/7 availability", "Structured capture", "Multi-language"]
        },
        {
          title: "Branded careers page",
          description: "A careers site that matches your brand, with accessible, mobile-friendly application flows.",
          icon: "globe",
          bullets: ["Your branding", "SEO metadata", "Accessible forms"]
        },
        {
          title: "Structured interview scorecards",
          description: "Consistent criteria across every panel so feedback can actually be compared.",
          icon: "report",
          bullets: ["Role-specific criteria", "Weighted scoring", "Bias-aware prompts"]
        },
        {
          title: "Job approval workflows",
          description: "Route requisitions through the right approvers before a role goes live.",
          icon: "workflow",
          bullets: ["Multi-step approval", "Budget gates", "Audit trail"]
        },
        {
          title: "Reporting & analytics",
          description: "Funnel conversion, source quality, time-to-hire and team workload in one dashboard.",
          icon: "analytics",
          bullets: ["Funnel dashboards", "Source ROI", "Scheduled exports"]
        },
        {
          title: "GDPR & compliance controls",
          description: "Consent, retention, audit trails and deletion requests handled on schedule.",
          icon: "security",
          bullets: ["Consent tracking", "Retention automation", "Right to be forgotten"]
        },
        {
          title: "On-premise deployment",
          description: "Run ObliqAI Recruiter inside your own infrastructure for full data control.",
          icon: "shield",
          bullets: ["Your infrastructure", "Full data ownership", "Enterprise support"]
        }
      ]}
      featuresDescription="Built for corporate talent acquisition, with the collaboration and compliance layers in-house teams actually need."
      featuresTitle="Everything an in-house team needs"
      highlights={["Unlimited users", "Hiring manager portal", "On-premise available"]}
      stats={[
        { value: "57%", label: "Faster time-to-hire" },
        { value: "36%", label: "Lower cost-per-hire" },
        { value: "24/7", label: "Candidate screening" },
        { value: "10,000+", label: "Recruiters onboard" }
      ]}
      testimonialIndexes={[5, 4, 1]}
      title="In-House Hiring Software for Corporate TA Teams"
    />
  );
}
