import { Check, Mail } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import { StatBand } from "@/components/marketing/stat-band";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { awards, companyStats, contactEmails, officeLocations, testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "ObliqAI Recruiter builds AI recruitment software trusted by 10,000+ recruiters in 70+ countries, with offices in the US, UK, Mexico and India."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Us"
        description="We build recruitment software for the people who actually do the recruiting — search specialists, agency consultants and in-house talent teams."
        primaryCta={{ label: "Get a Demo", href: "/demo" }}
        secondaryCta={{ label: "See our features", href: "/features" }}
        title="Recruitment software built with recruiters, not just for them"
      />

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <StatBand stats={companyStats} />
          </Reveal>

          <Reveal className="mx-auto mt-20 max-w-3xl">
            <SectionHeader badge="Our story" title="Why we built ObliqAI Recruiter" />
            <div className="mt-6 space-y-5 text-base leading-7 text-ink-600">
              <p>
                Most recruitment teams run at least two systems that do not talk to each other: an applicant tracking
                system for live roles, and something else — a CRM, a spreadsheet, an inbox — for the relationships in
                between. The work of keeping those in sync falls on recruiters, and it is the work nobody was hired to do.
              </p>
              <p>
                ObliqAI Recruiter started as an answer to that: one platform where the ATS and the recruiting CRM share a
                single data layer, so a candidate you sourced two years ago is the same record you are placing today.
              </p>
              <p>
                When AI became genuinely useful for recruitment, we did not add it as a separate module. Named agents
                run inside the workflow — sourcing, researching, matching, screening — and the MCP Connector lets you
                query your own database from ChatGPT or Claude in plain language. That is the difference between AI that
                is built in and AI that is bolted on.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Awards */}
      <section className="border-y border-ink-200 bg-ink-50 py-20 md:py-24" id="awards">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Recognition"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description="Consistently rated by the review platforms recruiters actually use."
              title="Awards & recognition"
            />
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {awards.map((award, index) => (
              <Reveal delay={index * 0.05} key={`${award.source}-${award.name}`}>
                <article className="flex h-full items-center gap-4 rounded-2xl border border-ink-200 bg-white p-6 shadow-line">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-amber-100 text-lg"
                  >
                    🏆
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink-900">{award.name}</h3>
                    <p className="mt-0.5 text-sm text-ink-500">
                      {award.source} &middot; {award.year}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* On-premise */}
      <section className="py-20 md:py-24" id="on-premise">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-12 rounded-3xl border border-ink-200 bg-ink-50 p-8 md:p-14 lg:grid-cols-2">
              <div>
                <SectionHeader
                  badge="On-premise"
                  description="Run ObliqAI Recruiter inside your own infrastructure, with full control over where candidate data lives. It is one of the few platforms in this category offering it."
                  title="On-premise deployment for enterprise teams"
                />
              </div>
              <ul className="grid gap-3">
                {[
                  "Your own servers, your own network",
                  "Full data ownership and residency control",
                  "Suitable for regulated and public sector work",
                  "Same feature set as the cloud platform",
                  "Dedicated enterprise support and onboarding",
                  "Available on the Pro plan"
                ].map((item) => (
                  <li
                    className="flex items-start gap-2.5 rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-700"
                    key={item}
                  >
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Migration anchor */}
      <section className="bg-ink-50 py-20 md:py-24" id="migration">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Data migration"
              className="text-center md:flex-col md:items-center"
              description="We map your existing fields rather than forcing our structure onto your records, run a test import you sign off on, then reconcile record counts so nothing is silently dropped. Included with every plan."
              title="Moving from another system"
            />
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-24" id="testimonials">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Words of trust"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              title="What our customers say"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal delay={index * 0.05} key={testimonial.name}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-ink-200 bg-ink-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Reach us"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              title="Offices and contacts"
            />
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <h3 className="text-lg font-semibold text-ink-900">Get in touch</h3>
              <ul className="mt-5 grid gap-3">
                {contactEmails.map((contact) => (
                  <li key={contact.email}>
                    <a
                      className="flex items-center gap-3 rounded-xl border border-ink-200 bg-white px-5 py-4 transition hover:border-brand-200"
                      href={`mailto:${contact.email}`}
                    >
                      <Mail aria-hidden="true" className="size-4 shrink-0 text-brand-600" />
                      <span>
                        <span className="block text-sm font-semibold text-ink-900">{contact.label}</span>
                        <span className="block break-all text-sm text-ink-600">{contact.email}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="text-lg font-semibold text-ink-900">Our offices</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {officeLocations.map((office) => (
                  <li
                    className="rounded-xl border border-ink-200 bg-white px-5 py-4"
                    key={office.country}
                  >
                    <span aria-hidden="true" className="text-2xl">
                      {office.flag}
                    </span>
                    <p className="mt-2 text-sm font-semibold text-ink-900">{office.country}</p>
                    <p className="text-sm text-ink-600">{office.city}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
