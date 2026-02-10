import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const { username, password } = await req.json();

    const validUser = process.env.AUTH_USERNAME || "admin";
    const validPass = process.env.AUTH_PASSWORD || "BAlegal2026!";

    if (username === validUser && password === validPass) {
        const response = NextResponse.json({ success: true });

        // Set a session cookie (httpOnly, secure in production)
        response.cookies.set("legal-ai-session", "authenticated", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7, // 7 days
        });

        return response;
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}
