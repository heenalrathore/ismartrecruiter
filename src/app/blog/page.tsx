import { ArrowRight, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { blogCategories, blogPosts } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog & Knowledge Hub",
  description:
    "Recruitment insights, hiring guides, case studies and product updates from the ObliqAI Recruiter team."
};

type BlogPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { category } = await searchParams;
  const activeCategory = category ?? "All";
  const visiblePosts =
    activeCategory === "All" ? blogPosts : blogPosts.filter((post) => post.category === activeCategory);
  const [featured, ...rest] = visiblePosts;

  return (
    <>
      <PageHero
        badge="Knowledge Hub"
        description="Practical guides, product updates and real results from recruitment teams — written by people who work in the industry."
        primaryCta={{ label: "Get a Demo", href: "/demo" }}
        secondaryCta={{ label: "View pricing", href: "/pricing" }}
        title="Recruitment insights worth your time"
      />

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Blog categories">
            <ul className="flex flex-wrap justify-center gap-2">
              {blogCategories.map((item) => {
                const isActive = item === activeCategory;

                return (
                  <li key={item}>
                    <Link
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "inline-block rounded-full border px-4 py-2 text-sm font-semibold transition",
                        isActive
                          ? "border-brand-600 bg-brand-600 text-white"
                          : "border-ink-200 bg-white text-ink-600 hover:border-brand-200 hover:text-brand-700"
                      )}
                      href={item === "All" ? "/blog" : `/blog?category=${encodeURIComponent(item)}`}
                    >
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {visiblePosts.length === 0 ? (
            <p className="mt-16 text-center text-base text-ink-600">
              No articles in this category yet. <Link className="font-semibold text-brand-600" href="/blog">View all articles</Link>.
            </p>
          ) : (
            <>
              {featured ? (
                <Reveal className="mt-14">
                  <article className="grid gap-8 overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-line lg:grid-cols-2">
                    <div
                      aria-hidden="true"
                      className="dot-surface min-h-56 bg-gradient-brand bg-dot-grid"
                    />
                    <div className="flex flex-col justify-center gap-4 p-8 md:p-10">
                      <Badge>{featured.category}</Badge>
                      <h2 className="text-2xl font-semibold leading-snug text-ink-900 md:text-3xl">
                        {featured.title}
                      </h2>
                      <p className="text-base leading-7 text-ink-600">{featured.summary}</p>
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-500">
                        <span>{featured.author}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{featured.date}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock aria-hidden="true" className="size-3.5" />
                          {featured.readTime}
                        </span>
                      </p>
                      <Link
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:gap-2.5"
                        href="/demo"
                      >
                        Read article
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ) : null}

              {rest.length > 0 ? (
                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post, index) => (
                    <Reveal delay={index * 0.05} key={post.title}>
                      <article className="flex h-full flex-col gap-4 rounded-2xl border border-ink-200 bg-white p-6 shadow-line transition hover:border-brand-200 hover:shadow-soft">
                        <Badge>{post.category}</Badge>
                        <h3 className="text-lg font-semibold leading-snug text-ink-900">{post.title}</h3>
                        <p className="flex-1 text-sm leading-6 text-ink-600">{post.summary}</p>
                        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-ink-100 pt-4 text-xs text-ink-500">
                          <span>{post.author}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{post.date}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock aria-hidden="true" className="size-3" />
                            {post.readTime}
                          </span>
                        </p>
                      </article>
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>

      <section className="border-t border-ink-200 bg-ink-50 py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              className="text-center md:flex-col md:items-center"
              description="Case studies, e-books, webinars and job description templates — all in one place."
              title="More from the Knowledge Hub"
            />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
