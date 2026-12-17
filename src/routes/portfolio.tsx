import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import { Section } from "@/components/section";
import { ExternalLink, Globe2, Smartphone } from "lucide-react";

const FILTERS = ["All", "Mobile App", "Software", "Website", "AI Project", "Automation"] as const;

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Dheeraj Tagde" },
      { name: "description", content: "Mobile apps, business software, websites and AI projects built by Dheeraj Tagde and the Socilet team." },
      { property: "og:title", content: "Portfolio" },
      { property: "og:description", content: "Selected work by Dheeraj Tagde." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const items: Project[] = f === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === f);

  return (
    <div>
      <Section eyebrow="Portfolio" title="Selected work">
        <div className="-mx-4 mb-4 overflow-x-auto px-4">
          <div className="flex gap-2">
            {FILTERS.map((c) => (
              <button
                key={c}
                onClick={() => setF(c)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition tap-highlight-none ${
                  f === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid items-stretch gap-3 sm:grid-cols-2">
          {items.map((p) => (
            <article key={p.id} className="surface flex min-w-0 flex-col p-4 shadow-soft">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                {p.icon ? (
                  <img
                    src={p.icon}
                    alt={`${p.title} app icon`}
                    width={64}
                    height={64}
                    loading="lazy"
                    className="h-14 w-14 shrink-0 rounded-2xl bg-secondary object-cover ring-1 ring-border sm:h-16 sm:w-16"
                  />
                ) : (
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary sm:h-16 sm:w-16">
                    {p.category === "Mobile App" ? <Smartphone className="h-6 w-6" /> : <Globe2 className="h-6 w-6" />}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {p.category}
                  </div>
                  <h3 className="mt-1 break-words text-[15px] font-semibold leading-snug">{p.title}</h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
              {p.tech.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>}
              {p.result && (
                <div className="mt-3 rounded-lg bg-primary/5 px-3 py-2 text-xs font-medium text-primary">
                  {p.result}
                </div>
              )}
              {p.url && (
                <div className="mt-auto pt-4">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90 tap-highlight-none"
                  >
                    {p.url.includes("play.google.com") ? "Get it on Google Play" : p.url.includes("socilet.in") ? "Read case study" : "Visit website"}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
