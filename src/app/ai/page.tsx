import { ArrowRight, Check, MessageSquare } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/cta-band";
import { FeatureIcon } from "@/components/marketing/feature-icon";
import { PageHero } from "@/components/marketing/page-hero";
import { StatBand } from "@/components/marketing/stat-band";
import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { aiAgents, aiCapabilities, mcpContent, mcpQueries } from "@/lib/content";
import type { Faq } from "@/lib/types";

export const metadata: Metadata = {
  title: "AI Capabilities",
  description:
    "Named AI recruitment agents, semantic candidate matching, generative AI and the MCP Connector for ChatGPT and Claude — built into ObliqAI Recruiter."
};

const aiFaqs: readonly Faq[] = [
  {
    question: "What is an AI recruitment agent?",
    answer:
      "An agent is a named, scoped worker that performs one part of the recruitment process continuously — sourcing, research, matching, screening or submission. Unlike a chatbot, agents run on triggers and schedules rather than waiting to be asked."
  },
  {
    question: "How is semantic matching different from keyword search?",
    answer:
      "Keyword search returns profiles containing a word. Semantic matching understands that a \"Financial Controller\" may be a strong fit for a \"Head of Finance\" role, ranking candidates by skills, context and career trajectory rather than exact string matches."
  },
  {
    question: "What is the MCP Connector?",
    answer:
      "MCP (Model Context Protocol) links your ObliqAI Recruiter database directly to ChatGPT and Claude. You ask questions in plain language and the assistant queries your live data — no Boolean strings, no filter panels, no exports."
  },
  {
    question: "Is my candidate data used to train AI models?",
    answer:
      "No. Your data is used to answer your queries and run your agents. It is not used to train third-party models, and on-premise deployment is available for teams that need full infrastructure control."
  },
  {
    question: "How many AI credits do I get?",
    answer:
      "Every plan includes a free monthly allocation of AI credits from day one, covering agent runs, generative drafts and voice screening. You can top up if a heavy hiring month needs more."
  },
  {
    question: "Do I have to use the AI features?",
    answer:
      "No. Every AI capability is optional and reviewable — generated content is a draft until you approve it, and agent output surfaces as suggestions rather than automatic decisions."
  }
];

export default function AiPage() {
  return (
    <>
      <PageHero
        badge="AI Capabilities"
        description="Named agents, semantic matching, generative drafting and natural-language database access — AI built into the recruitment workflow, not bolted onto it."
        highlights={["Free monthly AI credits", "7 named agents", "ChatGPT & Claude via MCP"]}
        secondaryCta={{ label: "View pricing", href: "/pricing" }}
        title="Your AI recruitment workforce, working 24/7"
      />

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <StatBand
              stats={[
                { value: "11", label: "Named AI agents" },
                { value: "24/7", label: "Continuous operation" },
                { value: "57%", label: "Faster time-to-hire" },
                { value: "36%", label: "Lower cost-per-hire" }
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* Agent roster */}
      <section className="bg-ink-900 py-20 md:py-28" id="agents">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
              The roster
            </span>
            <h2 className="mt-6 text-3xl font-semibold text-white md:text-4xl">
              Named, specific, and each with one job to do
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-300">
              Every agent has a defined role and workflow purpose, so you always know what ran and why something surfaced.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aiAgents.map((agent, index) => (
              <Reveal delay={index * 0.05} key={agent.name}>
                <article className="flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-white/25 hover:bg-white/10">
                  <Avatar accent={agent.accent} name={agent.name} size="lg" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
                    <p className="text-xs font-medium uppercase tracking-wide text-brand-300">{agent.role}</p>
                  </div>
                  <p className="text-sm leading-6 text-ink-300">{agent.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Capabilities"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="Four AI capabilities that run across sourcing, engagement and hiring."
              title="The ObliqAI Recruiter AI Orbit"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {aiCapabilities.map((capability, index) => (
              <Reveal delay={index * 0.06} key={capability.title}>
                <article
                  className="flex h-full flex-col gap-4 rounded-2xl border border-ink-200 bg-white p-7 shadow-line"
                  id={capability.href.split("#")[1]}
                >
                  <FeatureIcon name={capability.icon} tone="violet" />
                  <h3 className="text-xl font-semibold text-ink-900">{capability.title}</h3>
                  <p className="text-base leading-7 text-ink-600">{capability.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MCP */}
      <section className="bg-ink-50 py-20 md:py-28" id="mcp">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-12 rounded-3xl border border-ink-200 bg-white p-8 md:p-14 lg:grid-cols-2">
              <div>
                <Badge>MCP Connector</Badge>
                <h2 className="mt-5 text-3xl font-semibold text-ink-900 md:text-4xl">{mcpContent.headline}</h2>
                <p className="mt-4 text-base leading-7 text-ink-600">{mcpContent.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {mcpContent.platforms.map((platform) => (
                    <span
                      className="rounded-lg border border-ink-200 bg-ink-50 px-3.5 py-2 text-sm font-semibold text-ink-700"
                      key={platform}
                    >
                      {platform}
                    </span>
                  ))}
                </div>

                <ul className="mt-6 space-y-2">
                  {["No Boolean strings", "No filter panels", "No CSV exports"].map((point) => (
                    <li className="flex items-center gap-2 text-sm text-ink-700" key={point}>
                      <Check aria-hidden="true" className="size-4 text-accent-600" />
                      {point}
                    </li>
                  ))}
                </ul>

                <ButtonLink
                  className="mt-8"
                  href={mcpContent.ctaHref}
                  icon={<ArrowRight aria-hidden="true" className="size-4" />}
                >
                  {mcpContent.ctaLabel}
                </ButtonLink>
              </div>

              <ul className="grid gap-3">
                {mcpQueries.map((query) => (
                  <li
                    className="flex items-start gap-3 rounded-xl border border-ink-200 bg-ink-50 p-4"
                    key={query}
                  >
                    <MessageSquare aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-500" />
                    <span className="text-sm leading-6 text-ink-700">&ldquo;{query}&rdquo;</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="FAQ"
              className="text-center md:flex-col md:items-center"
              title="Questions about AI in recruitment"
            />
          </Reveal>
          <Reveal className="mt-12" delay={0.1}>
            <Accordion items={aiFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
