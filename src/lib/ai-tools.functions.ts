import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";
import { AI_TOOLS } from "./data";
import { AI_SAFETY_RULES } from "./report";

const Input = z.object({
  toolId: z.string(),
  prompt: z.string().min(1).max(2000),
});

export const generateWithAiTool = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => Input.parse(data))
  .handler(async ({ data }) => {
    const tool = AI_TOOLS.find((t) => t.id === data.toolId);
    if (!tool) throw new Error("Unknown tool");

    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");

    const gateway = createLovableAiGatewayProvider(key);

    try {
      const { text } = await generateText({
        model: gateway("google/gemini-3-flash-preview"),
        system: `${tool.systemPrompt}\n\n${AI_SAFETY_RULES}`,
        prompt: data.prompt,
      });
      return { text };
    } catch (err: unknown) {
      const e = err as { statusCode?: number; status?: number; message?: string };
      const status = e.statusCode ?? e.status;
      if (status === 429) throw new Error("Rate limit hit. Please try again in a minute.");
      if (status === 402) throw new Error("AI credits exhausted. Add credits in Workspace → Usage.");
      throw new Error(e.message || "AI request failed");
    }
  });
