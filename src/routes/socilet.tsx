import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";
import { SOCILET } from "@/lib/socilet";
import { Check, ExternalLink, MessageCircle, Quote } from "lucide-react";

export const Route = createFileRoute("/socilet")({
  head: () => ({
    meta: [
      { title: "About Socilet — Zero Advance Web & App Development" },
      {
        name: "description",
        content:
          "Socilet, founded by Dheeraj Tagde in Bhopal, builds websites, apps and AI solutions with zero advance payment. 900+ projects delivered.",
      },
      { property: "og:title", content: "About Socilet — Zero Advance Web & App Development" },
      {
        property: "og:description",
        content: "Work first, pay later. Websites, apps and AI solutions by Dheeraj Tagde's agency.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SociletPage,
});

function SociletPage() {
  return (
    <div>
      <section className="px-4 pt-4 sm:px-6 lg:px-8 lg:pt-6">
        <div className="rounded-[1.75rem] bg-hero p-5 text-on-brand shadow-elevated sm:p-8 lg:p-10">
          <div className="text-[11px] font-bold uppercase tracking-wider text-on-brand/80">
            Socilet · Founded {SOCILET.founded} · {SOCILET.city}
          </div>
          <h1 className="mt-2 max-w-3xl text-2xl font-extrabold leading-tight sm:text-4xl">{SOCILET.headline}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-on-brand/85 sm:text-base">{SOCILET.intro}</p>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {SOCILET.stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-on-brand/15 bg-on-brand/10 px-3 py-3">
                <div className="font-display text-2xl font-extrabold leading-none sm:text-3xl">{s.value}</div>
                <div className="mt-1.5 text-[11px] font-semibold text-on-brand/80">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:max-w-md">
            <Button asChild variant="secondary" className="h-12 rounded-2xl font-bold">
              <a href={BRAND.contact.whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-1.5 h-4 w-4" /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="ghost" className="h-12 rounded-2xl border border-on-brand/30 bg-on-brand/10 font-bold text-on-brand hover:bg-on-brand/20 hover:text-on-brand">
              <Link to="/services">See services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Section eyebrow="Our promise" title="Zero advance payment">
        <div className="surface p-4">
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {SOCILET.promises.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="How it works">
        <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {SOCILET.steps.map((s, i) => (
            <li key={s.title} className="surface flex gap-3 p-4">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-gradient text-sm font-bold text-on-brand shadow-glow">
                {i + 1}
              </div>
              <div className="min-w-0">
                <div className="font-semibold leading-snug">{s.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="From the founder">
        <div className="surface max-w-3xl p-4 sm:p-6">
          <p className="text-sm leading-relaxed">{SOCILET.founderStory}</p>
          <Quote className="mt-4 h-5 w-5 text-primary/40" />
          <p className="mt-2 text-sm font-medium leading-relaxed">"{SOCILET.quote}"</p>
          <div className="mt-2 text-xs text-muted-foreground">Dheeraj Tagde · Founder & CEO</div>
        </div>
      </Section>

      <Section title="Team">
        <Chips items={SOCILET.team} />
      </Section>

      <Section title="Technology">
        <Chips items={SOCILET.stack} />
      </Section>

      <Section title="Partners">
        <Chips items={SOCILET.partners} />
      </Section>

      <Section title="Visit Socilet">
        <div className="grid gap-2.5 sm:grid-cols-2">
          {BRAND.contact.websites.map((w) => (
            <a
              key={w.url}
              href={w.url}
              target="_blank"
              rel="noreferrer"
              className="surface lift flex items-center justify-between p-4 text-sm font-bold tap-highlight-none"
            >
              {w.label}
              <ExternalLink className="h-4 w-4 text-muted-foreground" />
            </a>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="rounded-full border bg-card px-3 py-1.5 text-xs font-medium">
          {t}
        </span>
      ))}
    </div>
  );
}
