"use client";

import { useState, useCallback } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import { FileUpload } from "@/components/FileUpload";
import { SampleLoader } from "@/components/SampleLoader";
import { SAMPLE_CONTRACT } from "@/lib/samples";

export default function ContractReviewPage() {
    const [fileContent, setFileContent] = useState("");
    const [fileName, setFileName] = useState("");

    const loadSample = useCallback(() => {
        setFileContent(SAMPLE_CONTRACT);
        setFileName("Sample_MSA_NovaTech_DataForge.txt");
    }, []);

    return (
        <div>
            <div className="page-header">
                <h1>📄 Contract Review</h1>
                <p>
                    Upload a contract for clause-by-clause analysis against your playbook.
                    Get GREEN/YELLOW/RED severity flags and redline suggestions.
                </p>
            </div>

            <FileUpload
                onFileContent={(content, name) => {
                    setFileContent(content);
                    setFileName(name);
                }}
            />

            <SampleLoader
                label="Load Sample Contract (MSA with red flags)"
                onLoad={loadSample}
                accentColor="#6366f1"
            />

            {fileName && (
                <div className="file-attached" style={{ marginTop: 8 }}>
                    <span style={{ color: "var(--accent-indigo)" }}>📎</span>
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

            {fileName && (
                <div className="context-form" style={{ marginTop: 8 }}>
                    <p style={{ margin: 0, fontSize: 13, color: "var(--text-secondary)" }}>
                        <strong style={{ color: "var(--text-primary)" }}>Tip:</strong> Tell Claude
                        which side you&apos;re on (vendor/customer), any deadline, and focus areas for the best analysis.
                    </p>
                </div>
            )}

            <ChatPanel
                skill="contract-review"
                fileContent={fileContent}
                placeholder={
                    fileName
                        ? `I'm on the Client side. Please review this MSA and flag any issues.`
                        : "Paste contract text, or upload a file above, then describe what you need..."
                }
                emptyIcon="📄"
                emptyTitle="Contract Review"
                emptyDescription="Upload a contract or paste text to get clause-by-clause analysis with severity flags and redline suggestions."
                accentColor="#6366f1"
            />
        </div>
    );
}
