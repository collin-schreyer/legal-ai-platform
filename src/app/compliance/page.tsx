"use client";

import { useState, useCallback } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import { FileUpload } from "@/components/FileUpload";
import { SampleLoader } from "@/components/SampleLoader";
import { SAMPLE_DPA } from "@/lib/samples";

export default function CompliancePage() {
    const [fileContent, setFileContent] = useState("");
    const [fileName, setFileName] = useState("");

    const loadSample = useCallback(() => {
        setFileContent(SAMPLE_DPA);
        setFileName("Sample_DPA_GlobalRetail_CloudMetrics.txt");
    }, []);

    return (
        <div>
            <div className="page-header">
                <h1>⚖️ Compliance Hub</h1>
                <p>
                    GDPR/CCPA guidance, DPA review checklists, data subject request handling,
                    and regulatory monitoring assistance.
                </p>
            </div>

            <FileUpload
                onFileContent={(content, name) => {
                    setFileContent(content);
                    setFileName(name);
                }}
            />

            <SampleLoader
                label="Load Sample DPA (GDPR compliance gaps)"
                onLoad={loadSample}
                accentColor="#8b5cf6"
            />

            {fileName && (
                <div className="file-attached" style={{ marginTop: 8 }}>
                    <span style={{ color: "var(--accent-violet)" }}>📎</span>
                    <span>{fileName}</span>
                    <button
                        className="remove-btn"
                        onClick={() => { setFileContent(""); setFileName(""); }}
                        title="Remove"
                    >
                        ✕
                    </button>
                </div>
            )}

            <ChatPanel
                skill="compliance"
                fileContent={fileContent}
                placeholder={
                    fileName
                        ? `Review this DPA against GDPR Article 28 requirements and flag compliance gaps.`
                        : "Ask about GDPR, CCPA, DPA review, data subject requests, or upload a DPA to review..."
                }
                emptyIcon="⚖️"
                emptyTitle="Compliance Hub"
                emptyDescription="Upload a DPA for Article 28 compliance review, draft data subject request responses, or ask about GDPR/CCPA requirements."
                accentColor="#8b5cf6"
            />
        </div>
    );
}
