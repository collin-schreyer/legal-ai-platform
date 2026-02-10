"use client";

import { useState, useCallback } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import { SampleLoader } from "@/components/SampleLoader";
import { SAMPLE_RISK_SCENARIO } from "@/lib/samples";

export default function RiskAssessmentPage() {
    const [prefilledPrompt, setPrefilledPrompt] = useState("");

    const loadSample = useCallback(() => {
        setPrefilledPrompt(SAMPLE_RISK_SCENARIO);
    }, []);

    return (
        <div>
            <div className="page-header">
                <h1>⚠️ Risk Assessment</h1>
                <p>
                    Evaluate legal risks with a severity × likelihood framework. Get structured
                    assessments with escalation criteria and mitigation recommendations.
                </p>
            </div>

            <SampleLoader
                label="Load Sample Scenario (AI startup acquisition with IP, PHI, and litigation risks)"
                onLoad={loadSample}
                accentColor="#f59e0b"
            />

            <ChatPanel
                skill="legal-risk-assessment"
                placeholder={prefilledPrompt || "Describe the legal matter or risk scenario you want assessed..."}
                emptyIcon="⚠️"
                emptyTitle="Legal Risk Assessment"
                emptyDescription="Describe a legal matter, contract risk, or deal scenario to get a structured risk assessment with severity × likelihood scoring and mitigation recommendations."
                accentColor="#f59e0b"
                initialMessage={prefilledPrompt}
            />
        </div>
    );
}
