import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ARTICLES } from "@/lib/data";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { readLocal, writeLocal } from "@/lib/storage";
import { ArrowLeft, Bookmark, BookmarkCheck, Clock } from "lucide-react";

export const Route = createFileRoute("/learn/$slug")({
  loader: ({ params }) => {
    const article = ARTICLES.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  notFoundComponent: () => (
    <div className="p-6 text-center text-sm text-muted-foreground">Article not found.</div>
  ),
  head: ({ params }) => {
    const a = ARTICLES.find((x) => x.slug === params.slug);
    return {
      meta: [
        { title: a ? `${a.title} — Learning Center` : "Article" },
        { name: "description", content: a?.excerpt ?? "" },
        { property: "og:title", content: a?.title ?? "Article" },
        { property: "og:description", content: a?.excerpt ?? "" },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const list = readLocal<string[]>("dt.learn.bookmarks", []);
    setSaved(list.includes(article.slug));
  }, [article.slug]);

  function toggle() {
    const list = readLocal<string[]>("dt.learn.bookmarks", []);
    const next = list.includes(article.slug)
      ? list.filter((s) => s !== article.slug)
      : [article.slug, ...list];
    writeLocal("dt.learn.bookmarks", next);
    setSaved(next.includes(article.slug));
  }

  return (
    <div>
      <Section className="mx-auto w-full max-w-3xl">
        <Link
          to="/learn"
          className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Learning Center
        </Link>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
          {article.category}
        </div>
        <h1 className="mt-1.5 text-2xl font-bold leading-tight tracking-tight sm:text-4xl">{article.title}</h1>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" /> {article.readTime}
          </div>
          <Button size="sm" variant="outline" onClick={toggle}>
            {saved ? (
              <>
                <BookmarkCheck className="mr-1 h-3.5 w-3.5" /> Saved
              </>
            ) : (
              <>
                <Bookmark className="mr-1 h-3.5 w-3.5" /> Bookmark
              </>
            )}
          </Button>
        </div>
        <div className="prose prose-sm mt-6 max-w-none">
          {article.body.map((p: string, i: number) => (
            <p key={i} className="mb-4 text-[15px] leading-relaxed text-foreground">
              {p}
            </p>
          ))}
        </div>
      </Section>
    </div>
  );
}
