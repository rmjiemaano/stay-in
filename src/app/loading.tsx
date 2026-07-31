import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50">
      <Container className="text-center">
        {/* Animated pulse placeholder */}
        <div className="mx-auto mb-6 h-4 w-48 animate-pulse rounded-full bg-stone-200" />
        <div className="mx-auto mb-2 h-10 w-80 animate-pulse rounded-lg bg-stone-200" />
        <div className="mx-auto h-6 w-64 animate-pulse rounded-lg bg-stone-100" />
      </Container>
    </div>
  );
}
