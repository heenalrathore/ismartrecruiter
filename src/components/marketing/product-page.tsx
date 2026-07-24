import { Check } from "lucide-react";
import { CtaBand } from "@/components/marketing/cta-band";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { LogoMarquee } from "@/components/marketing/logo-marquee";
import { PageHero } from "@/components/marketing/page-hero";
import { ProductPreview } from "@/components/marketing/product-preview";
import { StatBand } from "@/components/marketing/stat-band";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { SectionHeader } from "@/components/ui/section-header";
import { customerLogos, testimonials } from "@/lib/content";
import type { Faq, FeatureBlock, Stat } from "@/lib/types";

export type ProductPageProps = {
  badge: string;
  title: string;
  description: string;
  highlights: readonly string[];
  stats: readonly Stat[];
  challengesTitle: string;
  challengesDescription: string;
  challenges: readonly string[];
  featuresTitle: string;
  featuresDescription: string;
  features: readonly FeatureBlock[];
  benefitsTitle: string;
  benefits: readonly string[];
  faqs: readonly Faq[];
  testimonialIndexes?: readonly number[];
};

export function ProductPage({
  badge,
  benefits,
  benefitsTitle,
  challenges,
  challengesDescription,
  challengesTitle,
  description,
  faqs,
  features,
  featuresDescription,
  featuresTitle,
  highlights,
  stats,
  testimonialIndexes = [0, 1, 2],
  title
}: ProductPageProps) {
  const selectedTestimonials = testimonialIndexes
    .map((index) => testimonials[index])
    .filter((testimonial): testimonial is (typeof testimonials)[number] => Boolean(testimonial));

  return (
    <>
      <PageHero
        badge={badge}
        description={description}
        highlights={highlights}
        secondaryCta={{ label: "View pricing", href: "/pricing" }}
        title={title}
      />

      <section className="border-b border-ink-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-ink-500">
            Consistently highly rated by recruitment professionals
          </p>
          <LogoMarquee className="mt-8" logos={customerLogos} />
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <StatBand stats={stats} />
          </Reveal>

          <div className="mt-20 grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeader
                badge="The problem"
                description={challengesDescription}
                title={challengesTitle}
              />
              <ul className="mt-8 grid gap-3">
                {challenges.map((challenge) => (
                  <li
                    className="flex items-start gap-2.5 rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-700"
                    key={challenge}
                  >
                    <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-rose-500" />
                    {challenge}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <ProductPreview />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ink-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Capabilities"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              description={featuresDescription}
              title={featuresTitle}
            />
          </Reveal>
          <Reveal className="mt-14" delay={0.1}>
            <FeatureGrid features={features} />
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader className="text-center md:flex-col md:items-center" title={benefitsTitle} />
            <ul className="mt-10 grid gap-3 rounded-2xl border border-ink-200 bg-white p-8 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li className="flex items-start gap-2.5 text-sm text-ink-700" key={benefit}>
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-600" />
                  {benefit}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              badge="Words of trust"
              className="mx-auto max-w-3xl text-center md:flex-col md:items-center"
              title="What recruiters say"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {selectedTestimonials.map((testimonial, index) => (
              <Reveal delay={index * 0.08} key={testimonial.name}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader badge="FAQ" className="text-center md:flex-col md:items-center" title="Common questions" />
          </Reveal>
          <Reveal className="mt-12" delay={0.1}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
