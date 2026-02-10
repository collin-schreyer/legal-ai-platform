"use client";

import { useState, useCallback, useRef, DragEvent, ChangeEvent } from "react";
import { Upload, FileIcon, X } from "lucide-react";

interface FileUploadProps {
    onFileContent: (content: string, fileName: string) => void;
    accept?: string;
}

export function FileUpload({
    onFileContent,
    accept = ".pdf,.docx,.doc,.txt,.md",
}: FileUploadProps) {
    const [isDragOver, setIsDragOver] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const processFile = useCallback(
        async (file: File) => {
            setIsProcessing(true);
            setFileName(file.name);

            try {
                // For text files, read directly
                if (
                    file.type === "text/plain" ||
                    file.name.endsWith(".txt") ||
                    file.name.endsWith(".md")
                ) {
                    const text = await file.text();
                    onFileContent(text, file.name);
                    setIsProcessing(false);
                    return;
                }

                // For other files, send to extraction API
                const formData = new FormData();
                formData.append("file", file);

                const response = await fetch("/api/extract", {
                    method: "POST",
                    body: formData,
                });

                if (!response.ok) {
                    throw new Error("Failed to extract text from file");
                }

                const data = await response.json();
                onFileContent(data.text, file.name);
            } catch (err) {
                console.error("File processing error:", err);
                // Fallback to raw text read
                const text = await file.text();
                onFileContent(text, file.name);
            } finally {
                setIsProcessing(false);
            }
        },
        [onFileContent]
    );

    const handleDrop = useCallback(
        (e: DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            setIsDragOver(false);
            const file = e.dataTransfer.files[0];
            if (file) processFile(file);
        },
        [processFile]
    );

    const handleFileSelect = useCallback(
        (e: ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (file) processFile(file);
        },
        [processFile]
    );

    const clearFile = useCallback(() => {
        setFileName(null);
        onFileContent("", "");
        if (inputRef.current) inputRef.current.value = "";
    }, [onFileContent]);

    if (fileName) {
        return (
            <div className="file-attached">
                <FileIcon size={16} style={{ color: "var(--accent-indigo)" }} />
                <span>
                    {fileName} {isProcessing && "(processing...)"}
                </span>
                <button className="remove-btn" onClick={clearFile} title="Remove file">
                    <X size={16} />
                </button>
            </div>
        );
    }

    return (
        <>
            <div
                className={`file-upload-zone ${isDragOver ? "drag-over" : ""}`}
                onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
            >
                <Upload size={32} className="upload-icon" />
                <p>
                    <strong>Drop a file here</strong> or click to browse
                </p>
                <p className="file-types">PDF, DOCX, TXT, or Markdown</p>
            </div>
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                onChange={handleFileSelect}
                style={{ display: "none" }}
            />
        </>
    );
}
