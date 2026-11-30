import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start gap-6 py-section-lg">
      <p className="font-mono text-caption text-muted">404</p>
      <h1 className="max-w-2xl text-h1 font-semibold">This page does not exist, or it has moved.</h1>
      <p className="max-w-xl text-lead text-muted">Check the address, or go to one of the main pages.</p>
      <div className="flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/projects" variant="outline">
          Browse projects
        </Button>
      </div>
    </Container>
  );
}
