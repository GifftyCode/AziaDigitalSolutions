import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center">
      <Container className="text-center">
        <p className="text-gradient-brand font-display text-8xl font-semibold">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold">This page took a wrong turn.</h1>
        <p className="mx-auto mt-3 max-w-md text-fg-muted">
          The page you are looking for has moved or does not exist.
        </p>
        <Button href="/" className="mt-8" arrow>
          Back home
        </Button>
      </Container>
    </main>
  );
}
