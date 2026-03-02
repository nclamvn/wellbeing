import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt } from "@/lib/ai/prompts";
import { checkSafety } from "@/lib/ai/safety";
import { SAFETY_MESSAGE, CRISIS_RESOURCES } from "@/lib/constants/safety";
import type { ResponseStyle } from "@/types/settings";

const anthropic = new Anthropic();

export async function POST(req: Request) {
  try {
    const { messages, responseStyle, systemExtra } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: "Messages required" }, { status: 400 });
    }

    // Safety check on last user message
    const lastUserMsg = [...messages].reverse().find((m: { role: string }) => m.role === "user");
    if (lastUserMsg) {
      const safety = checkSafety(lastUserMsg.content);
      if (safety.isCrisis && safety.severity === "high") {
        const crisisInfo = CRISIS_RESOURCES.map((r) => `${r.name}: ${r.phone} (${r.description})`).join("\n");
        const safeResponse = `${SAFETY_MESSAGE}\n\n${crisisInfo}\n\nMình ở đây lắng nghe bạn. Bạn có muốn chia sẻ thêm không?`;

        const stream = new ReadableStream({
          start(controller) {
            controller.enqueue(new TextEncoder().encode(safeResponse));
            controller.close();
          },
        });
        return new Response(stream, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      }
    }

    const style = (responseStyle as ResponseStyle) || "gentle";
    let systemPrompt = buildSystemPrompt(style);
    if (systemExtra) {
      systemPrompt += `\n\n${systemExtra}`;
    }

    const response = await anthropic.messages.stream({
      model: "claude-sonnet-4-20250514",
      max_tokens: 800,
      system: systemPrompt,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    });

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        for await (const event of response) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: "Có lỗi xảy ra. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
