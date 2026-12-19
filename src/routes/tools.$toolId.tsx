import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { AI_TOOLS } from "@/lib/data";
import { generateWithAiTool } from "@/lib/ai-tools.functions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Section } from "@/components/section";
import { readLocal, writeLocal } from "@/lib/storage";
import { ArrowLeft, Bookmark, Copy, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { AiNotice, ReportAiAnswer } from "@/components/ai-notice";

export const Route = createFileRoute("/tools/$toolId")({
  loader: ({ params }) => {
    const tool = AI_TOOLS.find((t) => t.id === params.toolId);
    if (!tool) throw notFound();
    return { tool };
  },
  notFoundComponent: () => (
    <div className="p-6 text-center text-sm text-muted-foreground">Tool not found.</div>
  ),
  head: ({ params }) => {
    const tool = AI_TOOLS.find((t) => t.id === params.toolId);
    const title = tool ? `${tool.name} — Dheeraj Tagde` : "AI Tool";
    return {
      meta: [
        { title },
        { name: "description", content: tool?.description ?? "AI tool" },
        { property: "og:title", content: title },
        { property: "og:description", content: tool?.description ?? "" },
      ],
    };
  },
  component: ToolPage,
});

type SavedItem = { id: string; prompt: string; result: string; createdAt: number };

function ToolPage() {
  const { tool } = Route.useLoaderData();
  const generate = useServerFn(generateWithAiTool);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function onGenerate() {
    if (!prompt.trim() || loading) return;
    setLoading(true);
    setResult("");
    try {
      const { text } = await generate({ data: { toolId: tool.id, prompt } });
      setResult(text);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  }

  function save() {
    if (!result.trim()) return;
    const all = readLocal<Record<string, SavedItem[]>>("dt.tools.saved", {});
    const list = all[tool.id] ?? [];
    list.unshift({ id: crypto.randomUUID(), prompt, result, createdAt: Date.now() });
    all[tool.id] = list.slice(0, 50);
    writeLocal("dt.tools.saved", all);
    toast.success("Saved to your library");
  }

  function copy() {
    navigator.clipboard.writeText(result);
    toast.success("Copied");
  }

  return (
    <div>
      <Section className="mx-auto w-full max-w-3xl">
        <Link
          to="/tools"
          className="mb-3 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All tools
        </Link>
        <div className="flex items-start gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-on-brand shadow-glow">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl font-bold leading-tight sm:text-2xl">{tool.name}</h1>
            <p className="mt-0.5 text-xs text-muted-foreground">{tool.description}</p>
          </div>
        </div>

        <div className="mt-5">
          <label className="text-xs font-medium text-muted-foreground">Your input</label>
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={tool.placeholder}
            rows={4}
            className="mt-1.5 resize-none"
          />
          <Button onClick={onGenerate} disabled={loading || !prompt.trim()} className="mt-3 h-12 w-full rounded-2xl font-bold">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating…
              </>
            ) : (
              <>Generate</>
            )}
          </Button>
          <AiNotice className="mt-3" />
        </div>

        {result && (
          <div className="mt-5 surface p-4 fade-in-up">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Result
              </div>
              <div className="flex gap-1.5">
                <Button size="sm" variant="ghost" onClick={copy}>
                  <Copy className="mr-1 h-3.5 w-3.5" /> Copy
                </Button>
                <Button size="sm" variant="ghost" onClick={save}>
                  <Bookmark className="mr-1 h-3.5 w-3.5" /> Save
                </Button>
              </div>
            </div>
            <pre className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
              {result}
            </pre>
            <div className="mt-3 border-t pt-2">
              <ReportAiAnswer source={tool.name} answer={result} />
            </div>
          </div>
        )}
      </Section>
    </div>
  );
}
