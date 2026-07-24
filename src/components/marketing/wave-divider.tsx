import { cn } from "@/lib/utils";

type WaveDividerProps = {
  className?: string;
  /** Tailwind text color class that fills the wave (usually the section below), e.g. "text-white". */
  colorClassName?: string;
  /** Flip vertically so the curve bulges the other way. */
  flip?: boolean;
};

/**
 * Decorative curved divider between a colored section and the next one.
 * Place it as the last child of a `relative` section; it sits flush at the bottom.
 */
export function WaveDivider({ className, colorClassName = "text-white", flip = false }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-x-0 bottom-0 leading-[0]", flip && "rotate-180", className)}
    >
      <svg
        className={cn("block h-[60px] w-full sm:h-[90px]", colorClassName)}
        preserveAspectRatio="none"
        viewBox="0 0 1440 90"
      >
        <path
          d="M0 90 L0 46 C 240 96 480 96 720 60 C 960 24 1200 24 1440 54 L1440 90 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
