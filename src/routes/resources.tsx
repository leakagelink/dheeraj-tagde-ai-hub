import { createFileRoute } from "@tanstack/react-router";
import { RESOURCES } from "@/lib/data";
import { Section } from "@/components/section";
import { BookOpen, Download, ExternalLink, FileText, ListChecks, Wand2, Wrench } from "lucide-react";

const ICONS = {
  Prompt: Wand2,
  Template: FileText,
  Checklist: ListChecks,
  Tool: Wrench,
  Guide: BookOpen,
} as const;

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Dheeraj Tagde" },
      { name: "description", content: "Prompts, templates, checklists and tool recommendations." },
      { property: "og:title", content: "Resources" },
      { property: "og:description", content: "Free downloads for builders." },
    ],
  }),
  component: Resources,
});

function Resources() {
  return (
    <div>
      <Section eyebrow="Resources" title="Free for builders">
        <div className="grid gap-3">
          {RESOURCES.map((r) => {
            const Icon = ICONS[r.type];
            return (
              <div key={r.id} className="surface flex items-start gap-3 p-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {r.type}
                    </span>
                  </div>
                  <div className="mt-0.5 font-semibold leading-snug">{r.title}</div>
                  <p className="mt-1 text-xs text-muted-foreground">{r.description}</p>
                </div>
                {r.url ? (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Read ${r.title}`}
                    className="shrink-0 grid h-9 w-9 place-items-center rounded-full border bg-card text-muted-foreground transition hover:text-primary"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <button className="shrink-0 grid h-9 w-9 place-items-center rounded-full border bg-card text-muted-foreground transition hover:text-primary">
                    <Download className="h-4 w-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
