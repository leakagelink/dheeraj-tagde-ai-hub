import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import { Section } from "@/components/section";

const FILTERS = ["All", "Mobile App", "Website", "AI Project", "Automation"] as const;

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Dheeraj Tagde" },
      { name: "description", content: "Selected mobile apps, websites, AI projects and automations." },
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
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-3 rounded-lg bg-primary/5 px-3 py-2 text-xs font-medium text-primary">
                {p.result}
              </div>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
