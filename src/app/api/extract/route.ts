import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File | null;

        if (!file) {
            return Response.json({ error: "No file provided" }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const fileName = file.name.toLowerCase();

        let text = "";

        if (fileName.endsWith(".txt") || fileName.endsWith(".md")) {
            text = buffer.toString("utf-8");
        } else if (fileName.endsWith(".docx") || fileName.endsWith(".doc")) {
            const mammoth = await import("mammoth");
            const result = await mammoth.extractRawText({ buffer });
            text = result.value;
        } else if (fileName.endsWith(".pdf")) {
            const pdfParse = require("pdf-parse");
            const result = await pdfParse(buffer);
            text = result.text;
        } else {
            // Try reading as text
            text = buffer.toString("utf-8");
        }

        return Response.json({ text, fileName: file.name });
    } catch (err) {
        return Response.json(
            {
                error: `Failed to extract text: ${err instanceof Error ? err.message : "Unknown error"}`,
            },
            { status: 500 }
        );
    }
}
