import type { Metadata } from "next";
import { ArrowRight, Send } from "lucide-react";
import {
  Accordion,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Container,
  Divider,
  FormField,
  FrameMarks,
  Input,
  SectionHeading,
  Select,
  Textarea,
  describedBy,
} from "@/components/ui";
import { ModalDemo } from "./ModalDemo";

export const metadata: Metadata = {
  title: "Design system (internal)",
  robots: { index: false, follow: false },
};

const colors = [
  { name: "primary (ink)", value: "#141518", className: "bg-primary", text: "text-primary-foreground" },
  { name: "primary-hover", value: "#2a2c31", className: "bg-primary-hover", text: "text-primary-foreground" },
  { name: "accent (signal)", value: "#ff5a1f", className: "bg-accent", text: "text-accent-foreground" },
  { name: "foreground", value: "#141518", className: "bg-foreground", text: "text-background" },
  { name: "muted", value: "#5b5d63", className: "bg-muted", text: "text-background" },
  { name: "surface", value: "#f4f4f1", className: "bg-surface", text: "text-foreground" },
  { name: "border-strong", value: "#8b8d92", className: "bg-border-strong", text: "text-foreground" },
  { name: "destructive", value: "#b42318", className: "bg-destructive", text: "text-destructive-foreground" },
];

const typeScale = [
  { token: "text-display", sample: "Display heading", className: "text-display font-display font-semibold" },
  { token: "text-h1", sample: "Page heading", className: "text-h1 font-display font-semibold" },
  { token: "text-h2", sample: "Section heading", className: "text-h2 font-display font-semibold" },
  { token: "text-h3", sample: "Card heading", className: "text-h3 font-display font-semibold" },
  { token: "text-lead", sample: "Lead paragraph for introductions.", className: "text-lead" },
  { token: "text-body", sample: "Body text for descriptions and long reading.", className: "text-body" },
  { token: "text-small", sample: "Small text for labels and meta.", className: "text-small" },
  { token: "text-caption", sample: "Caption and mono labels", className: "text-caption font-mono" },
];

const spacing = [
  { token: "2 (8px)", className: "w-2" },
  { token: "4 (16px)", className: "w-4" },
  { token: "6 (24px)", className: "w-6" },
  { token: "8 (32px)", className: "w-8" },
  { token: "12 (48px)", className: "w-12" },
  { token: "section-sm", className: "w-section-sm" },
  { token: "section", className: "w-section" },
  { token: "section-lg", className: "w-section-lg" },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-6 border-t border-border py-12">
      <h2 className="text-h3 font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <Container className="py-section-sm">
      <SectionHeading
        as="h1"
        size="page"
        eyebrow="Internal, not linked from navigation"
        title="Design system"
        description="Tokens and shared components used across every page. Change a value in globals.css or a component in components/ui, and it changes everywhere."
      />

      <Block title="Color">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {colors.map((color) => (
            <li key={color.name} className="overflow-hidden rounded-md border border-border">
              <div className={`flex h-20 items-end p-3 ${color.className} ${color.text}`}>
                <span className="font-mono text-caption">{color.value}</span>
              </div>
              <p className="px-3 py-2 font-mono text-caption">{color.name}</p>
            </li>
          ))}
        </ul>
        <p className="max-w-2xl text-small text-muted">
          Accent is signal orange from the logo chevron and appears at key moments only: the primary button on dark sections, the
          hero highlight and the current process step. It is 3.1:1 on white, so it is never used for text there.
        </p>
      </Block>

      <Block title="Typography">
        <ul className="flex flex-col gap-5">
          {typeScale.map((item) => (
            <li key={item.token} className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:items-baseline">
              <span className="font-mono text-caption text-muted">{item.token}</span>
              <span className={item.className}>{item.sample}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Spacing and radius">
        <ul className="flex flex-col gap-3">
          {spacing.map((item) => (
            <li key={item.token} className="flex items-center gap-4">
              <span className="w-28 font-mono text-caption text-muted">{item.token}</span>
              <span className={`h-3 rounded-sm bg-primary ${item.className}`} />
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-6">
          {[
            ["radius-sm 6px", "rounded-sm", "Inputs, badges"],
            ["radius-md 10px", "rounded-md", "Buttons, cards"],
            ["radius-lg 16px", "rounded-lg", "Media, dialogs"],
          ].map(([label, radius, use]) => (
            <div key={label} className="flex flex-col gap-2">
              <span className={`size-24 border-2 border-primary bg-surface ${radius}`} />
              <span className="font-mono text-caption">{label}</span>
              <span className="text-caption text-muted">{use}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button leftIcon={<Send aria-hidden="true" className="size-4" />}>With left icon</Button>
          <Button variant="outline" rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}>
            With right icon
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button loading>Sending</Button>
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>
            Disabled outline
          </Button>
        </div>
        <div className="max-w-sm">
          <Button fullWidth>Full width</Button>
        </div>
        <div className="on-dark flex flex-wrap items-center gap-3 rounded-md bg-primary p-6">
          <Button variant="primary">Primary on dark</Button>
          <Button variant="secondary">Secondary on dark</Button>
          <Button variant="outline">Outline on dark</Button>
          <Button variant="ghost">Ghost on dark</Button>
        </div>
      </Block>

      <Block title="Badges">
        <div className="flex flex-wrap gap-2">
          <Badge>Neutral</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="accent">Prototype</Badge>
          <Badge variant="code">Next.js</Badge>
        </div>
      </Block>

      <Block title="Cards">
        <div className="grid gap-6 md:grid-cols-2">
          {(["default", "bordered", "elevated", "interactive"] as const).map((variant) => (
            <Card key={variant} variant={variant}>
              <CardHeader>
                <CardTitle>{variant} card</CardTitle>
                <CardDescription>Shared padding, border, radius and hover rules.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-body">Content area for text, lists or media.</p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="outline">
                  Card action
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="relative mt-6 max-w-md p-6">
          <FrameMarks inset="0" />
          <p className="text-small text-muted">FrameMarks: the identity motif used around key visuals.</p>
        </div>
      </Block>

      <Block title="Form controls">
        <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
          <FormField id="ds-name" label="Default input" required>
            <Input id="ds-name" placeholder="Your name" required />
          </FormField>
          <FormField id="ds-error" label="Error state" required error="Enter a valid email address.">
            <Input
              id="ds-error"
              invalid
              defaultValue="name@"
              aria-describedby={describedBy("ds-error", { error: "x" })}
            />
          </FormField>
          <FormField id="ds-disabled" label="Disabled input">
            <Input id="ds-disabled" disabled placeholder="Not editable" />
          </FormField>
          <FormField id="ds-select" label="Select" hint="Native select, styled chrome.">
            <Select
              id="ds-select"
              defaultValue=""
              placeholder="Choose one"
              options={[
                { value: "a", label: "Option A" },
                { value: "b", label: "Option B" },
              ]}
              aria-describedby={describedBy("ds-select", { hint: true })}
            />
          </FormField>
          <FormField id="ds-textarea" label="Textarea" className="sm:col-span-2">
            <Textarea id="ds-textarea" placeholder="Describe the project" />
          </FormField>
          <Checkbox id="ds-check" label="Checkbox" description="The full row is clickable." />
          <Checkbox id="ds-check-disabled" label="Disabled checkbox" disabled />
        </div>
      </Block>

      <Block title="Accordion and modal">
        <Accordion
          items={[
            { title: "Accordion item one", content: "Opens with Enter or Space. Only one item is open at a time." },
            { title: "Accordion item two", content: "State is exposed with aria-expanded." },
          ]}
        />
        <ModalDemo />
      </Block>

      <Block title="Dividers">
        <Divider />
        <Divider label="or" />
      </Block>
    </Container>
  );
}
