import { Avatar } from "@/components/ui/avatar";
import { StarRating } from "@/components/ui/star-rating";
import type { Testimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

type TestimonialCardProps = {
  testimonial: Testimonial;
  className?: string;
};

export function TestimonialCard({ className, testimonial }: TestimonialCardProps) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col gap-5 rounded-2xl border border-ink-200 bg-white p-6 shadow-line transition hover:border-brand-200 hover:shadow-soft",
        className
      )}
    >
      <StarRating rating={testimonial.rating} />
      <blockquote className="flex-1 text-[15px] leading-7 text-ink-700">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="flex items-center gap-3 border-t border-ink-100 pt-5">
        <Avatar name={testimonial.name} size="sm" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink-900">{testimonial.name}</p>
          <p className="truncate text-xs text-ink-500">
            {testimonial.title}, {testimonial.company} &middot; {testimonial.country}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
