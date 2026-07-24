import Link from "next/link";
import { announcement } from "@/lib/content";

export function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-purple-700 via-purple-600 to-brand-700 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-2.5 text-center text-sm sm:px-6 lg:px-8">
        <span aria-hidden="true">{announcement.emoji}</span>
        <span className="font-medium">{announcement.text}</span>
        <Link
          className="inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur transition hover:bg-white/20"
          href={announcement.href}
        >
          {announcement.linkLabel}
          <span aria-hidden="true">›</span>
        </Link>
      </div>
    </div>
  );
}
