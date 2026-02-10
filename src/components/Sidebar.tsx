"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    FileSearch,
    Shield,
    AlertTriangle,
    Scale,
    FileText,
    Briefcase,
    Home,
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

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="sidebar">
            <Link href="/" className="sidebar-logo">
                <div className="logo-icon">⚖️</div>
                <h1>Legal AI</h1>
            </Link>

            <nav className="sidebar-nav">
                <Link
                    href="/"
                    className={`sidebar-link ${pathname === "/" ? "active" : ""}`}
                >
                    <Home size={18} />
                    Dashboard
                </Link>

                {SKILLS.map((skill) => {
                    const Icon = ICON_MAP[skill.icon] || FileText;
                    return (
                        <Link
                            key={skill.id}
                            href={skill.path}
                            className={`sidebar-link ${pathname === skill.path ? "active" : ""
                                }`}
                        >
                            <span
                                className="link-dot"
                                style={{ backgroundColor: skill.color }}
                            />
                            {skill.name}
                        </Link>
                    );
                })}
            </nav>

            <div
                style={{
                    borderTop: "1px solid var(--border-color)",
                    paddingTop: 16,
                    marginTop: 16,
                    fontSize: 11,
                    color: "var(--text-muted)",
                    lineHeight: 1.5,
                }}
            >
                Powered by Anthropic Claude
                <br />
                <span style={{ opacity: 0.6 }}>
                    Not legal advice — review with counsel
                </span>
            </div>
        </aside>
    );
}
