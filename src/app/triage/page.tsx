"use client";

import { useState, useCallback } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import { FileUpload } from "@/components/FileUpload";
import { SampleLoader } from "@/components/SampleLoader";
import { SAMPLE_NDA } from "@/lib/samples";

export default function NDATriagePage() {
    const [fileContent, setFileContent] = useState("");
    const [fileName, setFileName] = useState("");

    const loadSample = useCallback(() => {
        setFileContent(SAMPLE_NDA);
        setFileName("Sample_NDA_TechCorp_Acme.txt");
    }, []);

    return (
        <div>
            <div className="page-header">
                <h1>🛡️ NDA Triage</h1>
                <p>
                    Rapid NDA screening — upload an NDA and get instant classification as
                    GREEN (standard approval), YELLOW (counsel review), or RED (full legal review).
                </p>
            </div>

            <FileUpload
                onFileContent={(content, name) => {
                    setFileContent(content);
                    setFileName(name);
                }}
            />

            <SampleLoader
                label="Load Sample NDA (multiple red flags)"
                onLoad={loadSample}
                accentColor="#10b981"
            />

            {fileName && (
                <div className="file-attached" style={{ marginTop: 8 }}>
                    <span style={{ color: "var(--accent-emerald)" }}>📎</span>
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
                skill="nda-triage"
                fileContent={fileContent}
                placeholder={
                    fileName
                        ? `Please triage this NDA and classify as GREEN/YELLOW/RED.`
                        : "Paste NDA text or upload a file above to begin triage..."
                }
                emptyIcon="🛡️"
                emptyTitle="NDA Triage"
                emptyDescription="Upload an NDA or paste text for rapid pre-screening. Get instant GREEN/YELLOW/RED classification with routing recommendations."
                accentColor="#10b981"
            />
        </div>
    );
}
