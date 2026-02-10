"use client";

import { useState, useRef, useEffect, useCallback, FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Send } from "lucide-react";
import type { SkillName } from "@/lib/skills";

interface Message {
    role: "user" | "assistant";
    content: string;
}

interface ChatPanelProps {
    skill: SkillName;
    fileContent?: string;
    placeholder?: string;
    emptyIcon?: string;
    emptyTitle?: string;
    emptyDescription?: string;
    accentColor?: string;
    initialMessage?: string;
}

export function ChatPanel({
    skill,
    fileContent,
    placeholder = "Type your message...",
    emptyIcon = "💬",
    emptyTitle = "Start a conversation",
    emptyDescription = "Ask a question or provide context to begin.",
    accentColor,
    initialMessage,
}: ChatPanelProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isStreaming, setIsStreaming] = useState(false);
    const messagesContainerRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const scrollToBottom = useCallback(() => {
        const container = messagesContainerRef.current;
        if (container) {
            container.scrollTop = container.scrollHeight;
        }
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages, scrollToBottom]);

    // Pre-fill input when initialMessage changes
    useEffect(() => {
        if (initialMessage) {
            setInput(initialMessage);
        }
    }, [initialMessage]);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "44px";
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
        }
    }, [input]);

    const handleSubmit = useCallback(
        async (e?: FormEvent) => {
            e?.preventDefault();
            if (!input.trim() || isStreaming) return;

            const userMessage: Message = { role: "user", content: input.trim() };
            const newMessages = [...messages, userMessage];
            setMessages(newMessages);
            setInput("");
            setIsStreaming(true);

            // Add empty assistant message for streaming
            setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

            try {
                const response = await fetch("/api/chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        skill,
                        messages: newMessages,
                        fileContent: messages.length === 0 ? fileContent : undefined,
                    }),
                });

                if (!response.ok) {
                    const errData = await response.json();
                    setMessages((prev) => {
                        const updated = [...prev];
                        updated[updated.length - 1] = {
                            role: "assistant",
                            content: `**Error:** ${errData.error || "Something went wrong. Please check your API key."}`,
                        };
                        return updated;
                    });
                    setIsStreaming(false);
                    return;
                }

                const reader = response.body?.getReader();
                const decoder = new TextDecoder();

                if (!reader) throw new Error("No reader");

                let buffer = "";
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;

                    buffer += decoder.decode(value, { stream: true });
                    const lines = buffer.split("\n");
                    buffer = lines.pop() || "";

                    for (const line of lines) {
                        if (line.startsWith("data: ")) {
                            const data = line.slice(6);
                            if (data === "[DONE]") continue;

                            try {
                                const parsed = JSON.parse(data);
                                if (parsed.error) {
                                    setMessages((prev) => {
                                        const updated = [...prev];
                                        updated[updated.length - 1] = {
                                            role: "assistant",
                                            content: `**Error:** ${parsed.error}`,
                                        };
                                        return updated;
                                    });
                                } else if (parsed.text) {
                                    setMessages((prev) => {
                                        const updated = [...prev];
                                        updated[updated.length - 1] = {
                                            role: "assistant",
                                            content: updated[updated.length - 1].content + parsed.text,
                                        };
                                        return updated;
                                    });
                                }
                            } catch {
                                // Skip malformed lines
                            }
                        }
                    }
                }
            } catch (err) {
                setMessages((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1] = {
                        role: "assistant",
                        content: `**Error:** ${err instanceof Error ? err.message : "Connection failed"}`,
                    };
                    return updated;
                });
            } finally {
                setIsStreaming(false);
            }
        },
        [input, isStreaming, messages, skill, fileContent]
    );

    return (
        <div className="chat-container">
            <div className="chat-messages" ref={messagesContainerRef}>
                {messages.length === 0 ? (
                    <div className="empty-state">
                        <div
                            className="empty-icon"
                            style={{
                                background: accentColor
                                    ? `${accentColor}20`
                                    : "rgba(99,102,241,0.1)",
                            }}
                        >
                            {emptyIcon}
                        </div>
                        <h3>{emptyTitle}</h3>
                        <p>{emptyDescription}</p>
                    </div>
                ) : (
                    messages.map((msg, i) => (
                        <div key={i} className={`chat-message ${msg.role} animate-in`}>
                            {msg.role === "assistant" ? (
                                <>
                                    {msg.content ? (
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                            {msg.content}
                                        </ReactMarkdown>
                                    ) : (
                                        <span className="streaming-dot" />
                                    )}
                                </>
                            ) : (
                                msg.content
                            )}
                        </div>
                    ))
                )}

            </div>

            <div className="chat-input-area">
                <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit();
                        }
                    }}
                    placeholder={placeholder}
                    rows={1}
                    disabled={isStreaming}
                />
                <button
                    className="send-btn"
                    onClick={() => handleSubmit()}
                    disabled={!input.trim() || isStreaming}
                    style={
                        accentColor
                            ? { background: accentColor }
                            : undefined
                    }
                >
                    <Send size={16} />
                    Send
                </button>
            </div>
        </div>
    );
}
