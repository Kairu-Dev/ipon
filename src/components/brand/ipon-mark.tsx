import { cn } from "@/lib/utils";

interface IponMarkProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<IponMarkProps["size"]>, string> = {
  sm: "h-8 w-8 rounded-lg",
  md: "h-9 w-9 rounded-xl",
  lg: "h-11 w-11 rounded-2xl",
};

const SVG_SIZES: Record<NonNullable<IponMarkProps["size"]>, string> = {
  sm: "h-[18px] w-[18px]",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

export function IponMark({ size = "md", className }: IponMarkProps) {
  return (
    <span
      aria-hidden="true"
      data-testid="ipon-brand-mark"
      className={cn(
        "inline-flex shrink-0 items-center justify-center bg-primary text-on-primary shadow-2xs",
        SIZE_CLASSES[size],
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={SVG_SIZES[size]}
        aria-hidden="true"
      >
        <path
          d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z"
          fill="currentColor"
        />
        <path
          d="M17 4.75l.65 1.85 1.85.65-1.85.65L17 9.75l-.65-1.85-1.85-.65 1.85-.65L17 4.75Z"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
    </span>
  );
}
