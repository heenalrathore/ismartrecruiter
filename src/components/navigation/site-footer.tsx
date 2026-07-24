import { Mail } from "lucide-react";
import Link from "next/link";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Logo } from "@/components/ui/logo";
import {
  awards,
  contactEmails,
  footerColumns,
  officeLocations,
  siteConfig,
  socialLinks
} from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-navy-900 text-white/70">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">{siteConfig.description}</p>

            <div className="mt-6">
              <p className="text-sm font-semibold text-white">Get recruitment insights monthly</p>
              <NewsletterForm className="mt-3 max-w-sm" />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/70 transition hover:border-white/40 hover:text-white"
                  href={social.href}
                  key={social.label}
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <nav aria-label={column.title} key={column.title}>
                <h2 className="text-sm font-bold text-white">{column.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        className="inline-flex items-center gap-1.5 text-sm text-white/70 transition hover:text-white"
                        href={link.href}
                      >
                        {link.label}
                        {link.badge ? (
                          <span className="rounded-full bg-accent-500/20 px-1.5 py-0.5 text-[10px] font-bold text-accent-400">
                            {link.badge}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <h2 className="text-sm font-bold text-white">Reach Us</h2>
              <ul className="mt-4 space-y-2.5">
                {contactEmails.map((contact) => (
                  <li key={contact.email}>
                    <a
                      className="inline-flex items-start gap-1.5 text-sm text-white/70 transition hover:text-white"
                      href={`mailto:${contact.email}`}
                    >
                      <Mail aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                      <span className="break-all">{contact.email}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 text-sm font-bold text-white">Offices</h3>
              <ul className="mt-3 space-y-2">
                {officeLocations.map((office) => (
                  <li className="flex items-center gap-2 text-sm text-white/70" key={office.country}>
                    <span aria-hidden="true">{office.flag}</span>
                    {office.city}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <h2 className="text-xs font-bold uppercase tracking-wide text-white/50">Awards &amp; Recognition</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {awards.map((award) => (
              <li
                className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-white/70"
                key={`${award.source}-${award.name}`}
              >
                <span className="font-semibold text-white">{award.name}</span> &middot; {award.source} {award.year}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/60">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2 text-sm text-white/60">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent-400" />
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  );
}
