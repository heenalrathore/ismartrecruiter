import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type StarRatingProps = {
  rating: number;
  className?: string;
};

export function StarRating({ className, rating }: StarRatingProps) {
  return (
    <div aria-label={`${rating} out of 5 stars`} className={cn("flex items-center gap-0.5", className)} role="img">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          aria-hidden="true"
          className={cn("size-4", index < rating ? "fill-amber-400 text-amber-400" : "text-ink-300")}
          key={index}
        />
      ))}
    </div>
  );
}
