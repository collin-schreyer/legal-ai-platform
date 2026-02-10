import Link from "next/link";
import {
    FileSearch,
    Shield,
    AlertTriangle,
    Scale,
    FileText,
    Briefcase,
    ArrowRight,
} from "lucide-react";
import { SKILLS } from "@/lib/skills";

const ICON_MAP: Record<string, React.ElementType> = {
    FileSearch,
    Shield,
    AlertTriangle,
    Scale,
    FileText,
    Briefcase,
};

export default function DashboardPage() {
    return (
        <div>
            <div className="page-header">
                <h1>Legal AI Platform</h1>
                <p>
                    AI-powered legal productivity — powered by Anthropic&apos;s Legal Plugin.
                    Select a tool to get started.
                </p>
            </div>

            <div className="card-grid">
                {SKILLS.map((skill) => {
                    const Icon = ICON_MAP[skill.icon] || FileText;
                    return (
                        <Link
                            key={skill.id}
                            href={skill.path}
                            style={{ textDecoration: "none", color: "inherit" }}
                        >
                            <div className="card">
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 14,
                                        marginBottom: 14,
                                    }}
                                >
                                    <div
                                        style={{
                                            width: 44,
                                            height: 44,
                                            borderRadius: 10,
                                            background: `${skill.color}18`,
                                            border: `1px solid ${skill.color}30`,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <Icon size={22} style={{ color: skill.color }} />
                                    </div>
                                    <h3
                                        style={{
                                            margin: 0,
                                            fontSize: 17,
                                            fontWeight: 700,
                                        }}
                                    >
                                        {skill.name}
                                    </h3>
                                </div>
                                <p
                                    style={{
                                        margin: 0,
                                        color: "var(--text-secondary)",
                                        fontSize: 14,
                                        lineHeight: 1.6,
                                    }}
                                >
                                    {skill.description}
                                </p>
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 6,
                                        marginTop: 18,
                                        fontSize: 13,
                                        fontWeight: 600,
                                        color: skill.color,
                                    }}
                                >
                                    Get started
                                    <ArrowRight size={14} />
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
