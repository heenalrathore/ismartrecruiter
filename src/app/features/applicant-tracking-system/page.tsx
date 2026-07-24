import type { Metadata } from "next";
import { ProductPage } from "@/components/marketing/product-page";

export const metadata: Metadata = {
  title: "Applicant Tracking System",
  description:
    "Next-gen AI applicant tracking software: resume parsing, customizable pipelines, 50+ job boards, interview scheduling, offer letters and GDPR compliance."
};

export default function ApplicantTrackingPage() {
  return (
    <ProductPage
      badge="Applicant Tracking System"
      benefits={[
        "Cut time-to-hire with automated screening and scheduling",
        "Stop losing candidates in email threads and spreadsheets",
        "Rank applicants on skills and context, not keyword matches",
        "Give hiring managers a view they will actually use",
        "Publish roles everywhere from one screen",
        "Keep every interview decision documented and comparable",
        "Meet GDPR obligations without manual record-keeping",
        "Scale from five open roles to five hundred without changing tools"
      ]}
      benefitsTitle="What changes once your ATS does the work"
      challenges={[
        "Difficulty attracting qualified talent for niche roles",
        "Tight hiring budgets with no room for extra headcount",
        "Time-consuming manual screening and CV review",
        "Interview coordination spread across email and calendars",
        "Limited onboarding resources once someone accepts",
        "No reliable way to assess candidate skills consistently"
      ]}
      challengesDescription="The same problems come up in almost every hiring team we talk to — and most of them come down to manual work that software should be handling."
      challengesTitle="The biggest hiring challenges teams face"
      description="An award-winning ATS that helps teams find the right fit and streamline hiring end to end — with AI handling the parsing, ranking and scheduling."
      faqs={[
        {
          question: "What is an applicant tracking system?",
          answer:
            "An ATS is the system of record for hiring. It stores every applicant, moves them through defined stages, and keeps interview feedback, communication and documents attached to the right person, so nothing lives in someone's inbox."
        },
        {
          question: "How is an ATS different from a recruitment CRM?",
          answer:
            "An ATS manages candidates against active jobs — the hiring process itself. A CRM manages long-term relationships with candidates and clients whether or not a role is open right now. ObliqAI Recruiter runs both on one shared data layer."
        },
        {
          question: "Does the ATS parse resumes automatically?",
          answer:
            "Yes. AI parsing extracts skills, experience, education and contact details from PDFs and Word documents, and maps them to structured fields you can search and filter on."
        },
        {
          question: "Can I post jobs to multiple boards at once?",
          answer:
            "Yes. Publish to 50+ free and sponsored job boards from a single screen, and track which sources actually produce placements rather than just applications."
        },
        {
          question: "Is candidate data GDPR compliant?",
          answer:
            "Yes. Consent capture, data encryption, audit trails, retention rules and a right-to-be-forgotten workflow are built in rather than added on."
        },
        {
          question: "How long does implementation take?",
          answer:
            "Most teams are live within days. Data migration from your existing system and personalized onboarding are included with every plan."
        }
      ]}
      features={[
        {
          title: "AI resume parsing",
          description: "Turn any CV into a structured, searchable profile in seconds — no manual data entry.",
          icon: "sparkles",
          bullets: ["PDF, Word and plain text", "Skills and experience extraction", "Duplicate detection"]
        },
        {
          title: "Customizable pipelines",
          description: "Define the stages your team actually uses, per role type, with owners and service levels.",
          icon: "workflow",
          bullets: ["Kanban and list views", "Stage service levels", "Per-role stage templates"]
        },
        {
          title: "Job posting to 50+ boards",
          description: "Publish once and distribute everywhere, with source attribution flowing back automatically.",
          icon: "source",
          bullets: ["Free and sponsored boards", "Branded careers page", "Source ROI reporting"]
        },
        {
          title: "Interview scheduling",
          description: "Coordinate panels against real calendar availability and send reminders automatically.",
          icon: "calendar",
          bullets: ["Calendar sync", "Panel coordination", "Automated reminders"]
        },
        {
          title: "Structured scorecards",
          description: "Consistent evaluation criteria across every panel, so feedback is comparable.",
          icon: "report",
          bullets: ["Role-specific criteria", "Weighted scoring", "Bias-aware prompts"]
        },
        {
          title: "Offer letters & e-signature",
          description: "Generate branded, customizable offers and collect signatures without leaving the system.",
          icon: "shield",
          bullets: ["Branded templates", "Approval workflow", "E-signature built in"]
        },
        {
          title: "Candidate self-service portal",
          description: "Let candidates track their own status, upload documents and book interview slots.",
          icon: "portal",
          bullets: ["Status visibility", "Document upload", "Self-booking"]
        },
        {
          title: "GDPR & consent management",
          description: "Consent capture, retention rules and audit trails that hold up to scrutiny.",
          icon: "security",
          bullets: ["Consent tracking", "Retention automation", "Right to be forgotten"]
        },
        {
          title: "Hiring manager portal",
          description: "A focused view where managers review shortlists, leave feedback and approve offers.",
          icon: "candidate",
          bullets: ["Shortlist review", "Structured feedback", "Offer approval"]
        }
      ]}
      featuresDescription="Everything from first application to signed offer, with AI removing the repetitive steps in between."
      featuresTitle="A complete applicant tracking system"
      highlights={["AI resume parsing", "50+ job boards", "GDPR compliant"]}
      stats={[
        { value: "57%", label: "Faster time-to-hire" },
        { value: "50+", label: "Job boards connected" },
        { value: "10,000+", label: "Recruiters onboard" },
        { value: "70+", label: "Countries served" }
      ]}
      title="Next-Gen AI Applicant Tracking for Modern Hiring"
    />
  );
}
