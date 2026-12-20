import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { readLocal, writeLocal } from "@/lib/storage";
import { MessageSquarePlus, MessageCircle, Trash2 } from "lucide-react";

export type ChatThread = {
  id: string;
  title: string;
  updatedAt: number;
};

const THREADS_KEY = "dt.chat.threads";

export const Route = createFileRoute("/chat/")({
  head: () => ({
    meta: [
      { title: "AI Consultant Chat — Dheeraj Tagde" },
      { name: "description", content: "Chat with Dheeraj's AI consultant about apps, AI, startups and growth." },
      { property: "og:title", content: "AI Consultant Chat" },
      { property: "og:description", content: "Ask about apps, AI, startups and growth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ChatIndex,
});

function ChatIndex() {
  const navigate = useNavigate();
  const [threads, setThreads] = useState<ChatThread[] | null>(null);

  // Idempotent bootstrap — read once on mount.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const list = readLocal<ChatThread[]>(THREADS_KEY, []);
    setThreads(list);
  }, []);

  function newThread() {
    const id = crypto.randomUUID();
    const thread: ChatThread = { id, title: "New conversation", updatedAt: Date.now() };
    const next = [thread, ...(threads ?? [])];
    setThreads(next);
    writeLocal(THREADS_KEY, next);
    navigate({ to: "/chat/$threadId", params: { threadId: id } });
  }

  function remove(id: string) {
    const next = (threads ?? []).filter((t) => t.id !== id);
    setThreads(next);
    writeLocal(THREADS_KEY, next);
    writeLocal(`dt.chat.messages.${id}`, []);
  }

  return (
    <div>
      <Section eyebrow="AI Consultant" title="Your conversations" className="mx-auto w-full max-w-3xl">
        <p className="-mt-2 mb-4 text-sm text-muted-foreground">
          An AI assistant for questions on apps, AI automation, startups, websites and growth. Answers are AI-generated and can be wrong.
        </p>
        <Button onClick={newThread} className="mb-5 h-12 w-full rounded-2xl font-bold">
          <MessageSquarePlus className="mr-1.5 h-4 w-4" /> Start new chat
        </Button>

        {threads === null ? null : threads.length === 0 ? (
          <div className="rounded-2xl border border-dashed bg-card/60 p-8 text-center">
            <MessageCircle className="mx-auto h-8 w-8 text-muted-foreground/60" />
            <div className="mt-2 text-sm font-medium">No conversations yet</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Start a new chat to ask anything.
            </p>
          </div>
        ) : (
          <ul className="grid gap-2">
            {threads.map((t) => (
              <li key={t.id} className="surface flex items-center gap-2 p-3">
                <Link
                  to="/chat/$threadId"
                  params={{ threadId: t.id }}
                  className="min-w-0 flex-1 tap-highlight-none"
                >
                  <div className="truncate text-sm font-semibold">{t.title}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {new Date(t.updatedAt).toLocaleString()}
                  </div>
                </Link>
                <button
                  onClick={() => remove(t.id)}
                  aria-label="Delete conversation"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  );
}
