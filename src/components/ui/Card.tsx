import { cn } from "@/lib/utils";
import Link from "next/link";
import type { UrlObject } from "url";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
};

type CardLinkProps = {
  href: string | UrlObject;
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl bg-white shadow-md",
        hover &&
          "transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardImage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-[4/3] overflow-hidden", className)}>
      {children}
    </div>
  );
}

export function CardBody({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("p-5 sm:p-6", className)}>{children}</div>;
}

export function CardLink({ href, children, className }: CardLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "block overflow-hidden rounded-2xl bg-white shadow-md",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:shadow-xl",
        "focus:outline-none focus:ring-2 focus:ring-brand-accent/60 focus:ring-offset-2",
        className,
      )}
    >
      {children}
    </Link>
  );
}
