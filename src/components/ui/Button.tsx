import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  className?: string;
} & React.ComponentPropsWithoutRef<"button">;

const variantStyles: Record<ButtonVariant, string> = {
  primary: cn(
    "bg-brand-accent text-stone-900",
    "hover:bg-brand-accent-light",
    "shadow-md hover:shadow-xl",
    "active:scale-[0.98]",
  ),
  secondary: cn(
    "bg-brand-primary text-white",
    "hover:bg-brand-primary-dark",
    "shadow-md hover:shadow-xl",
    "active:scale-[0.98]",
  ),
  outline: cn(
    "border-2 border-brand-accent text-brand-accent",
    "hover:bg-brand-accent hover:text-stone-900",
    "active:scale-[0.98]",
  ),
  ghost: cn(
    "text-stone-700",
    "hover:bg-stone-100 hover:text-stone-900",
    "active:scale-[0.98]",
  ),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-7 py-3 text-base",
  lg: "px-9 py-4 text-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl",
        "font-semibold leading-none",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-0.5",
        "focus:outline-none focus:ring-2 focus:ring-brand-accent/60 focus:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
