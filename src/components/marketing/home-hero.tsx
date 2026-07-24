import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { WaveDivider } from "@/components/marketing/wave-divider";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { heroContent, secondaryNav } from "@/lib/content";

const avatarCluster = [1, 2, 3, 4, 5].map((n) => `/assets/customer/ai-avatar-${n}.png`);

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pb-24 pt-12 text-white sm:pb-28 md:pt-16">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-hero-glow" />
      <div aria-hidden="true" className="absolute inset-0 bg-dot-grid [background-size:26px_26px] opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-4xl text-center">
          <ul className="flex flex-wrap items-center justify-center gap-2.5">
            {secondaryNav.map((item) => (
              <li key={item.label}>
                <Link
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur transition hover:border-white/50 hover:bg-white/20"
                  href={item.href}
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-sky-400" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <h1 className="mt-8 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            {heroContent.headline}
          </h1>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <div className="flex -space-x-3">
              {avatarCluster.map((src) => (
                <Image
                  alt=""
                  className="size-11 rounded-full border-2 border-white/80 object-cover"
                  height={44}
                  key={src}
                  src={src}
                  width={44}
                />
              ))}
            </div>
            <p className="max-w-md text-center text-sm leading-6 text-white/85 sm:text-left">
              <span className="font-bold text-white">{heroContent.socialProof.highlight}</span>{" "}
              {heroContent.socialProof.rest}
            </p>
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={heroContent.primaryCta.href} size="lg" variant="amber">
              {heroContent.primaryCta.label}
            </ButtonLink>
            <ButtonLink
              href={heroContent.secondaryCta.href}
              icon={<ArrowRight aria-hidden="true" className="size-4" />}
              size="lg"
              variant="gradient"
            >
              {heroContent.secondaryCta.label}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal className="relative mt-14 flex justify-center" delay={0.15}>
          <div className="hero-halo relative">
            <Image
              alt="Aimi, the ObliqAI Recruiter AI assistant"
              className="h-auto w-[210px] animate-float drop-shadow-2xl sm:w-[280px] md:w-[320px]"
              height={393}
              priority
              src="/assets/ai/flying-mascot.webp"
              width={340}
            />
          </div>
        </Reveal>
      </div>

      <WaveDivider colorClassName="text-white" />
    </section>
  );
}
