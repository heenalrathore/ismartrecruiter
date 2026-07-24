import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/marketing/cta-band";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { FeatureIcon } from "@/components/marketing/feature-icon";
import { LogoMarquee } from "@/components/marketing/logo-marquee";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { aiCapabilities, customerLogos, differentiators, platformTabs } from "@/lib/content";
import type { FeatureBlock } from "@/lib/types";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore every ObliqAI Recruiter capability: applicant tracking, recruiting CRM, recruitment automation, AI agents, recruitment marketing, reporting and team collaboration."
};

const marketingFeatures: readonly FeatureBlock[] = [
  {
    title: "Branded careers page",
    description: "Publish a careers site that matches your brand, with accessible application flows and SEO metadata.",
    icon: "globe"
  },
  {
    title: "Multi-board job posting",
    description: "Push a role to 50+ free and sponsored job boards from a single click, and track source performance.",
    icon: "source"
  },
  {
    title: "Employee referral campaigns",
    description: "Run referral programmes with reward tracking and automated status updates for referrers.",
    icon: "candidate"
  }
];

const reportingFeatures: readonly FeatureBlock[] = [
  {
    title: "Pipeline & funnel analytics",
    description: "See conversion at every stage, where candidates stall and which sources actually produce placements.",
    icon: "analytics"
  },
  {
    title: "GDPR & consent management",
    description: "Consent capture, retention rules, audit trails and a right-to-be-forgotten workflow built in.",
    icon: "security"
  },
  {
    title: "Executive reporting",
    description: "Scheduled exports and client-ready reports for placement volume, revenue and time-to-hire.",
    icon: "report"
  }
];

const collaborationFeatures: readonly FeatureBlock[] = [
  {
    title: "Hiring manager portal",
    description: "Give managers a focused view to review shortlists, leave feedback and approve offers.",
    icon: "portal"
  },
  {
    title: "Structured scorecards",
    description: "Turn scattered interview notes into consistent, comparable hiring evidence across every panel.",
    icon: "workflow"
  },
  {
    title: "Shared communication history",
    description: "Every email, call and note against a candidate, visible to whoever picks up the conversation next.",
    icon: "chat"
  }
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        badge="Platform"
        description="Everything you need to source, screen, place and report — on one platform with AI built into the workflow rather than bolted on."
        highlights={["Free monthly AI credits", "Data migration included", "On-premise available"]}
        secondaryCta={{ label: "View pricing", href: "/pricing" }}
        title="One platform for the whole recruitment lifecycle"
      />

      <section className="border-b border-ink-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-ink-500">
            Trusted by 10,000+ recruiters in 70+ countries
          </p>
          <LogoMarquee className="mt-8" logos={customerLogos} />
        </div>
      </section>

      {/* Core platform modules */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Core modules"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="Three modules on a single shared data layer, so candidate records, client relationships and job pipelines never fall out of sync."
              title="Platform capabilities"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {platformTabs.map((tab, index) => (
              <Reveal delay={index * 0.08} key={tab.id}>
                <article className="flex h-full flex-col gap-4 rounded-2xl border border-ink-200 bg-white p-7 shadow-line transition hover:border-brand-200 hover:shadow-soft">
                  <FeatureIcon name={tab.icon} />
                  <h3 className="text-xl font-semibold text-ink-900">{tab.label}</h3>
                  <p className="text-sm leading-6 text-ink-600">{tab.description}</p>
                  <ul className="flex-1 space-y-2 border-t border-ink-100 pt-4">
                    {tab.features.map((feature) => (
                      <li className="flex items-start gap-2 text-sm text-ink-700" key={feature}>
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:gap-2.5"
                    href={tab.ctaHref}
                  >
                    {tab.ctaLabel}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI capabilities */}
      <section className="bg-ink-900 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">AI capabilities</h2>
            <p className="mt-4 text-base leading-7 text-ink-300">
              Named agents, generative drafting, conversational screening and semantic matching — included on every plan.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aiCapabilities.map((capability) => (
              <Link
                className="group flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-brand-400"
                href={capability.href}
                key={capability.title}
              >
                <FeatureIcon name={capability.icon} tone="brand" />
                <h3 className="text-base font-semibold text-white">{capability.title}</h3>
                <p className="flex-1 text-sm leading-6 text-ink-300">{capability.description}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 transition group-hover:gap-2.5">
                  Learn more
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment marketing */}
      <section className="py-20 md:py-24" id="marketing">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Recruitment marketing"
              description="Attract the right applicants before they ever reach your pipeline."
              title="Get roles in front of the right people"
            />
          </Reveal>
          <Reveal className="mt-12" delay={0.1}>
            <FeatureGrid features={marketingFeatures} />
          </Reveal>
        </div>
      </section>

      {/* Reporting */}
      <section className="bg-ink-50 py-20 md:py-24" id="reporting">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Reporting & compliance"
              description="Know what is working, and prove you handled candidate data properly."
              title="Reporting and compliance built in"
            />
          </Reveal>
          <Reveal className="mt-12" delay={0.1}>
            <FeatureGrid features={reportingFeatures} />
          </Reveal>
        </div>
      </section>

      {/* Collaboration */}
      <section className="py-20 md:py-24" id="collaboration">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Team collaboration"
              description="Keep recruiters, hiring managers and clients working from the same information."
              title="Collaboration that survives handoffs"
            />
          </Reveal>
          <Reveal className="mt-12" delay={0.1}>
            <FeatureGrid features={collaborationFeatures} />
          </Reveal>
        </div>
      </section>

      {/* Everything list */}
      <section className="border-t border-ink-200 bg-ink-50 py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              className="text-center md:flex-col md:items-center"
              description="The capabilities teams tell us they could not find anywhere else."
              title="What sets ObliqAI Recruiter apart"
            />
            <ul className="mt-10 grid gap-3 rounded-2xl border border-ink-200 bg-white p-8 sm:grid-cols-2">
              {differentiators.map((item) => (
                <li className="flex items-start gap-2.5 text-sm text-ink-700" key={item}>
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-600" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
