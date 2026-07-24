import type { Metadata } from "next";
import { ProductPage } from "@/components/marketing/product-page";

export const metadata: Metadata = {
  title: "Recruitment Automation",
  description:
    "Automate hiring with AI-enabled recruitment automation: workflow automation, follow-up sequences, AI-generated job descriptions and emails, and bulk actions."
};

export default function RecruitmentAutomationPage() {
  return (
    <ProductPage
      badge="Recruitment Automation"
      benefits={[
        "Recover the hours lost to manual status updates",
        "Follow up with every candidate, not just the ones you remember",
        "Draft job descriptions in seconds instead of an afternoon",
        "Keep candidates informed without writing each email",
        "Move fifty candidates through a stage in one action",
        "Trigger the right next step automatically at every stage",
        "Reduce drop-off caused by slow responses",
        "Let recruiters spend their time on conversations, not admin"
      ]}
      benefitsTitle="What automation gives back to your team"
      challenges={[
        "Recruiters spending more time on data entry than on candidates",
        "Follow-ups forgotten when volume spikes",
        "Job descriptions rewritten from scratch every time",
        "Candidates going silent because nobody replied fast enough",
        "The same status update typed out fifty times a week",
        "Handoffs between recruiters losing context"
      ]}
      challengesDescription="Recruiters consistently report that the majority of their day goes to work that does not require judgement — and that is exactly the work automation should absorb."
      challengesTitle="The manual work eating your recruiters' day"
      description="Replace the follow-ups, status updates and data entry that eat a recruiter's day with triggered workflows and AI-generated drafts."
      faqs={[
        {
          question: "What can I actually automate?",
          answer:
            "Candidate follow-ups, stage-change notifications, interview reminders, task assignment, status updates to hiring managers, talent pool nurture sequences and document requests — anything that follows a predictable trigger."
        },
        {
          question: "Do I need technical skills to build workflows?",
          answer:
            "No. Workflows are built visually by choosing a trigger, adding conditions and picking actions. Most teams build their first working sequence during onboarding."
        },
        {
          question: "What does the generative AI write?",
          answer:
            "Job descriptions, candidate summaries, outreach and follow-up emails, interview notes and client submission write-ups. Everything is a draft you review and edit before it sends."
        },
        {
          question: "Will candidates know the messages are automated?",
          answer:
            "That depends on how you write them. Sequences pull real candidate and role data, and you control the tone — most teams use automation for timing and consistency rather than to replace personal outreach entirely."
        },
        {
          question: "What are AI credits and how are they used?",
          answer:
            "AI credits power agent runs, generative drafts and voice screening. Every plan includes a free monthly allocation, and you can top up during heavy hiring periods."
        },
        {
          question: "Can automation run across multiple offices?",
          answer:
            "Yes. Workflows can be scoped globally or per office, team or job type, so a multi-market operation can share standards without forcing one process on everyone."
        }
      ]}
      features={[
        {
          title: "Visual workflow automation",
          description: "Build trigger-condition-action sequences without writing code or filing a ticket.",
          icon: "workflow",
          bullets: ["Drag-and-drop builder", "Conditional branching", "Per-team scoping"]
        },
        {
          title: "Automated follow-up sequences",
          description: "Multi-step candidate and client nurture that stops the moment someone replies.",
          icon: "automation",
          bullets: ["Multi-step cadences", "Reply detection", "Timezone-aware sending"]
        },
        {
          title: "AI-generated job descriptions",
          description: "Draft a complete, inclusive job description from a role title and a few details.",
          icon: "sparkles",
          bullets: ["Inclusive language checks", "Brand tone matching", "Editable drafts"]
        },
        {
          title: "AI candidate summaries",
          description: "Turn a long CV into a short, evidence-backed summary for hiring managers.",
          icon: "report",
          bullets: ["Evidence citations", "Role-fit highlights", "Client-ready formatting"]
        },
        {
          title: "Task automation & assignment",
          description: "Create and route tasks automatically when candidates hit defined stages.",
          icon: "calendar",
          bullets: ["Auto-assignment rules", "Due date logic", "Escalation on overdue"]
        },
        {
          title: "Bulk candidate actions",
          description: "Move, message, tag or reject large groups of candidates in a single operation.",
          icon: "candidate",
          bullets: ["Bulk stage moves", "Bulk messaging", "Bulk tagging"]
        },
        {
          title: "Event-triggered sequences",
          description: "Fire the right action the moment something changes — no polling, no cron jobs.",
          icon: "match",
          bullets: ["Stage-change triggers", "Date-based triggers", "Inactivity triggers"]
        },
        {
          title: "Conversational AI screening",
          description: "Chatbots and voice agents that screen candidates and capture structured answers.",
          icon: "chat",
          bullets: ["24/7 availability", "Structured capture", "Multi-language"]
        },
        {
          title: "Automated compliance actions",
          description: "Retention rules, consent renewals and deletion requests handled on schedule.",
          icon: "security",
          bullets: ["Retention automation", "Consent renewal", "Audit logging"]
        }
      ]}
      featuresDescription="Automation designed around how recruitment actually works, not a generic workflow engine."
      featuresTitle="Automate the work that does not need judgement"
      highlights={["No-code workflows", "Generative AI drafts", "Free monthly AI credits"]}
      stats={[
        { value: "57%", label: "Faster time-to-hire" },
        { value: "36%", label: "Lower cost-per-hire" },
        { value: "24/7", label: "Agents working" },
        { value: "10,000+", label: "Recruiters onboard" }
      ]}
      testimonialIndexes={[5, 3, 1]}
      title="Automate Hiring with AI-Enabled Hiring Automation"
    />
  );
}
