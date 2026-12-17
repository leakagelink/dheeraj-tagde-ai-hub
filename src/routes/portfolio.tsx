import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import { Section } from "@/components/section";
import { ExternalLink } from "lucide-react";

const FILTERS = ["All", "Mobile App", "Software", "Website", "AI Project", "Automation"] as const;

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Dheeraj Tagde" },
      { name: "description", content: "Mobile apps, business software, websites and AI projects built by Dheeraj Tagde and the Socilet team." },
      { property: "og:title", content: "Portfolio" },
      { property: "og:description", content: "Selected work by Dheeraj Tagde." },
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

        <div className="grid gap-3">
          {items.map((p) => (
            <article key={p.id} className="surface p-4 shadow-soft">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                {p.category}
              </div>
              <h3 className="mt-1 font-semibold leading-snug">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{p.summary}</p>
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
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary"
                >
                  {p.url.includes("play.google.com") ? "Get it on Google Play" : p.url.includes("socilet.in") ? "Read case study" : "Visit website"}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
