import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/section";
import { AI_TOOLS } from "@/lib/data";
import { tile } from "@/lib/tints";
import {
  ArrowRight,
  Bookmark,
  Calculator,
  Globe,
  Lightbulb,
  Megaphone,
  PenLine,
  Rocket,
  Sparkles,
  Tag,
  Wand2,
} from "lucide-react";
import { readLocal } from "@/lib/storage";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/tools/")({
  head: () => ({
    meta: [
      { title: "AI Tools Hub — Dheeraj Tagde" },
      { name: "description", content: "Free AI tools for founders, makers and developers." },
      { property: "og:title", content: "AI Tools Hub" },
      { property: "og:description", content: "Eight AI-powered tools you can use right now." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ToolsHub,
});

const TOOL_ICONS: Record<string, React.ElementType> = {
  "app-idea": Lightbulb,
  "startup-idea": Rocket,
  "business-name": Tag,
  "domain-name": Globe,
  "ad-copy": Megaphone,
  "prompt-gen": Wand2,
  content: PenLine,
  estimator: Calculator,
};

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
        <p className="-mt-1 mb-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Pick a tool, describe what you need, and save the result. Everything runs on Lovable AI.
        </p>
        <div className="mb-4 flex items-center justify-between rounded-2xl border bg-card px-4 py-3 shadow-soft sm:max-w-sm">
          <div className="flex items-center gap-2 text-sm">
            <Bookmark className="h-4 w-4 text-primary" />
            <span className="font-medium">Saved generations</span>
          </div>
          <span className="rounded-full bg-brand-gradient px-2.5 py-0.5 text-sm font-bold text-on-brand">{savedCount}</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AI_TOOLS.map((t, i) => {
            const Icon = TOOL_ICONS[t.id] ?? Sparkles;
            return (
            <Link
              key={t.id}
              to="/tools/$toolId"
              params={{ toolId: t.id }}
              className="surface lift grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-4 tap-highlight-none"
            >
              <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${tile(i)}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-bold leading-tight">{t.name}</div>
                <div className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{t.description}</div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
