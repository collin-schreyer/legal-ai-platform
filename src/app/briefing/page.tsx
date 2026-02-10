"use client";

import { useState, useCallback } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import { SampleLoader } from "@/components/SampleLoader";
import { SAMPLE_MEETING_BRIEF } from "@/lib/samples";

export default function BriefingPage() {
    const [prefilledPrompt, setPrefilledPrompt] = useState("");

    const loadSample = useCallback(() => {
        setPrefilledPrompt(SAMPLE_MEETING_BRIEF);
    }, []);

    return (
        <div>
            <div className="page-header">
                <h1>💼 Meeting Briefing</h1>
                <p>
                    Generate structured meeting prep — context, talking points, legal considerations,
                    and action item tracking for any meeting with legal relevance.
                </p>
            </div>

            <SampleLoader
                label="Load Sample (Board meeting with litigation, M&A, and regulatory updates)"
                onLoad={loadSample}
                accentColor="#06b6d4"
            />

            <ChatPanel
                skill="meeting-briefing"
                placeholder={prefilledPrompt || "Describe the meeting you need to prepare for. E.g., 'Vendor contract negotiation with Acme Corp, Thursday 2pm, I'm lead counsel'"}
                emptyIcon="💼"
                emptyTitle="Meeting Briefing"
                emptyDescription="Describe your upcoming meeting — type (deal review, board meeting, vendor call), participants, and agenda — to get a structured briefing document with talking points and action items."
                accentColor="#06b6d4"
                initialMessage={prefilledPrompt}
            />
        </div>
    );
}
