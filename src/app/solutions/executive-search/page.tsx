import type { Metadata } from "next";
import { ProductPage } from "@/components/marketing/product-page";

export const metadata: Metadata = {
  title: "Executive Search Software",
  description:
    "Executive search software for retained search firms: market mapping, AI executive research, off-limits tracking, branded candidate presentations and long-term CRM."
};

export default function ExecutiveSearchPage() {
  return (
    <ProductPage
      badge="Executive Search"
      benefits={[
        "Deliver longlists in days rather than weeks",
        "Keep market intelligence current between assignments",
        "Never breach an off-limits agreement by accident",
        "Present candidates in a format clients take seriously",
        "Track passive candidates across years, not just searches",
        "Give clients visibility without weekly status emails",
        "Justify retained fees with defensible market maps",
        "Run confidential searches without exposing the mandate"
      ]}
      benefitsTitle="What retained search teams gain"
      challenges={[
        "Longlists taking weeks to assemble from scratch",
        "Market maps rebuilt for every assignment",
        "Off-limits agreements tracked in a spreadsheet, if at all",
        "Candidate intelligence trapped in individual consultants' notes",
        "Client presentations assembled manually in slide decks",
        "No system built for relationships that span years"
      ]}
      challengesDescription="Generic applicant tracking systems assume an inbound application flow. Retained search works the opposite way — and most tools were never designed for it."
      challengesTitle="Why generic ATS tools fail executive search"
      description="Market mapping, AI executive research, off-limits tracking and branded presentations for high-stakes assignments where the wrong hire costs more than the fee."
      faqs={[
        {
          question: "Which recruitment software is best for executive search firms?",
          answer:
            "Executive search needs four things a standard ATS does not provide: market mapping, off-limits tracking, passive candidate research, and branded client presentations. ObliqAI Recruiter ships all four alongside a dedicated executive research agent."
        },
        {
          question: "How does the executive research agent work?",
          answer:
            "Peter maps target companies, org structures and competitor talent for a given mandate, then builds a longlist of passive candidates with supporting context. You review and refine rather than starting from a blank search."
        },
        {
          question: "How does off-limits tracking work?",
          answer:
            "You record which companies are protected and for how long. When anyone on the team opens a candidate at a protected company, the system flags it before outreach — so an agreement cannot be breached by accident."
        },
        {
          question: "Can I run confidential searches?",
          answer:
            "Yes. Assignments can be restricted to named consultants, with the client and role details hidden from the wider team and excluded from general search results."
        },
        {
          question: "How does ObliqAI Recruiter compare to Invenias, Cluen or Clockwork?",
          answer:
            "The core difference is that AI is integrated rather than added on, and ObliqAI Recruiter was an early adopter of MCP for natural-language database access. Migration from all three is a supported, included path."
        },
        {
          question: "Can clients review shortlists directly?",
          answer:
            "Yes. The client portal presents branded candidate profiles where clients leave feedback inline, so you are not assembling slide decks or chasing email replies."
        }
      ]}
      features={[
        {
          title: "Market mapping & talent intelligence",
          description: "Build a live picture of where talent sits across target industries, reusable across mandates.",
          icon: "globe",
          bullets: ["Company org mapping", "Competitor talent tracking", "Persists between assignments"]
        },
        {
          title: "AI executive research (Peter)",
          description: "An agent that maps markets and builds passive longlists with supporting context.",
          icon: "search",
          bullets: ["Passive candidate discovery", "Org structure research", "Evidence-backed shortlists"]
        },
        {
          title: "Off-limits & conflict tracking",
          description: "Protect client agreements with automatic flags before anyone makes contact.",
          icon: "shield",
          bullets: ["Company-level rules", "Time-bound agreements", "Pre-outreach warnings"]
        },
        {
          title: "Branded candidate presentations",
          description: "Client-ready profiles in your own branding, generated from the record you already hold.",
          icon: "report",
          bullets: ["Your branding", "Configurable sections", "Shareable client links"]
        },
        {
          title: "Long-term executive CRM",
          description: "Relationships that span years, with full history no matter who owned the conversation.",
          icon: "crm",
          bullets: ["Multi-year history", "Relationship ownership", "Career move tracking"]
        },
        {
          title: "Confidential search mode",
          description: "Restrict a mandate to named consultants and hide it from wider team visibility.",
          icon: "security",
          bullets: ["Per-assignment access", "Hidden from search", "Audit trail retained"]
        },
        {
          title: "Client & stakeholder portal",
          description: "A branded space where clients review, comment and decide without email threads.",
          icon: "portal",
          bullets: ["Inline feedback", "Progress visibility", "No login friction"]
        },
        {
          title: "Candidate match insight (Grace)",
          description: "Explains why a candidate ranks where they do, with evidence you can quote to a client.",
          icon: "match",
          bullets: ["Ranked reasoning", "Profile evidence", "Client-quotable"]
        },
        {
          title: "Assignment & fee tracking",
          description: "Track retainers, milestones and invoicing against each mandate.",
          icon: "analytics",
          bullets: ["Retainer milestones", "Fee forecasting", "Consultant performance"]
        }
      ]}
      featuresDescription="Purpose-built for retained search, not adapted from a volume hiring tool."
      featuresTitle="Built for how retained search actually works"
      highlights={["Market mapping", "Off-limits tracking", "Confidential searches"]}
      stats={[
        { value: "60%", label: "Faster longlist delivery" },
        { value: "3x", label: "More executive profiles per week" },
        { value: "70+", label: "Countries served" },
        { value: "10,000+", label: "Recruiters onboard" }
      ]}
      testimonialIndexes={[0, 2, 3]}
      title="Executive Search Software for Retained Search Firms"
    />
  );
}
