export type SkillName =
    | "contract-review"
    | "nda-triage"
    | "compliance"
    | "legal-risk-assessment"
    | "canned-responses"
    | "meeting-briefing";

export interface SkillInfo {
    id: SkillName;
    name: string;
    description: string;
    icon: string;
    color: string;
    path: string;
}

export const SKILLS: SkillInfo[] = [
    {
        id: "contract-review",
        name: "Contract Review",
        description:
            "Clause-by-clause analysis against your playbook with GREEN/YELLOW/RED flags and redline suggestions",
        icon: "FileSearch",
        color: "#6366f1",
        path: "/review",
    },
    {
        id: "nda-triage",
        name: "NDA Triage",
        description:
            "Rapid NDA screening — instant classification for standard approval, counsel review, or full legal review",
        icon: "Shield",
        color: "#10b981",
        path: "/triage",
    },
    {
        id: "legal-risk-assessment",
        name: "Risk Assessment",
        description:
            "Severity × likelihood risk matrix with escalation criteria and mitigation recommendations",
        icon: "AlertTriangle",
        color: "#f59e0b",
        path: "/risk",
    },
    {
        id: "compliance",
        name: "Compliance Hub",
        description:
            "GDPR/CCPA guidance, DPA review checklists, and data subject request handling",
        icon: "Scale",
        color: "#8b5cf6",
        path: "/compliance",
    },
    {
        id: "canned-responses",
        name: "Template Responses",
        description:
            "Generate templated responses for DSRs, discovery holds, vendor questions, and NDA requests",
        icon: "FileText",
        color: "#ec4899",
        path: "/templates",
    },
    {
        id: "meeting-briefing",
        name: "Meeting Briefing",
        description:
            "Structured meeting prep with context, talking points, legal considerations, and action tracking",
        icon: "Briefcase",
        color: "#06b6d4",
        path: "/briefing",
    },
];
