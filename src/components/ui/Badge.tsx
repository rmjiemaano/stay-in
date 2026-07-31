import { cn } from "@/lib/utils";

type BadgeVariant = "accent" | "primary" | "neutral";

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

const variantStyles: Record<BadgeVariant, string> = {
  accent: "bg-brand-accent/15 text-brand-accent-dark",
  primary: "bg-brand-primary/15 text-brand-primary",
  neutral: "bg-stone-100 text-stone-600",
};

export function Badge({
  children,
  variant = "accent",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
