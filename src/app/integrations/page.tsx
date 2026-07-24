import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { integrations } from "@/lib/content";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "Connect ObliqAI Recruiter with job boards, email, calendars, messaging, assessment tools and AI platforms including ChatGPT and Claude."
};

const migrationSteps = [
  {
    title: "Map your data",
    description: "We review your existing fields and map them to ObliqAI Recruiter — your structure, not ours."
  },
  {
    title: "Run a test import",
    description: "A sample migration you review and sign off before anything touches your live workspace."
  },
  {
    title: "Migrate and verify",
    description: "Full import with record counts reconciled, so nothing is silently dropped."
  },
  {
    title: "Onboard your team",
    description: "Training on your own configuration and data, not generic recorded videos."
  }
] as const;

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        badge="Integrations"
        description="Connect with the job boards, inboxes, calendars, assessment tools and AI platforms your team already relies on. Data migration support is included."
        primaryCta={{ label: "Get a Demo", href: "/demo" }}
        secondaryCta={{ label: "See how migration works", href: "#migration" }}
        title="Fits the stack you already use"
      />

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {integrations.map((group, index) => (
              <Reveal delay={index * 0.06} key={group.category}>
                <section className="h-full rounded-2xl border border-ink-200 bg-white p-7 shadow-line">
                  <h2 className="text-lg font-semibold text-ink-900">{group.category}</h2>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <li
                        className="rounded-lg border border-ink-200 bg-ink-50 px-3.5 py-2 text-sm font-medium text-ink-700"
                        key={tool}
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="rounded-2xl border border-ink-200 bg-ink-50 p-8 text-center">
              <h2 className="text-xl font-semibold text-ink-900">Need something that is not listed?</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-ink-600">
                API access on the Pro plan supports custom integrations with your HRIS, payroll or internal systems.
                Tell us what you need connected.
              </p>
              <ButtonLink className="mt-6" href="/demo" icon={<ArrowRight aria-hidden="true" className="size-4" />}>
                Talk to our team
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Migration */}
      <section className="border-t border-ink-200 bg-ink-50 py-20 md:py-28" id="migration">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Data migration"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="We regularly migrate teams from Bullhorn, Vincere, Invenias, Cluen, spreadsheets and in-house systems. It is included with every plan."
              title="Seamless data migration & onboarding"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {migrationSteps.map((step, index) => (
              <Reveal delay={index * 0.06} key={step.title}>
                <article className="flex h-full flex-col gap-3 rounded-2xl border border-ink-200 bg-white p-6 shadow-line">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                    {index + 1}
                  </span>
                  <h3 className="text-base font-semibold text-ink-900">{step.title}</h3>
                  <p className="text-sm leading-6 text-ink-600">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <ul className="mx-auto grid max-w-3xl gap-3 rounded-2xl border border-ink-200 bg-white p-8 sm:grid-cols-2">
              {[
                "No data loss — record counts reconciled",
                "Your field structure preserved",
                "Attachments and documents included",
                "Communication history retained",
                "Test import before go-live",
                "Included on every plan"
              ].map((item) => (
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
