import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import { ComparisonTable } from "@/components/marketing/comparison-table";
import { CtaBand } from "@/components/marketing/cta-band";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { LogoMarquee } from "@/components/marketing/logo-marquee";
import { PageHero } from "@/components/marketing/page-hero";
import { StatBand } from "@/components/marketing/stat-band";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { Tabs } from "@/components/ui/tabs";
import {
  awards,
  comparisonTable,
  customerLogos,
  pricingBenefits,
  pricingFaqs,
  pricingSegments,
  pricingStats,
  testimonials
} from "@/lib/content";
import type { PricingSegment } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "ObliqAI Recruiter pricing for recruitment agencies, executive search firms and in-house talent acquisition teams. Every plan includes free monthly AI credits."
};

function SegmentPanel({ segment }: { segment: PricingSegment }) {
  // The shared comparison matrix has three columns; two-plan segments use the first and last.
  const planNames = segment.plans.map((plan) => plan.name);
  const categories =
    segment.plans.length === 3
      ? comparisonTable
      : comparisonTable.map((category) => ({
          ...category,
          rows: category.rows.map((row) => ({
            ...row,
            availability: [row.availability[0] ?? false, row.availability[2] ?? false]
          }))
        }));

  return (
    <div>
      <div className="mx-auto max-w-3xl text-center">
        <h3 className="text-2xl font-semibold text-ink-900 md:text-3xl">{segment.headline}</h3>
        <p className="mt-3 text-base leading-7 text-ink-600">{segment.description}</p>
      </div>

      <div
        className={cn(
          "mx-auto mt-12 grid gap-6",
          segment.plans.length === 2 ? "max-w-4xl md:grid-cols-2" : "lg:grid-cols-3"
        )}
      >
        {segment.plans.map((plan) => (
          <article
            className={cn(
              "relative flex h-full flex-col gap-5 rounded-2xl border bg-white p-7",
              plan.highlighted
                ? "border-brand-400 shadow-lift ring-1 ring-brand-400/30"
                : "border-ink-200 shadow-line"
            )}
            key={plan.name}
          >
            {plan.highlighted ? (
              <span className="absolute -top-3 left-7 rounded-full bg-brand-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                Most popular
              </span>
            ) : null}

            <div>
              <h4 className="text-xl font-semibold text-ink-900">{plan.name}</h4>
              <p className="mt-2 text-sm leading-6 text-ink-600">{plan.description}</p>
            </div>

            <div className="border-y border-ink-100 py-5">
              <span className="text-3xl font-bold text-ink-900">{plan.price}</span>
              <span className="ml-2 text-sm text-ink-500">{plan.priceNote}</span>
            </div>

            <ul className="space-y-2">
              {plan.limits.map((limit) => (
                <li className="flex items-start gap-2 text-sm font-semibold text-ink-900" key={limit}>
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-600" />
                  {limit}
                </li>
              ))}
            </ul>

            <ul className="flex-1 space-y-2 border-t border-ink-100 pt-5">
              {plan.features.map((feature) => (
                <li className="flex items-start gap-2 text-sm text-ink-700" key={feature}>
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-600" />
                  {feature}
                </li>
              ))}
            </ul>

            <ButtonLink
              className="w-full"
              href="/demo"
              icon={<ArrowRight aria-hidden="true" className="size-4" />}
              variant={plan.highlighted ? "primary" : "secondary"}
            >
              {plan.ctaLabel}
            </ButtonLink>
          </article>
        ))}
      </div>

      <div className="mt-16">
        <h4 className="mb-6 text-center text-lg font-semibold text-ink-900">
          Compare {segment.label} plans in detail
        </h4>
        <ComparisonTable categories={categories} planNames={planNames} />
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        badge="Pricing"
        description="Flexible plans for independent recruiters, growing agencies and enterprise teams. Every plan includes free monthly AI credits, data migration and onboarding."
        highlights={["Free monthly AI credits", "Unlimited users", "No long lock-in"]}
        primaryCta={{ label: "Get Custom Pricing", href: "/demo" }}
        secondaryCta={{ label: "Compare features", href: "#compare" }}
        title="Talent Acquisition Software for Agencies & In-House Teams"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <StatBand stats={pricingStats} />
          </Reveal>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-20 md:pb-28" id="compare">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Plans"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="Agency and in-house hiring work differently, so the plans do too. Pick the model that matches how you recruit."
              title="Find the right plan"
            />
          </Reveal>

          <Reveal className="mt-14" delay={0.1}>
            <Tabs
              items={pricingSegments.map((segment) => ({
                id: segment.id,
                label: segment.label,
                content: <SegmentPanel segment={segment} />
              }))}
              listClassName="max-w-2xl"
            />
          </Reveal>
        </div>
      </section>

      {/* Why hidden pricing */}
      <section className="border-y border-ink-200 bg-ink-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Included with every plan"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="Pricing is per user per month and depends on your recruitment type, team size and modules. We quote each team individually rather than publishing one list price."
              title="What you get on every plan"
            />
          </Reveal>
          <Reveal className="mt-14" delay={0.1}>
            <FeatureGrid columns={4} features={pricingBenefits} />
          </Reveal>
        </div>
      </section>

      {/* Quote CTA */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-gradient-brand p-10 text-center md:p-14">
              <h2 className="text-3xl font-semibold text-white md:text-4xl">Get your custom quote instantly</h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/85">
                Tell us your recruitment type and team size, and we will put together a plan and price that fits.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink
                  className="bg-white text-brand-700 hover:bg-ink-100"
                  href="/demo"
                  icon={<ArrowRight aria-hidden="true" className="size-4" />}
                  size="lg"
                >
                  Get My Price Quote
                </ButtonLink>
                <ButtonLink href="/features" size="lg" variant="outline">
                  See all features
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y border-ink-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-ink-500">
            Trusted by 10,000+ recruiters in 70+ countries
          </p>
          <LogoMarquee className="mt-8" logos={customerLogos} />
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Words of trust"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              title="What teams say about the value"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal delay={index * 0.05} key={testimonial.name}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <ul className="flex flex-wrap justify-center gap-3">
              {awards.map((award) => (
                <li
                  className="rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-600"
                  key={`${award.source}-${award.name}`}
                >
                  <span className="font-semibold text-ink-900">{award.name}</span> &middot; {award.source} {award.year}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ink-50 py-20 md:py-28" id="faq">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="FAQ"
              className="text-center md:flex-col md:items-center"
              description="Everything teams ask us about pricing, migration and support."
              title="Pricing questions, answered"
            />
          </Reveal>
          <Reveal className="mt-12" delay={0.1}>
            <Accordion items={pricingFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
