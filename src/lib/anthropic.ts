import Anthropic from "@anthropic-ai/sdk";

let client: Anthropic | null = null;

export function getAnthropicClient(): Anthropic {
    if (!client) {
        const apiKey = process.env.ANTHROPIC_API_KEY;
        if (!apiKey || apiKey === "your-anthropic-api-key-here") {
            throw new Error(
                "ANTHROPIC_API_KEY is not configured. Please set it in .env.local"
            );
        }
        client = new Anthropic({ apiKey });
    }
    return client;
}

export const MODEL = "claude-sonnet-4-20250514";
