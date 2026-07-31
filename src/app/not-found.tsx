import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50">
      <Container className="text-center">
        <span className="font-heading text-8xl font-bold text-brand-accent">
          404
        </span>
        <h1 className="mt-4 font-heading text-3xl font-bold text-stone-900 sm:text-4xl">
          Lost in the mountains?
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-stone-600">
          This page doesn&apos;t exist. But don&apos;t worry, the Stay-In
          experience is just a click away.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-accent px-7 py-3 text-base font-semibold text-stone-900 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-accent-light hover:shadow-xl"
          >
            <Home size={18} />
            Back to Home
          </Link>
        </div>
      </Container>
    </div>
  );
}
