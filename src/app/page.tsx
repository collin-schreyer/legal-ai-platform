import Link from "next/link";
import {
    FileSearch,
    Shield,
    AlertTriangle,
    Scale,
    FileText,
    Briefcase,
    ArrowRight,
    Code2,
    Wrench,
    Blocks,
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
            {/* Welcome Section */}
            <div className="page-header" style={{ marginBottom: 28 }}>
                <h1 style={{ fontSize: 30 }}>
                    Welcome, Ryan
                </h1>
                <p style={{ maxWidth: 720, lineHeight: 1.7, fontSize: 15 }}>
                    This is B&amp;A&apos;s <strong>Legal AI Platform</strong> — a fully open-source accelerator
                    built on Anthropic&apos;s Claude. Every line of code is ours to own, modify, and extend.
                    Below is what&apos;s live today and what we can build next.
                </p>
            </div>

            {/* What You're Looking At */}
            <div
                style={{
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-color)",
                    borderRadius: 12,
                    padding: "24px 28px",
                    marginBottom: 28,
                }}
            >
                <h2 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 700 }}>
                    What You&apos;re Looking At
                </h2>
                <p style={{ margin: "0 0 14px", color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>
                    This is a <strong>production-ready web application</strong> purpose-built for in-house legal teams.
                    It connects directly to Anthropic&apos;s Claude AI through a set of specialized legal &quot;skills&quot; —
                    each one is a carefully crafted prompt that tells the AI exactly how to think like outside counsel.
                    The entire codebase is open-source, meaning B&amp;A owns it outright — no vendor lock-in,
                    no per-seat licensing, no data leaving our control.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                    <div style={{
                        display: "flex", alignItems: "flex-start", gap: 12,
                        padding: 16, background: "var(--bg-primary)", borderRadius: 10,
                        border: "1px solid var(--border-color)"
                    }}>
                        <Code2 size={20} style={{ color: "#4f46e5", flexShrink: 0, marginTop: 2 }} />
                        <div>
                            <strong style={{ fontSize: 13, display: "block", marginBottom: 4 }}>Fully Open Source</strong>
                            <span style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>
                                Every file — from the AI prompts to the UI — lives in our GitHub repo.
                                No black boxes, no vendor dependencies.
                            </span>
                        </div>
                    </div>
                    <div style={{
                        display: "flex", alignItems: "flex-start", gap: 12,
                        padding: 16, background: "var(--bg-primary)", borderRadius: 10,
                        border: "1px solid var(--border-color)"
                    }}>
                        <Wrench size={20} style={{ color: "#7c3aed", flexShrink: 0, marginTop: 2 }} />
                        <div>
                            <strong style={{ fontSize: 13, display: "block", marginBottom: 4 }}>Fully Customizable</strong>
                            <span style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>
                                Skill prompts are plain Markdown files — Ryan or any attorney can edit
                                them directly without touching code.
                            </span>
                        </div>
                    </div>
                    <div style={{
                        display: "flex", alignItems: "flex-start", gap: 12,
                        padding: 16, background: "var(--bg-primary)", borderRadius: 10,
                        border: "1px solid var(--border-color)"
                    }}>
                        <Blocks size={20} style={{ color: "#059669", flexShrink: 0, marginTop: 2 }} />
                        <div>
                            <strong style={{ fontSize: 13, display: "block", marginBottom: 4 }}>Extensible Architecture</strong>
                            <span style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>
                                Adding a new tool is as simple as creating a new skill folder and page.
                                The platform scales with B&amp;A&apos;s needs.
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Live Tools */}
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 16px" }}>
                Live Tools — Try Them Now
            </h2>
            <div className="card-grid" style={{ marginBottom: 32 }}>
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

            {/* What We Can Customize */}
            <div
                style={{
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-color)",
                    borderRadius: 12,
                    padding: "24px 28px",
                    marginBottom: 28,
                }}
            >
                <h2 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 700 }}>
                    What We Can Customize for B&amp;A
                </h2>
                <p style={{ margin: "0 0 18px", color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>
                    Because this is our code, everything is on the table.
                    Here&apos;s what the current architecture makes straightforward:
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <span style={{
                            background: "#4f46e510", border: "1px solid #4f46e530",
                            borderRadius: 8, padding: "6px 10px", fontSize: 13,
                            fontWeight: 700, color: "#4f46e5", whiteSpace: "nowrap"
                        }}>AI Prompts</span>
                        <span style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                            Every skill prompt is a Markdown file in <code style={{ background: "var(--bg-primary)", padding: "2px 6px", borderRadius: 4, fontSize: 13 }}>/legal/skills/</code>.
                            You can tailor the contract review playbook to B&amp;A&apos;s preferred clauses, add your standard
                            NDA fallback positions, encode your risk tolerance thresholds, or embed your preferred template language.
                            <strong> No engineering required — just edit the Markdown.</strong>
                        </span>
                    </div>

                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <span style={{
                            background: "#7c3aed10", border: "1px solid #7c3aed30",
                            borderRadius: 8, padding: "6px 10px", fontSize: 13,
                            fontWeight: 700, color: "#7c3aed", whiteSpace: "nowrap"
                        }}>New Tools</span>
                        <span style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                            We can add entirely new capabilities — <strong>Employment law screening</strong>, <strong>government
                                contract FAR/DFARS clause review</strong>, <strong>IP assignment tracking</strong>,
                            <strong> subcontractor flow-down analysis</strong>, or <strong>M&amp;A due diligence checklists</strong>.
                            Each new tool is a skill file + a page — about 2 hours of work to stand up.
                        </span>
                    </div>

                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <span style={{
                            background: "#05966910", border: "1px solid #05966930",
                            borderRadius: 8, padding: "6px 10px", fontSize: 13,
                            fontWeight: 700, color: "#059669", whiteSpace: "nowrap"
                        }}>Your Data</span>
                        <span style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                            Integrate B&amp;A&apos;s own clause libraries, approved templates, or prior reviewed contracts
                            so the AI references <strong>your standards</strong>, not generic legal knowledge.
                            We can add a RAG (retrieval) layer that searches your document repository before generating answers.
                        </span>
                    </div>

                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <span style={{
                            background: "#d9770610", border: "1px solid #d9770630",
                            borderRadius: 8, padding: "6px 10px", fontSize: 13,
                            fontWeight: 700, color: "#d97706", whiteSpace: "nowrap"
                        }}>Branding</span>
                        <span style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                            The UI is fully themeable — B&amp;A colors, logo, domain name. We can deploy this at
                            <strong> legal.bartandassociates.com</strong> or keep it internal-only behind SSO.
                            The current login gate can be swapped for Okta, Azure AD, or any identity provider.
                        </span>
                    </div>

                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <span style={{
                            background: "#dc262610", border: "1px solid #dc262630",
                            borderRadius: 8, padding: "6px 10px", fontSize: 13,
                            fontWeight: 700, color: "#dc2626", whiteSpace: "nowrap"
                        }}>Security</span>
                        <span style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                            All processing happens server-side — <strong>documents never leave our infrastructure</strong>.
                            We can deploy to AWS GovCloud, add audit logging for every query, implement role-based access
                            (e.g., only senior counsel can use Risk Assessment), and add document retention policies.
                        </span>
                    </div>
                </div>
            </div>

            {/* Technical Summary */}
            <div
                style={{
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-color)",
                    borderRadius: 12,
                    padding: "24px 28px",
                    marginBottom: 20,
                }}
            >
                <h2 style={{ margin: "0 0 14px", fontSize: 18, fontWeight: 700 }}>
                    Under the Hood
                </h2>
                <div style={{
                    display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10,
                    fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6
                }}>
                    <div style={{ padding: "10px 14px", background: "var(--bg-primary)", borderRadius: 8, border: "1px solid var(--border-color)" }}>
                        <strong style={{ color: "var(--text-primary)" }}>Framework:</strong> Next.js 16 (React) — same stack as Vercel, Netflix, and the White House
                    </div>
                    <div style={{ padding: "10px 14px", background: "var(--bg-primary)", borderRadius: 8, border: "1px solid var(--border-color)" }}>
                        <strong style={{ color: "var(--text-primary)" }}>AI Engine:</strong> Anthropic Claude 4 Sonnet — the leading model for legal analysis
                    </div>
                    <div style={{ padding: "10px 14px", background: "var(--bg-primary)", borderRadius: 8, border: "1px solid var(--border-color)" }}>
                        <strong style={{ color: "var(--text-primary)" }}>File Support:</strong> PDF, DOCX, and plain text extraction — drag-and-drop upload
                    </div>
                    <div style={{ padding: "10px 14px", background: "var(--bg-primary)", borderRadius: 8, border: "1px solid var(--border-color)" }}>
                        <strong style={{ color: "var(--text-primary)" }}>Deployment:</strong> One-click deploy to Render, AWS, Azure, or any cloud provider
                    </div>
                    <div style={{ padding: "10px 14px", background: "var(--bg-primary)", borderRadius: 8, border: "1px solid var(--border-color)" }}>
                        <strong style={{ color: "var(--text-primary)" }}>Authentication:</strong> Session-based auth gate — upgradeable to SSO / Azure AD / Okta
                    </div>
                    <div style={{ padding: "10px 14px", background: "var(--bg-primary)", borderRadius: 8, border: "1px solid var(--border-color)" }}>
                        <strong style={{ color: "var(--text-primary)" }}>Source Code:</strong> 100% open-source — B&amp;A owns every line, no licensing fees
                    </div>
                </div>
            </div>

            <p style={{
                textAlign: "center",
                color: "var(--text-muted)",
                fontSize: 12,
                margin: "24px 0 0",
                lineHeight: 1.6
            }}>
                Built by B&amp;A&apos;s AI Center of Excellence — Powered by Anthropic Claude
            </p>
        </div>
    );
}
