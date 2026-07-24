import { ArrowRight, Check } from "lucide-react";
import { WaveDivider } from "@/components/marketing/wave-divider";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";

type PageHeroProps = {
  badge: string;
  title: string;
  description: string;
  highlights?: readonly string[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export function PageHero({
  badge,
  description,
  highlights,
  primaryCta = { label: "Get a Demo", href: "/demo" },
  secondaryCta,
  title
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pb-24 pt-16 text-white md:pb-28 md:pt-20">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-hero-glow" />
      <div aria-hidden="true" className="absolute inset-0 bg-dot-grid [background-size:26px_26px] opacity-25" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {badge}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-white/85">{description}</p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={primaryCta.href} size="lg" variant="amber">
              {primaryCta.label}
            </ButtonLink>
            {secondaryCta ? (
              <ButtonLink
                href={secondaryCta.href}
                icon={<ArrowRight aria-hidden="true" className="size-4" />}
                size="lg"
                variant="gradient"
              >
                {secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>

          {highlights ? (
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {highlights.map((highlight) => (
                <li className="flex items-center gap-1.5 text-sm text-white/85" key={highlight}>
                  <Check aria-hidden="true" className="size-4 text-accent-400" />
                  {highlight}
                </li>
              ))}
            </ul>
          ) : null}
        </Reveal>
      </div>
      <WaveDivider colorClassName="text-white" />
    </section>
  );
}
