import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/section";
import { AI_TOOLS } from "@/lib/data";
import { Sparkles, ArrowRight, Bookmark } from "lucide-react";
import { readLocal } from "@/lib/storage";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title: "AI Tools Hub — Dheeraj Tagde" },
      { name: "description", content: "Free AI tools for founders, makers and developers." },
      { property: "og:title", content: "AI Tools Hub" },
      { property: "og:description", content: "Eight AI-powered tools you can use right now." },
    ],
  }),
  component: ToolsHub,
});

function ToolsHub() {
  const [savedCount, setSavedCount] = useState(0);
  useEffect(() => {
    const all = readLocal<Record<string, unknown[]>>("dt.tools.saved", {});
    const n = Object.values(all).reduce((a, b) => a + (b?.length ?? 0), 0);
    setSavedCount(n);
  }, []);

  return (
    <div>
      <Section eyebrow="AI Tools Hub" title="Built to help you ship faster">
        <p className="-mt-2 mb-4 text-sm text-muted-foreground">
          Pick a tool, describe what you need, and save the result. Everything runs on Lovable AI.
        </p>
        <div className="mb-4 flex items-center justify-between rounded-xl border bg-secondary px-4 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Bookmark className="h-4 w-4 text-primary" />
            <span className="font-medium">Saved generations</span>
          </div>
          <span className="text-sm font-semibold">{savedCount}</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {AI_TOOLS.map((t) => (
            <Link
              key={t.id}
              to="/tools/$toolId"
              params={{ toolId: t.id }}
              className="surface flex items-center gap-3 p-3.5 transition hover:shadow-elevated tap-highlight-none"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold leading-tight">{t.name}</div>
                <div className="truncate text-xs text-muted-foreground">{t.description}</div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}
