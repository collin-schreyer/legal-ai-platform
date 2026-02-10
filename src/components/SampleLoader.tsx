"use client";

import { Sparkles } from "lucide-react";

interface SampleLoaderProps {
    label: string;
    onLoad: () => void;
    accentColor?: string;
}

export function SampleLoader({
    label,
    onLoad,
    accentColor = "#6366f1",
}: SampleLoaderProps) {
    return (
        <button
            onClick={onLoad}
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                background: `${accentColor}15`,
                border: `1px solid ${accentColor}40`,
                borderRadius: 8,
                color: accentColor,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.15s ease",
                fontFamily: "inherit",
                marginBottom: 12,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.background = `${accentColor}25`;
                e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.background = `${accentColor}15`;
                e.currentTarget.style.transform = "translateY(0)";
            }}
        >
            <Sparkles size={14} />
            {label}
        </button>
    );
}
