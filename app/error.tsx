"use client";

import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="py-32 text-center">
      <h1 className="font-serif text-5xl">Something went wrong</h1>
      <Button className="mt-8" onClick={reset}>
        Try again
      </Button>
    </Container>
  );
}
