import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 font-serif text-5xl">Page not found</h1>
      <Button asChild className="mt-8">
        <Link href="/">Back home</Link>
      </Button>
    </Container>
  );
}
