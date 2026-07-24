import { ArrowRight, Check, MessageSquare, Minus, Sparkles } from "lucide-react";
import Link from "next/link";
import { CaseStudyCard } from "@/components/marketing/case-study-card";
import { CtaBand } from "@/components/marketing/cta-band";
import { FeatureIcon } from "@/components/marketing/feature-icon";
import { HomeHero } from "@/components/marketing/home-hero";
import { LogoMarquee } from "@/components/marketing/logo-marquee";
import { ProductPreview } from "@/components/marketing/product-preview";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { Tabs } from "@/components/ui/tabs";
import {
  aiAgents,
  aiCapabilities,
  audienceExtraLinks,
  audienceSolutions,
  caseStudies,
  comparisonRows,
  customerLogos,
  differentiators,
  homeFaqs,
  integrationHighlights,
  mcpContent,
  mcpQueries,
  platformTabs,
  testimonials
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HomeHero />

      {/* 2. Customer logos */}
      <section className="border-b border-ink-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-ink-500">
            Trusted by executive search firms, agencies &amp; employers globally
          </p>
          <LogoMarquee className="mt-8" logos={customerLogos} />
        </div>
      </section>

      {/* 3. Platform tabs */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="One platform"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="A unified platform for retained executive search, contingent agency hiring and direct employer recruiting — all on a single data layer."
              title="ATS, Recruitment CRM, AI. One platform, not three tools."
            />
          </Reveal>

          <Reveal className="mt-14" delay={0.1}>
            <Tabs
              items={platformTabs.map((tab) => ({
                id: tab.id,
                label: tab.label,
                content: (
                  <div className="grid items-center gap-10 lg:grid-cols-2">
                    <div>
                      <FeatureIcon name={tab.icon} />
                      <h3 className="mt-5 text-2xl font-semibold text-ink-900 md:text-3xl">{tab.headline}</h3>
                      <p className="mt-4 text-base leading-7 text-ink-600">{tab.description}</p>
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {tab.features.map((feature) => (
                          <li className="flex items-start gap-2 text-sm text-ink-700" key={feature}>
                            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-600" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <ButtonLink
                        className="mt-8"
                        href={tab.ctaHref}
                        icon={<ArrowRight aria-hidden="true" className="size-4" />}
                      >
                        {tab.ctaLabel}
                      </ButtonLink>
                    </div>
                    <ProductPreview />
                  </div>
                )
              }))}
              listClassName="max-w-3xl"
            />
          </Reveal>
        </div>
      </section>

      {/* 4. AI workforce */}
      <section className="bg-gradient-to-b from-navy-900 via-purple-800 to-navy-900 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
              <Sparkles aria-hidden="true" className="size-3.5" />
              AI Workforce
            </span>
            <h2 className="mt-6 text-3xl font-semibold text-white md:text-4xl">
              Your AI recruitment workforce. Named, specific, and working 24/7.
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-300">
              Free monthly AI credits included with every plan.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aiAgents.map((agent, index) => (
              <Reveal delay={index * 0.05} key={agent.name}>
                <article className="flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-white/25 hover:bg-white/10">
                  <Avatar accent={agent.accent} image={agent.image} name={agent.name} size="lg" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
                    <p className="text-xs font-medium uppercase tracking-wide text-brand-300">{agent.role}</p>
                  </div>
                  <p className="text-sm leading-6 text-ink-300">{agent.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aiCapabilities.map((capability) => (
              <Link
                className="group flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6 transition hover:border-brand-400"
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

      {/* 5. MCP Connector */}
      <section className="py-20 md:py-28" id="mcp">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-12 rounded-3xl border border-ink-200 bg-ink-50 p-8 md:p-14 lg:grid-cols-2">
              <div>
                <Badge>MCP Connector</Badge>
                <h2 className="mt-5 text-3xl font-semibold text-ink-900 md:text-4xl">{mcpContent.headline}</h2>
                <p className="mt-4 text-base leading-7 text-ink-600">{mcpContent.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {mcpContent.platforms.map((platform) => (
                    <span
                      className="rounded-lg border border-ink-200 bg-white px-3.5 py-2 text-sm font-semibold text-ink-700"
                      key={platform}
                    >
                      {platform}
                    </span>
                  ))}
                </div>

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
                    className="flex items-start gap-3 rounded-xl border border-ink-200 bg-white p-4 shadow-line"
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

      {/* 6. Differentiation */}
      <section className="bg-ink-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Why ObliqAI Recruiter"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="Built to close placements, with AI in the workflow from sourcing through offer signing — not bolted on afterwards."
              title="Not all recruitment software is built the same"
            />
          </Reveal>

          <Reveal className="mt-14" delay={0.1}>
            <div className="overflow-x-auto rounded-2xl border border-ink-200 bg-white">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <caption className="sr-only">How ObliqAI Recruiter compares to traditional and competing systems</caption>
                <thead>
                  <tr className="border-b border-ink-200 bg-ink-50">
                    <th className="px-6 py-4 text-sm font-semibold text-ink-900" scope="col">
                      Capability
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-ink-600" scope="col">
                      Traditional ATS
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-ink-600" scope="col">
                      Competitors with &ldquo;AI&rdquo;
                    </th>
                    <th className="bg-brand-50 px-6 py-4 text-sm font-bold text-brand-700" scope="col">
                      ObliqAI Recruiter
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr className="border-b border-ink-100 last:border-0" key={row.capability}>
                      <th className="px-6 py-4 text-sm font-semibold text-ink-900" scope="row">
                        {row.capability}
                      </th>
                      <td className="px-6 py-4 text-sm text-ink-500">
                        <span className="flex items-start gap-2">
                          <Minus aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink-300" />
                          {row.traditional}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-ink-500">
                        <span className="flex items-start gap-2">
                          <Minus aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink-300" />
                          {row.competitors}
                        </span>
                      </td>
                      <td className="bg-brand-50/60 px-6 py-4 text-sm font-medium text-ink-900">
                        <span className="flex items-start gap-2">
                          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-600" />
                          {row.ismart}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="mt-10" delay={0.15}>
            <ul className="grid gap-3 rounded-2xl border border-ink-200 bg-white p-8 sm:grid-cols-2">
              {differentiators.map((item) => (
                <li className="flex items-start gap-2.5 text-sm text-ink-700" key={item}>
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-600" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 text-center">
              <ButtonLink href="/features" icon={<ArrowRight aria-hidden="true" className="size-4" />}>
                See the full feature list
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Audiences */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Solutions"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="One platform. Three ways to use it."
              title="Built for how you recruit"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {audienceSolutions.map((solution, index) => (
              <Reveal delay={index * 0.08} key={solution.title}>
                <article className="flex h-full flex-col gap-4 rounded-2xl border border-ink-200 bg-white p-7 shadow-line transition hover:border-brand-200 hover:shadow-soft">
                  <FeatureIcon name={solution.icon} />
                  <div>
                    <h3 className="text-xl font-semibold text-ink-900">{solution.title}</h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wide text-brand-600">
                      {solution.subtitle}
                    </p>
                  </div>
                  <p className="text-sm leading-6 text-ink-600">{solution.description}</p>
                  <ul className="flex-1 space-y-2 border-t border-ink-100 pt-4">
                    {solution.features.map((feature) => (
                      <li className="flex items-start gap-2 text-sm text-ink-700" key={feature}>
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:gap-2.5"
                    href={solution.href}
                  >
                    {solution.ctaLabel}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span className="text-sm text-ink-500">Also built for:</span>
            {audienceExtraLinks.map((link) => (
              <Link
                className="text-sm font-semibold text-brand-600 transition hover:text-brand-700"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Case studies */}
      <section className="bg-ink-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              actions={
                <ButtonLink href="/blog?category=Case+Studies" variant="secondary">
                  View all case studies
                </ButtonLink>
              }
              badge="Case studies"
              description="Teams that replaced fragmented tooling with one AI-native platform, and what changed after."
              title="Real results from real recruitment teams"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((caseStudy, index) => (
              <Reveal delay={index * 0.08} key={caseStudy.company}>
                <CaseStudyCard caseStudy={caseStudy} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Words of trust"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="Our client testimonials speak louder than words."
              title="Trusted by recruiters worldwide"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal delay={index * 0.05} key={testimonial.name}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Integrations */}
      <section className="border-y border-ink-200 bg-ink-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Integrations"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="Connect with job boards, email, calendars, assessment tools and AI platforms. Data migration support included."
              title="Fits the stack you already use"
            />
          </Reveal>

          <Reveal className="mt-12" delay={0.1}>
            <ul className="flex flex-wrap justify-center gap-3">
              {integrationHighlights.map((tool) => (
                <li
                  className="rounded-xl border border-ink-200 bg-white px-5 py-3 text-sm font-semibold text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                  key={tool}
                >
                  {tool}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <Link
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:gap-2.5"
                href="/integrations"
              >
                Browse all integrations
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:gap-2.5"
                href="/about#migration"
              >
                How data migration works
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="FAQ"
              className="text-center md:flex-col md:items-center"
              description="Straight answers to what recruiters ask before switching."
              title="Questions recruiters ask before switching"
            />
          </Reveal>

          <Reveal className="mt-12" delay={0.1}>
            <Accordion items={homeFaqs} />
            <div className="mt-8 text-center">
              <Link
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:gap-2.5"
                href="/pricing#faq"
              >
                See all FAQs
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
