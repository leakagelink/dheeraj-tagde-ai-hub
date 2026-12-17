import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";
import { PROJECTS, TESTIMONIALS, VIDEO_REVIEWS } from "@/lib/data";
import portrait from "@/assets/dheeraj-portrait.jpg";
import { tile } from "@/lib/tints";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  FileText,
  Folder,
  Lightbulb,
  Mail,
  MessageCircle,
  MessageSquare,
  Pause,
  Play,
  PlayCircle,
  Quote,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
} from "lucide-react";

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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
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

const SHORTCUTS = [
  { to: "/tools", label: "AI Tools", icon: Sparkles },
  { to: "/chat", label: "AI Chat", icon: MessageSquare },
  { to: "/portfolio", label: "Portfolio", icon: Folder },
  { to: "/services", label: "Services", icon: Briefcase },
  { to: "/learn", label: "Learn", icon: BookOpen },
  { to: "/reviews", label: "Reviews", icon: Star },
  { to: "/resources", label: "Resources", icon: FileText },
  { to: "/contact", label: "Contact", icon: Mail },
] as const;

const STORE_APPS = PROJECTS.filter((p) => p.icon && p.url);

function dayIndex(len: number) {
  const day = Math.floor(Date.now() / 86400000);
  return ((day % len) + len) % len;
}

function Home() {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => (x + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, [playing]);
  const tip = DAILY_TIPS[dayIndex(DAILY_TIPS.length)];
  const idea = DAILY_IDEAS[dayIndex(DAILY_IDEAS.length)];
  const current = TESTIMONIALS[t];

  return (
    <div>
      {/* Hero */}
      <section className="px-4 pt-4 sm:px-6 lg:px-8 lg:pt-6">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-hero p-5 text-on-brand shadow-elevated sm:p-8 lg:p-10">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
            <div className="min-w-0">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 lg:block">
                <img
                  src={portrait}
                  alt="Dheeraj Tagde portrait"
                  width={96}
                  height={96}
                  fetchPriority="high"
                  className="h-20 w-20 shrink-0 rounded-3xl object-cover ring-2 ring-on-brand/40 sm:h-24 sm:w-24 lg:hidden"
                />
                <div className="min-w-0">
                  <div className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-on-brand/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3 shrink-0" />
                    <span className="truncate">Founder & CEO, Socilet</span>
                  </div>
                  <div className="mt-2 font-display text-lg font-bold leading-tight sm:text-xl lg:mt-4 lg:text-2xl">
                    Hi, I'm Dheeraj Tagde
                  </div>
                </div>
              </div>
              <h1 className="mt-4 text-[1.7rem] font-extrabold leading-[1.12] sm:text-4xl lg:text-5xl">
                {BRAND.tagline}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-on-brand/85 sm:text-base">
                Websites, apps & AI solutions for businesses — built first, paid for only after you
                approve the work.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
                <a
                  href={BRAND.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-on-brand px-5 text-sm font-bold text-brand-from shadow-soft transition hover:opacity-90 active:scale-[0.98] tap-highlight-none"
                >
                  <Briefcase className="h-4 w-4" /> Hire me
                </a>
                <Link
                  to="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-on-brand/30 bg-on-brand/10 px-5 text-sm font-bold transition hover:bg-on-brand/20 active:scale-[0.98] tap-highlight-none"
                >
                  <MessageCircle className="h-4 w-4" /> Contact
                </Link>
                <Link
                  to="/portfolio"
                  className="col-span-2 inline-flex h-12 items-center justify-center gap-1.5 rounded-2xl px-4 text-sm font-bold underline-offset-4 transition hover:underline tap-highlight-none"
                >
                  View portfolio <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <img
              src={portrait}
              alt=""
              width={288}
              height={288}
              className="hidden h-64 w-64 rounded-[2rem] object-cover shadow-elevated ring-4 ring-on-brand/25 lg:block xl:h-72 xl:w-72"
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:mt-8">
            <Stat value={`${BRAND.yearsExperience}+`} label="Years experience" />
            <Stat value={`${BRAND.projectsDelivered}+`} label="Projects delivered" />
            <Stat value={`${BRAND.happyClients}+`} label="Happy clients" />
            <Stat value={`${BRAND.countriesServed}+`} label="Countries served" />
          </div>
        </div>
      </section>

      {/* Shortcuts */}
      <section aria-label="Shortcuts" className="px-4 pt-5 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-4 gap-2.5 sm:gap-3 lg:grid-cols-8">
          {SHORTCUTS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.to}>
                <Link
                  to={s.to}
                  className="surface lift flex flex-col items-center gap-2 px-1 py-3.5 text-center tap-highlight-none"
                >
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl ${tile(i)}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-bold leading-tight sm:text-xs">{s.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Socilet zero advance */}
      <section className="px-4 pt-5 sm:px-6 lg:px-8">
        <Link
          to="/socilet"
          className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-[1.25rem] bg-brand-gradient p-4 text-on-brand shadow-glow transition hover:brightness-110 active:scale-[0.99] sm:p-5 tap-highlight-none"
        >
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-on-brand/20">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-on-brand/80">
              Socilet · My agency
            </div>
            <div className="mt-0.5 font-display text-base font-bold leading-snug sm:text-lg">
              ₹0 advance — work first, pay later
            </div>
            <p className="mt-0.5 text-xs text-on-brand/85 sm:text-sm">
              See the finished work, approve it, then pay.
            </p>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0" />
        </Link>
      </section>

      {/* Apps on Google Play */}
      {STORE_APPS.length > 0 && (
        <Section
          eyebrow="Live on Google Play"
          title="Apps I've shipped"
          action={
            <Link to="/portfolio" className="text-xs font-bold text-primary">
              See all →
            </Link>
          }
        >
          <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 pt-1 no-scrollbar sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
            {STORE_APPS.map((app) => (
              <li key={app.id} className="w-24 shrink-0 snap-start lg:w-auto">
                <a
                  href={app.url}
                  target="_blank"
                  rel="noreferrer"
                  className="surface lift flex h-full flex-col items-center gap-2 p-3 text-center tap-highlight-none"
                >
                  <img
                    src={app.icon}
                    alt={`${app.title} app icon`}
                    width={64}
                    height={64}
                    loading="lazy"
                    className="h-14 w-14 rounded-2xl bg-secondary object-cover ring-1 ring-border"
                  />
                  <span className="line-clamp-2 text-[11px] font-bold leading-tight">
                    {app.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Daily tip + idea */}
      <Section eyebrow="Fresh every day" title="Today for you">
        <div className="grid gap-3 sm:grid-cols-2">
          <DailyCard icon={Lightbulb} tint="tile-5" eyebrow="AI tip of the day" body={tip} />
          <DailyCard icon={Rocket} tint="tile-2" eyebrow="App idea of the day" body={idea} />
        </div>
      </Section>

      {/* Client video reviews */}
      <Section
        eyebrow="Client video reviews"
        title="Hear it from clients"
        action={
          <Link to="/reviews" className="text-xs font-bold text-primary">
            View all →
          </Link>
        }
      >
        <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 pt-1 no-scrollbar sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 xl:grid-cols-5">
          {VIDEO_REVIEWS.map((v) => (
            <li key={v.id} className="w-64 shrink-0 snap-start lg:w-auto">
              <a
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noreferrer"
                data-testid={`home-video-review-${v.id}`}
                className="surface lift block h-full overflow-hidden tap-highlight-none"
              >
                <div className="relative aspect-video bg-secondary">
                  <img
                    src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                    alt={`Client review: ${v.title}`}
                    loading="lazy"
                    width={480}
                    height={360}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 grid place-items-center bg-foreground/25">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-gradient text-on-brand shadow-glow">
                      <PlayCircle className="h-7 w-7" strokeWidth={1.75} />
                    </span>
                  </div>
                </div>
                <div className="p-3 text-sm font-bold leading-snug">{v.title}</div>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Testimonials slider */}
      <Section
        eyebrow="Client reviews"
        title="What clients say"
        action={
          <Link to="/reviews" className="text-xs font-bold text-primary">
            All reviews →
          </Link>
        }
      >
        <div className="surface p-5 sm:p-7">
          <Quote className="h-8 w-8 text-primary/40" />
          <p className="mt-3 min-h-[96px] text-[15px] leading-relaxed sm:text-lg">
            "{current?.quote}"
          </p>
          <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-gradient text-sm font-bold text-on-brand">
                {current?.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold">{current?.name}</div>
                <div className="truncate text-xs text-muted-foreground">{current?.role}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause reviews" : "Play reviews"}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border bg-card text-muted-foreground transition hover:text-foreground tap-highlight-none"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </div>
          <div className="mt-4 flex justify-center gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => {
                  setPlaying(false);
                  setT(i);
                }}
                className={`h-2 rounded-full transition-all ${i === t ? "w-7 bg-primary" : "w-2 bg-muted-foreground/30"}`}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* Featured projects */}
      <Section
        eyebrow="Portfolio"
        title="Featured work"
        action={
          <Link to="/portfolio" className="text-xs font-bold text-primary">
            See all →
          </Link>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.slice(0, 3).map((p, i) => (
            <Link
              key={p.id}
              to="/portfolio"
              className="surface lift grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 p-4 tap-highlight-none"
            >
              {p.icon ? (
                <img
                  src={p.icon}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-12 rounded-2xl bg-secondary object-cover ring-1 ring-border"
                />
              ) : (
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tile(i)}`}>
                  <Smartphone className="h-5 w-5" />
                </span>
              )}
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-primary">
                  {p.category}
                </div>
                <div className="mt-0.5 font-bold leading-snug">{p.title}</div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {p.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Closing call to action */}
      <section className="px-4 pb-2 pt-2 sm:px-6 lg:px-8">
        <div className="rounded-[1.5rem] bg-hero p-6 text-center text-on-brand shadow-elevated sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Have a project in mind?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-on-brand/85">
            Tell me what you need on WhatsApp. No advance, no commitment.
          </p>
          <a
            href={BRAND.contact.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-on-brand px-6 text-sm font-bold text-brand-from transition hover:opacity-90 active:scale-[0.98] tap-highlight-none"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-on-brand/15 bg-on-brand/10 px-3 py-3 backdrop-blur-sm">
      <div className="font-display text-2xl font-extrabold leading-none sm:text-3xl">{value}</div>
      <div className="mt-1.5 text-[11px] font-semibold text-on-brand/80">{label}</div>
    </div>
  );
}

function DailyCard({
  icon: Icon,
  tint,
  eyebrow,
  body,
}: {
  icon: React.ElementType;
  tint: string;
  eyebrow: string;
  body: string | undefined;
}) {
  return (
    <div className="surface grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 p-4 sm:p-5">
      <span className={`grid h-11 w-11 place-items-center rounded-2xl ${tint}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <div className="text-[10px] font-bold uppercase tracking-wider text-primary">{eyebrow}</div>
        <p className="mt-1 text-sm leading-relaxed">{body}</p>
      </div>
    </div>
  );
}
