"use client";

import { useState, useCallback } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import { SampleLoader } from "@/components/SampleLoader";
import { SAMPLE_TEMPLATE_REQUEST } from "@/lib/samples";

export default function TemplatesPage() {
    const [prefilledPrompt, setPrefilledPrompt] = useState("");

    const loadSample = useCallback(() => {
        setPrefilledPrompt(SAMPLE_TEMPLATE_REQUEST);
    }, []);

    return (
        <div>
            <div className="page-header">
                <h1>📝 Template Responses</h1>
                <p>
                    Generate templated responses for common legal inquiries — data subject requests,
                    discovery holds, vendor questions, NDA requests, and more.
                </p>
            </div>

            <SampleLoader
                label="Load Sample (DSAR acknowledgment response)"
                onLoad={loadSample}
                accentColor="#ec4899"
            />

            <div className="context-form" style={{ marginBottom: 16 }}>
                <p style={{ margin: 0, fontSize: 13, color: "var(--text-secondary)" }}>
                    <strong style={{ color: "var(--text-primary)" }}>Supported categories:</strong>{" "}
                    Data Subject Requests • Discovery Holds • Privacy Inquiries • Vendor Questions •
                    NDA Requests • Subpoena Responses • Insurance Notifications
                </p>
            </div>

            <ChatPanel
                skill="canned-responses"
                placeholder={prefilledPrompt || "What type of response do you need? E.g., 'Generate a data subject access request acknowledgment for John Smith'"}
                emptyIcon="📝"
                emptyTitle="Template Responses"
                emptyDescription="Tell me what type of response you need and I'll generate a templated response with the right legal language, variable placeholders, and escalation trigger warnings."
                accentColor="#ec4899"
                initialMessage={prefilledPrompt}
            />
        </div>
    );
}
