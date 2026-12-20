import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useRef } from "react";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Logo } from "@/components/logo";
import { AiNotice, ReportAiAnswer } from "@/components/ai-notice";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { readLocal, writeLocal } from "@/lib/storage";
import type { ChatThread } from "./chat.index";

const THREADS_KEY = "dt.chat.threads";

export const Route = createFileRoute("/chat/$threadId")({
  head: () => ({
    meta: [{ title: "Conversation — Dheeraj Tagde AI" }],
  }),
  component: ChatThreadPage,
});

function ChatThreadPage() {
  const { threadId } = useParams({ from: "/chat/$threadId" });

  const initial = (() => {
    if (typeof window === "undefined") return [] as UIMessage[];
    return readLocal<UIMessage[]>(`dt.chat.messages.${threadId}`, []);
  })();

  const { messages, sendMessage, status, error } = useChat({
    id: threadId,
    messages: initial,
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  // Persist messages + update thread title/updatedAt.
  useEffect(() => {
    if (typeof window === "undefined") return;
    writeLocal(`dt.chat.messages.${threadId}`, messages);

    const threads = readLocal<ChatThread[]>(THREADS_KEY, []);
    const idx = threads.findIndex((t) => t.id === threadId);
    const firstUserMsg = messages.find((m) => m.role === "user");
    const titleSource =
      firstUserMsg?.parts.find((p) => p.type === "text")?.text ?? "New conversation";
    const title = titleSource.slice(0, 60) || "New conversation";
    const next: ChatThread = { id: threadId, title, updatedAt: Date.now() };
    if (idx === -1) {
      writeLocal(THREADS_KEY, [next, ...threads]);
    } else {
      const copy = [...threads];
      copy[idx] = { ...copy[idx], title, updatedAt: Date.now() };
      writeLocal(THREADS_KEY, copy);
    }
  }, [messages, threadId]);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    textareaRef.current?.focus();
  }, [threadId, status]);

  const isLoading = status === "submitted" || status === "streaming";

  function handleSubmit(msg: PromptInputMessage) {
    const text = msg.text?.trim();
    if (!text) return;
    sendMessage({ text });
  }

  return (
    <div className="mx-auto flex h-[calc(100dvh-4rem)] w-full max-w-3xl flex-col lg:h-dvh">
      <div className="flex items-center gap-3 border-b px-4 py-2.5">
        <Link
          to="/chat"
          className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition hover:bg-accent hover:text-foreground"
          aria-label="Back to conversations"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="flex min-w-0 items-center gap-2">
          <Logo size={28} />
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold leading-tight">AI Consultant</div>
            <div className="text-[11px] text-muted-foreground leading-tight">
              AI-generated answers · can be wrong
            </div>
          </div>
        </div>
      </div>

      <Conversation className="flex-1">
        <ConversationContent className="px-4 py-4">
          {messages.length === 0 && (
            <ConversationEmptyState
              icon={<MessageSquare className="h-6 w-6 text-primary" />}
              title="Ask anything"
              description="Apps, AI automation, startups, websites, growth — I've got you."
            />
          )}
          {messages.map((m) => {
            const text = m.parts
              .map((p) => (p.type === "text" ? p.text : ""))
              .join("")
              .trim();
            if (!text) return null;
            return (
              <Message key={m.id} from={m.role === "user" ? "user" : "assistant"}>
                {m.role === "assistant" ? (
                  <>
                    <MessageContent>
                      <MessageResponse>{text}</MessageResponse>
                    </MessageContent>
                    {!(isLoading && m.id === messages[messages.length - 1]?.id) && (
                      <div>
                        <ReportAiAnswer source="AI Consultant" answer={text} />
                      </div>
                    )}
                  </>
                ) : (
                  <MessageContent>{text}</MessageContent>
                )}
              </Message>
            );
          })}
          {status === "submitted" && (
            <Message from="assistant">
              <MessageContent>
                <Shimmer>Thinking…</Shimmer>
              </MessageContent>
            </Message>
          )}
          {error && (
            <div className="mt-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {error.message || "Something went wrong. Try again."}
            </div>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="border-t bg-background px-3 pb-3 pt-2">
        <PromptInput onSubmit={handleSubmit}>
          <PromptInputTextarea
            ref={textareaRef}
            placeholder="Ask about apps, AI, startups…"
          />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit status={status} disabled={isLoading} size="icon-sm" />
          </PromptInputFooter>
        </PromptInput>
        <AiNotice className="mt-2 px-1" />
      </div>
    </div>
  );
}
