import { readFileSync } from "fs";
import { join } from "path";
import type { SkillName } from "./skills";

const SKILL_TO_COMMAND: Record<SkillName, string | null> = {
    "contract-review": "review-contract",
    "nda-triage": "triage-nda",
    compliance: null,
    "legal-risk-assessment": null,
    "canned-responses": "respond",
    "meeting-briefing": "brief",
};

function readFile(path: string): string {
    try {
        return readFileSync(path, "utf-8");
    } catch {
        return "";
    }
}

export function loadSkillPrompt(skill: SkillName): string {
    const baseDir = join(process.cwd(), "legal");

    // Load the SKILL.md
    const skillPath = join(baseDir, "skills", skill, "SKILL.md");
    const skillContent = readFile(skillPath);

    // Load the matching command.md if one exists
    const commandName = SKILL_TO_COMMAND[skill];
    let commandContent = "";
    if (commandName) {
        const commandPath = join(baseDir, "commands", `${commandName}.md`);
        commandContent = readFile(commandPath);
    }

    const parts = [
        "You are a legal AI assistant powered by Anthropic's Legal Productivity Plugin.",
        "You assist in-house legal teams with contract review, NDA triage, compliance, risk assessment, and more.",
        "",
        "IMPORTANT: You assist with legal workflows but do NOT provide legal advice. All analysis should be reviewed by qualified legal professionals.",
        "",
        "=== SKILL INSTRUCTIONS ===",
        skillContent,
    ];

    if (commandContent) {
        parts.push("", "=== COMMAND WORKFLOW ===", commandContent);
    }

    return parts.join("\n");
}
