import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";
import { PROJECTS, TESTIMONIALS } from "@/lib/data";
import portrait from "@/assets/dheeraj-portrait.jpg";
import { ArrowRight, Briefcase, MessageCircle, Quote, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dheeraj Tagde — AI Automation & Vibe Coding Expert" },
      {
        name: "description",
        content:
          "Dheeraj Tagde, Founder & CEO of Socilet. Zero advance web & app development, AI tools, portfolio and consulting.",
      },
      { property: "og:title", content: "Dheeraj Tagde — AI Automation & Vibe Coding Expert" },
      {
        property: "og:description",
        content: "AI tools, tutorials, portfolio and direct consulting.",
      },
    ],
  }),
  component: Home,
});

const DAILY_TIPS = [
  "Ship the ugly version on day one. Polish only what users complained about.",
  "Every AI prompt has 4 parts: role, context, task, constraints. Skip none.",
  "If your workflow touches money or PII, self-host the automation.",
  "Cursor's biggest win isn't autocomplete — it's stepping through diffs.",
  "Pricing is positioning. Double it and watch the wrong clients leave.",
];

const DAILY_IDEAS = [
  "An AI agent that turns voice notes into Linear tickets with assignees.",
  "A Slack bot that auto-summarizes long threads into a TL;DR.",
  "A mobile app that grades your sleep based on your phone's pickup pattern.",
  "An AI coach that audits your last 30 days of GitHub commits.",
  "A WhatsApp service that books and reschedules your meetings.",
];

function dayIndex(len: number) {
  const day = Math.floor(Date.now() / 86400000);
  return ((day % len) + len) % len;
}

function Home() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((x) => (x + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(id);
  }, []);
  const tip = DAILY_TIPS[dayIndex(DAILY_TIPS.length)];
  const idea = DAILY_IDEAS[dayIndex(DAILY_IDEAS.length)];
  const current = TESTIMONIALS[t];

  return (
    <div>
      {/* Hero */}
      <section className="px-4 pt-6 pb-4">
        <div className="relative overflow-hidden rounded-3xl border bg-card p-5 shadow-soft">
          <div className="flex items-center gap-4">
            <img
              src={portrait}
              alt="Dheeraj Tagde portrait"
              width={96}
              height={96}
              className="h-24 w-24 shrink-0 rounded-2xl object-cover ring-1 ring-border"
            />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Hi, I'm Dheeraj
              </div>
              <h1 className="mt-1 text-xl font-bold tracking-tight leading-tight">
                {BRAND.tagline}
              </h1>
              <p className="mt-1 text-xs text-muted-foreground leading-snug">
                Founder & CEO of Socilet · Websites, apps & AI solutions with zero advance payment.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            <Stat value={`${BRAND.yearsExperience}+`} label="Years" />
            <Stat value={`${BRAND.projectsDelivered}+`} label="Projects" />
            <Stat value={`${BRAND.happyClients}+`} label="Clients" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button asChild className="h-11 rounded-xl">
              <a href={BRAND.contact.whatsappUrl} target="_blank" rel="noreferrer">
                <Briefcase className="mr-1.5 h-4 w-4" /> Hire me
              </a>
            </Button>
            <Button asChild variant="outline" className="h-11 rounded-xl">
              <Link to="/contact">
                <MessageCircle className="mr-1.5 h-4 w-4" /> Contact
              </Link>
            </Button>
          </div>
          <Button asChild variant="ghost" className="mt-2 h-10 w-full rounded-xl">
            <Link to="/portfolio">
              View portfolio <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Socilet zero advance */}
      <section className="px-4 py-2">
        <Link
          to="/socilet"
          className="surface flex items-center gap-3 p-4 shadow-soft transition hover:shadow-elevated tap-highlight-none"
        >
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">
              Socilet · My agency
            </div>
            <div className="mt-0.5 font-semibold leading-snug">₹0 advance — work first, pay later</div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              See the finished work, approve it, then pay.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Link>
      </section>

      {/* Daily tip + idea */}
      <Section title="Daily">
        <div className="grid gap-3">
          <DailyCard eyebrow="AI Tip of the day" body={tip} />
          <DailyCard eyebrow="App idea of the day" body={idea} />
        </div>
      </Section>

      {/* Testimonials slider */}
      <Section title="What clients say">
        <div className="surface p-5 shadow-soft">
          <Quote className="h-6 w-6 text-primary/40" />
          <p className="mt-3 min-h-[80px] text-[15px] leading-relaxed">"{current.quote}"</p>
          <div className="mt-4 flex items-center justify-between">
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{current.name}</div>
              <div className="truncate text-xs text-muted-foreground">{current.role}</div>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setT(i)}
                className={`h-1.5 rounded-full transition-all ${i === t ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/30"}`}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* Featured projects */}
      <Section
        title="Featured work"
        action={
          <Link to="/portfolio" className="text-xs font-medium text-primary">
            See all →
          </Link>
        }
      >
        <div className="grid gap-3">
          {PROJECTS.slice(0, 3).map((p) => (
            <Link
              key={p.id}
              to="/portfolio"
              className="surface block p-4 transition hover:shadow-elevated tap-highlight-none"
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                {p.category}
              </div>
              <div className="mt-1 font-semibold leading-snug">{p.title}</div>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{p.summary}</p>
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl bg-secondary px-2 py-3">
      <div className="text-lg font-bold leading-none">{value}</div>
      <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function DailyCard({ eyebrow, body }: { eyebrow: string; body: string }) {
  return (
    <div className="surface p-4 shadow-soft">
      <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">{eyebrow}</div>
      <p className="mt-1.5 text-sm leading-relaxed">{body}</p>
    </div>
  );
}
