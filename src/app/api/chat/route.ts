import { NextRequest } from "next/server";
import { getAnthropicClient, MODEL } from "@/lib/anthropic";
import { loadSkillPrompt } from "@/lib/skill-loader";
import type { SkillName } from "@/lib/skills";

const VALID_SKILLS: SkillName[] = [
    "contract-review",
    "nda-triage",
    "compliance",
    "legal-risk-assessment",
    "canned-responses",
    "meeting-briefing",
];

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { skill, messages, fileContent } = body as {
            skill: SkillName;
            messages: { role: "user" | "assistant"; content: string }[];
            fileContent?: string;
        };

        if (!skill || !VALID_SKILLS.includes(skill)) {
            return Response.json(
                { error: `Invalid skill. Must be one of: ${VALID_SKILLS.join(", ")}` },
                { status: 400 }
            );
        }

        if (!messages || messages.length === 0) {
            return Response.json(
                { error: "Messages are required" },
                { status: 400 }
            );
        }

        const systemPrompt = loadSkillPrompt(skill);

        // If file content is provided, prepend it to the first user message as context
        const processedMessages = messages.map((msg, i) => {
            if (i === 0 && msg.role === "user" && fileContent) {
                return {
                    ...msg,
                    content: `[UPLOADED DOCUMENT CONTENT]\n\n${fileContent}\n\n[END DOCUMENT]\n\n${msg.content}`,
                };
            }
            return msg;
        });

        const client = getAnthropicClient();

        const stream = await client.messages.stream({
            model: MODEL,
            max_tokens: 8192,
            system: systemPrompt,
            messages: processedMessages,
        });

        // Create a readable stream from the Anthropic stream
        const encoder = new TextEncoder();
        const readable = new ReadableStream({
            async start(controller) {
                try {
                    for await (const event of stream) {
                        if (
                            event.type === "content_block_delta" &&
                            event.delta.type === "text_delta"
                        ) {
                            const chunk = `data: ${JSON.stringify({ text: event.delta.text })}\n\n`;
                            controller.enqueue(encoder.encode(chunk));
                        }
                    }
                    controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                    controller.close();
                } catch (err) {
                    const errorMsg = err instanceof Error ? err.message : "Stream error";
                    controller.enqueue(
                        encoder.encode(
                            `data: ${JSON.stringify({ error: errorMsg })}\n\n`
                        )
                    );
                    controller.close();
                }
            },
        });

        return new Response(readable, {
            headers: {
                "Content-Type": "text/event-stream",
                "Cache-Control": "no-cache",
                Connection: "keep-alive",
            },
        });
    } catch (err) {
        const message =
            err instanceof Error ? err.message : "Internal server error";
        return Response.json({ error: message }, { status: 500 });
    }
}
