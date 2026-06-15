import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ARTICLES, type Article } from "@/lib/data";
import { Section } from "@/components/section";
import { readLocal } from "@/lib/storage";
import { Bookmark, Clock } from "lucide-react";

const CATEGORIES = [
  "All",
  "AI Tutorials",
  "ChatGPT Tips",
  "Claude Tips",
  "Cursor AI Tips",
  "Lovable AI Tutorials",
  "App Development",
  "Automation",
] as const;

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Learning Center — Dheeraj Tagde" },
      { name: "description", content: "Tutorials and guides on AI, automation and app development." },
      { property: "og:title", content: "Learning Center" },
      { property: "og:description", content: "Tutorials on AI, automation and app dev." },
    ],
  }),
  component: Learn,
});

function Learn() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  useEffect(() => setBookmarks(readLocal<string[]>("dt.learn.bookmarks", [])), []);

  const items: Article[] = cat === "All" ? ARTICLES : ARTICLES.filter((a) => a.category === cat);

  return (
    <div>
      <Section eyebrow="Learning Center" title="Sharpen your AI craft">
        <div className="-mx-4 mb-4 overflow-x-auto px-4">
          <div className="flex gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition tap-highlight-none ${
                  cat === c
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
          {items.map((a) => (
            <Link
              key={a.slug}
              to="/learn/$slug"
              params={{ slug: a.slug }}
              className="surface block p-4 transition hover:shadow-elevated tap-highlight-none"
            >
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider">
                <span className="text-primary">{a.category}</span>
                {bookmarks.includes(a.slug) && (
                  <Bookmark className="h-3.5 w-3.5 fill-primary text-primary" />
                )}
              </div>
              <div className="mt-1.5 font-semibold leading-snug">{a.title}</div>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{a.excerpt}</p>
              <div className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
                <Clock className="h-3 w-3" /> {a.readTime}
              </div>
            </Link>
          ))}
          {items.length === 0 && (
            <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
              No articles in this category yet.
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
