import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  className,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && "text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "text-sm font-semibold uppercase tracking-widest mb-3",
            light ? "text-[#6FA89B]" : "text-[#0E7090]"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight",
          light ? "text-white" : "text-[#221E1A]"
        )}
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg max-w-2xl",
            centered && "mx-auto",
            light ? "text-white/80" : "text-[#221E1A]/70"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
