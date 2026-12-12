import { Button, Container } from "@/components/ui";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { t, href } = await getI18n();
  return (
    <Container className="flex flex-col items-start gap-6 py-section-lg">
      <p className="font-mono text-caption text-muted">404</p>
      <h1 className="max-w-2xl text-h1 font-semibold">{t.notFound.title}</h1>
      <p className="max-w-xl text-lead text-muted">{t.notFound.body}</p>
      <div className="flex flex-wrap gap-3">
        <Button href={href("/")}>{t.notFound.home}</Button>
        <Button href={href("/projects")} variant="outline">
          {t.notFound.browse}
        </Button>
      </div>
    </Container>
  );
}
