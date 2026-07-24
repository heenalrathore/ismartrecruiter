import { Check } from "lucide-react";
import type { Metadata } from "next";
import { DemoForm } from "@/components/forms/demo-form";
import { LogoMarquee } from "@/components/marketing/logo-marquee";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { Reveal } from "@/components/motion/reveal";
import { customerLogos, finalCtaAssurances, testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Get a Demo",
  description:
    "Book a personalized 60-minute ObliqAI Recruiter demo built around your recruitment type — agency, executive search, staffing or in-house."
};

const agenda = [
  "A 60-minute live walkthrough, not a recorded video",
  "Built around your recruitment type and current tools",
  "See real workflows with your own use cases",
  "Ask anything — pricing, migration, security, AI credits",
  "Leave with a plan and a price that fits your team"
] as const;

export default function DemoPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-hero-glow" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                Personalized Demo
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
                See ObliqAI Recruiter working with your recruitment workflow
              </h1>
              <p className="mt-5 text-lg leading-8 text-white/85">
                No commitment. A 60-minute walkthrough built around how your team actually recruits.
              </p>

              <h2 className="mt-10 text-sm font-bold uppercase tracking-wide text-white/60">What to expect</h2>
              <ul className="mt-4 grid gap-2.5">
                {agenda.map((item) => (
                  <li className="flex items-start gap-2.5 text-sm text-white/85" key={item}>
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-400" />
                    {item}
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 text-sm font-bold uppercase tracking-wide text-white/60">Included with every plan</h2>
              <ul className="mt-4 grid gap-2.5">
                {finalCtaAssurances.map((item) => (
                  <li className="flex items-start gap-2.5 text-sm text-white/85" key={item}>
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-ink-200 bg-white p-7 shadow-soft md:p-9">
                <h2 className="text-xl font-semibold text-ink-900">Book your demo</h2>
                <p className="mt-2 text-sm text-ink-600">
                  Tell us a little about your team and we will tailor the session.
                </p>
                <div className="mt-7">
                  <DemoForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-ink-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-ink-500">
            Trusted by 10,000+ recruiters in 70+ countries
          </p>
          <LogoMarquee className="mt-8" logos={customerLogos} />
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-ink-900 md:text-3xl">
            What teams say after switching
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <Reveal delay={index * 0.08} key={testimonial.name}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
